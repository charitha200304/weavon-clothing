import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { CONTACT_LIMITS, validateContact } from '@/lib/contact';

export const runtime = 'nodejs';

const hits = new Map<string, number[]>();
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: 'Too many enquiries. Please try again in a few minutes.' }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }

  if (clean(body.website, 50)) return NextResponse.json({ ok: true }); // honeypot: bots fill this in

  const values = {
    name: clean(body.name, CONTACT_LIMITS.nameMax + 1),
    email: clean(body.email, CONTACT_LIMITS.emailMax + 1),
    phone: clean(body.phone, CONTACT_LIMITS.phoneMax + 1),
    occasion: clean(body.occasion, 60),
    message: clean(body.message, CONTACT_LIMITS.messageMax + 1),
  };

  const fieldErrors = validateContact(values);
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: 'Please check the highlighted fields and try again.', fieldErrors },
      { status: 400 }
    );
  }

  const { name, email, phone, occasion, message } = values;

  const { SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return NextResponse.json({ error: 'The email service is not set up yet.' }, { status: 500 });

  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: SMTP_USER, pass: SMTP_PASS } });
  try {
    await transporter.sendMail({
      from: `"Weavon website" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `New enquiry from ${name} (${occasion})`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nOccasion: ${occasion}\n\n${message}`,
      html: `<h2>New Weavon enquiry</h2><p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Phone:</b> ${esc(phone)}<br><b>Occasion:</b> ${esc(occasion)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    });
    await transporter.sendMail({
      from: `"Weavon" <${SMTP_USER}>`,
      to: email,
      subject: 'We received your enquiry | Weavon',
      html: `<div style="font-family:Georgia,serif;color:#141F19;max-width:520px"><h2>Thank you, ${esc(name)}.</h2><p>We have your enquiry and will reply within a day. For a faster answer, message us on WhatsApp.</p><p style="color:#B84A24"><i>Elegance in every stitch</i><br>Weavon, Colombo</p></div>`,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('Mail error', e);
    return NextResponse.json({ error: 'We could not send your message right now.' }, { status: 502 });
  }
}
