'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Facebook, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { site, waLink } from '@/lib/site';
import Reveal from './Reveal';

type Status = 'idle' | 'sending' | 'success' | 'error';

const occasions = [
  'Party or evening',
  'Birthday',
  'Wedding guest',
  'Everyday frock',
  'Something else',
] as const;

const field =
  'w-full rounded-xl border border-obsidian/15 bg-pearl px-4 py-3 text-obsidian outline-none transition focus:border-rosewood focus:ring-2 focus:ring-champagne/40';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [occasion, setOccasion] = useState<string>(occasions[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement | null>(null);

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

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setStatus('success');
      form.reset();
      setOccasion(occasions[0]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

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
                <MessageCircle className="text-champagne" /> Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 text-obsidian/85 transition-colors hover:text-rosewood">
                <Mail className="text-champagne" /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-obsidian/85 transition-colors hover:text-rosewood">
                <Instagram className="text-champagne" /> @weavonstyle
              </a>
            </li>
            <li>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-obsidian/85 transition-colors hover:text-rosewood">
                <Facebook className="text-champagne" /> Weavon on Facebook
              </a>
            </li>
            <li className="flex items-center gap-4 text-obsidian/85">
              <MapPin className="text-champagne" /> {site.location}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} variant="fade-up">
          <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-obsidian/10 bg-blush/70 p-6 shadow-sm sm:p-10" noValidate={false}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-obsidian">
                Your name
                <input name="name" required maxLength={80} autoComplete="name" className={`${field} mt-2`} />
              </label>
              <label className="block text-sm font-medium text-obsidian">
                Phone or WhatsApp
                <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={`${field} mt-2`} />
              </label>
            </div>

            <label className="block text-sm font-medium text-obsidian">
              Email
              <input name="email" type="email" required maxLength={120} autoComplete="email" className={`${field} mt-2`} />
            </label>

            <div className="block text-sm font-medium text-obsidian" ref={selectRef}>
              <span id="occasion-label">Occasion</span>
              <input type="hidden" name="occasion" value={occasion} />
              <div className="relative mt-2">
                <button
                  type="button"
                  aria-labelledby="occasion-label"
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                  onClick={() => setDropdownOpen((v) => !v)}
                  className={`${field} flex items-center justify-between text-left ${
                    dropdownOpen ? 'border-rosewood ring-2 ring-champagne/40' : ''
                  }`}
                >
                  <span className="truncate">{occasion}</span>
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
                      className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-obsidian/10 bg-pearl/95 p-1.5 shadow-xl shadow-obsidian/10 backdrop-blur-md"
                    >
                      {occasions.map((item) => {
                        const selected = occasion === item;
                        return (
                          <li key={item} role="option" aria-selected={selected}>
                            <button
                              type="button"
                              onClick={() => {
                                setOccasion(item);
                                setDropdownOpen(false);
                              }}
                              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                                selected
                                  ? 'bg-obsidian font-medium text-pearl'
                                  : 'text-obsidian/85 hover:bg-blush hover:text-obsidian'
                              }`}
                            >
                              <span>{item}</span>
                              {selected && <Check size={16} className="text-champagne" />}
                            </button>
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <label className="block text-sm font-medium text-obsidian">
              Tell us about your idea
              <textarea name="message" required rows={5} maxLength={2000} className={`${field} mt-2 resize-y`} />
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button
              disabled={status === 'sending'}
              className="w-full rounded-full bg-obsidian py-4 font-semibold text-pearl transition-all duration-300 hover:bg-rosewood disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send enquiry'}
            </button>
            <p role="status" aria-live="polite" className="min-h-6 text-sm">
              {status === 'success' && (
                <span className="text-obsidian">Thank you. We have your enquiry and sent a confirmation to your email.</span>
              )}
              {status === 'error' && (
                <span className="text-rosewood">{error} You can also message us on WhatsApp.</span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
