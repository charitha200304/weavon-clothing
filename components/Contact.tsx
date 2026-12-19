'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { site, waLink } from '@/lib/site';
import {
  CONTACT_LIMITS,
  occasions,
  validateContact,
  validateContactField,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from '@/lib/contact';
import Reveal from './Reveal';

type Status = 'idle' | 'sending' | 'success' | 'error';

const initialValues: ContactValues = {
  name: '',
  phone: '',
  email: '',
  occasion: occasions[0],
  message: '',
};

const baseField =
  'w-full max-w-full min-w-0 appearance-none scroll-mt-24 rounded-xl border bg-pearl px-4 py-3 text-base font-normal leading-normal text-obsidian placeholder:text-obsidian/40 outline-none transition-colors duration-200';

const fieldTone = (hasError: boolean) =>
  hasError
    ? 'border-rosewood bg-rosewood/[0.03] focus:border-rosewood focus:ring-2 focus:ring-rosewood/20'
    : 'border-obsidian/15 focus:border-champagne focus:ring-2 focus:ring-champagne/35';

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-1.5 flex items-start gap-1.5 text-xs font-medium leading-snug text-rosewood"
        >
          <AlertCircle size={14} className="mt-[1px] shrink-0" aria-hidden />
          <span>{message}</span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export default function Contact() {
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const selectRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  function updateField(field: ContactField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setServerError('');
    }
    if (touched[field]) {
      const err = validateContactField(field, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (err) next[field] = err;
        else delete next[field];
        return next;
      });
    }
  }

  function handleBlur(field: ContactField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateContactField(field, values[field]);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError('');

    const form = e.currentTarget;
    const honeypot = new FormData(form).get('website');
    const validationErrors = validateContact(values);

    setTouched({ name: true, phone: true, email: true, occasion: true, message: true });
    setErrors(validationErrors);

    const firstInvalid = (['name', 'phone', 'email', 'occasion', 'message'] as ContactField[]).find(
      (key) => validationErrors[key]
    );

    if (firstInvalid) {
      setStatus('idle');
      const target = formRef.current?.querySelector<HTMLElement>(
        firstInvalid === 'occasion' ? '#occasion-button' : `#contact-${firstInvalid}`
      );
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
      }
      return;
    }

    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          occasion: values.occasion,
          message: values.message.trim(),
          website: typeof honeypot === 'string' ? honeypot : '',
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors && typeof json.fieldErrors === 'object') {
          setErrors(json.fieldErrors as ContactErrors);
        }
        throw new Error(json.error || 'Something went wrong.');
      }

      setStatus('success');
      setValues(initialValues);
      setTouched({});
      setErrors({});
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

  const messageLen = values.message.length;

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal variant="slide-right">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rosewood">Get in touch</p>
          <h2 className="mt-2 font-display text-4xl font-medium leading-tight text-obsidian sm:text-5xl">
            Start your outfit
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-obsidian/70 sm:text-lg">
            Send us the occasion, your idea and a photo if you have one. We reply within a day.
          </p>
          <ul className="mt-9 space-y-5">
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-obsidian/85 transition-colors hover:text-rosewood">
                <MessageCircle className="shrink-0 text-champagne" /> Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 break-all text-obsidian/85 transition-colors hover:text-rosewood">
                <Mail className="shrink-0 text-champagne" /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-obsidian/85 transition-colors hover:text-rosewood">
                <Instagram className="shrink-0 text-champagne" /> @weavonstyle
              </a>
            </li>
            <li>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-obsidian/85 transition-colors hover:text-rosewood">
                <Facebook className="shrink-0 text-champagne" /> Weavon on Facebook
              </a>
            </li>
            <li className="flex items-center gap-4 text-obsidian/85">
              <MapPin className="shrink-0 text-champagne" /> {site.location}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} variant="fade-up" className="min-w-0">
          <form
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            className="w-full max-w-full space-y-5 rounded-3xl border border-obsidian/10 bg-blush/70 p-5 shadow-sm sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="contact-name" className="block text-sm font-medium text-obsidian">
                  Your name <span className="text-rosewood" aria-hidden>*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={values.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  maxLength={CONTACT_LIMITS.nameMax}
                  autoComplete="name"
                  autoCapitalize="words"
                  placeholder="Amaya Perera"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`${baseField} ${fieldTone(Boolean(errors.name))} mt-2`}
                />
                <FieldError id="contact-name-error" message={errors.name} />
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-phone" className="block text-sm font-medium text-obsidian">
                  Phone or WhatsApp <span className="text-rosewood" aria-hidden>*</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  value={values.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  onBlur={() => handleBlur('phone')}
                  maxLength={CONTACT_LIMITS.phoneMax}
                  autoComplete="tel"
                  placeholder="+94 77 123 4567"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  className={`${baseField} ${fieldTone(Boolean(errors.phone))} mt-2`}
                />
                <FieldError id="contact-phone-error" message={errors.phone} />
              </div>
            </div>

            <div className="min-w-0">
              <label htmlFor="contact-email" className="block text-sm font-medium text-obsidian">
                Email <span className="text-rosewood" aria-hidden>*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                inputMode="email"
                required
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                maxLength={CONTACT_LIMITS.emailMax}
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`${baseField} ${fieldTone(Boolean(errors.email))} mt-2`}
              />
              <FieldError id="contact-email-error" message={errors.email} />
            </div>

            <div className="min-w-0" ref={selectRef}>
              <span id="occasion-label" className="block text-sm font-medium text-obsidian">
                Occasion <span className="text-rosewood" aria-hidden>*</span>
              </span>
              <input type="hidden" name="occasion" value={values.occasion} />
              <div className="relative mt-2">
                <button
                  id="occasion-button"
                  type="button"
                  aria-labelledby="occasion-label occasion-value"
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                  aria-invalid={Boolean(errors.occasion)}
                  aria-describedby={errors.occasion ? 'contact-occasion-error' : undefined}
                  onClick={() => setDropdownOpen((v) => !v)}
                  className={`${baseField} ${fieldTone(Boolean(errors.occasion))} flex touch-manipulation items-center justify-between text-left ${
                    dropdownOpen ? 'border-champagne ring-2 ring-champagne/35' : ''
                  }`}
                >
                  <span id="occasion-value" className="truncate">
                    {values.occasion}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-obsidian/60 transition-transform duration-300 ${
                      dropdownOpen ? 'rotate-180 text-rosewood' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.ul
                      role="listbox"
                      aria-labelledby="occasion-label"
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 right-0 top-full z-30 mt-2 max-h-60 overflow-y-auto rounded-2xl border border-obsidian/10 bg-pearl/95 p-1.5 shadow-xl shadow-obsidian/10 backdrop-blur-md"
                    >
                      {occasions.map((item) => {
                        const selected = values.occasion === item;
                        return (
                          <li key={item} role="option" aria-selected={selected}>
                            <button
                              type="button"
                              onClick={() => {
                                updateField('occasion', item);
                                setTouched((prev) => ({ ...prev, occasion: true }));
                                setDropdownOpen(false);
                              }}
                              className={`flex w-full touch-manipulation items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-base transition-colors sm:text-sm ${
                                selected
                                  ? 'bg-obsidian font-medium text-pearl'
                                  : 'text-obsidian/85 hover:bg-blush hover:text-obsidian'
                              }`}
                            >
                              <span>{item}</span>
                              {selected && <Check size={16} className="shrink-0 text-champagne" />}
                            </button>
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
              <FieldError id="contact-occasion-error" message={errors.occasion} />
            </div>

            <div className="min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="contact-message" className="block text-sm font-medium text-obsidian">
                  Tell us about your idea <span className="text-rosewood" aria-hidden>*</span>
                </label>
                <span
                  className={`shrink-0 font-mono text-[11px] ${
                    messageLen > 0 && messageLen < CONTACT_LIMITS.messageMin
                      ? 'text-rosewood'
                      : 'text-obsidian/45'
                  }`}
                >
                  {messageLen}/{CONTACT_LIMITS.messageMax}
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                onBlur={() => handleBlur('message')}
                maxLength={CONTACT_LIMITS.messageMax}
                placeholder="Colours you love, fabric preference, event date, or any inspiration..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${baseField} ${fieldTone(Boolean(errors.message))} mt-2 resize-none sm:resize-y`}
              />
              <FieldError id="contact-message-error" message={errors.message} />
            </div>

            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full touch-manipulation rounded-full bg-obsidian py-4 text-base font-semibold text-pearl transition-colors duration-300 hover:bg-rosewood disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send enquiry'}
            </button>

            <div role="status" aria-live="polite" className="min-h-6 text-sm">
              {status === 'success' && (
                <p className="flex items-start gap-2 rounded-xl border border-slate/30 bg-slate/10 px-3.5 py-2.5 text-obsidian">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-slate" aria-hidden />
                  <span>Thank you. We have your enquiry and sent a confirmation to your email.</span>
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-start gap-2 rounded-xl border border-rosewood/30 bg-rosewood/10 px-3.5 py-2.5 text-rosewood">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />
                  <span className="break-words">{serverError} You can also message us on WhatsApp.</span>
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
