import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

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

  const name = clean(body.name, 80), email = clean(body.email, 120), phone = clean(body.phone, 30);
  const occasion = clean(body.occasion, 60), message = clean(body.message, 2000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please fill in your name, a valid email and your message.' }, { status: 400 });
  }

  const { SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return NextResponse.json({ error: 'The email service is not set up yet.' }, { status: 500 });

  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: SMTP_USER, pass: SMTP_PASS } });
  try {
    await transporter.sendMail({
      from: `"Weavon website" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `New enquiry from ${name} (${occasion})`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || '-'}\nOccasion: ${occasion}\n\n${message}`,
      html: `<h2>New Weavon enquiry</h2><p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Phone:</b> ${esc(phone || '-')}<br><b>Occasion:</b> ${esc(occasion)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    });
    await transporter.sendMail({
      from: `"Weavon" <${SMTP_USER}>`,
      to: email,
      subject: 'We received your enquiry | Weavon',
      html: `<div style="font-family:Georgia,serif;color:#12211a;max-width:520px"><h2>Thank you, ${esc(name)}.</h2><p>We have your enquiry and will reply within a day. For a faster answer, message us on WhatsApp.</p><p style="color:#93381a"><i>Elegance in every stitch</i><br>Weavon, Colombo</p></div>`,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('Mail error', e);
    return NextResponse.json({ error: 'We could not send your message right now.' }, { status: 502 });
  }
}
