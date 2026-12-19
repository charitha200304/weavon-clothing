import { Facebook, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { site, waLink } from '@/lib/site';
import { Wordmark } from './Header';
import Reveal from './Reveal';

const navLinks = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#collection', label: 'Collection' },
  { href: '#process', label: 'How it works' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-pearl/10 bg-obsidian text-pearl/75">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-champagne/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 border-b border-pearl/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1fr]">
          {/* Brand & Socials */}
          <Reveal variant="fade-up">
            <Wordmark className="!h-12 !w-28 sm:!h-14 sm:!w-32" />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-pearl/65">
              {site.tagline}. Made-to-measure dresses and bespoke evening wear stitched in Colombo and delivered islandwide.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Weavon on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/15 bg-velvet/70 text-pearl/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-champagne hover:text-obsidian"
              >
                <Instagram size={18} />
              </a>

              <a
                href={site.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Weavon on TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/15 bg-velvet/70 text-pearl/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-champagne hover:text-obsidian"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden>
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Weavon on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/15 bg-velvet/70 text-pearl/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-champagne hover:text-obsidian"
              >
                <Facebook size={18} />
              </a>

              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/15 bg-velvet/70 text-pearl/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-champagne hover:text-obsidian"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </Reveal>

          {/* Navigation */}
          <Reveal variant="fade-up" delay={0.08}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block transition-colors hover:text-champagne">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Studio Info */}
          <Reveal variant="fade-up" delay={0.16}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">Studio</h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-champagne" />
                <span>{site.location} &mdash; Online consultations &amp; delivery islandwide</span>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-champagne">
                  <Mail size={17} className="shrink-0 text-champagne" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-velvet/80 px-4 py-2 text-xs font-semibold text-champagne transition hover:bg-champagne hover:text-obsidian"
                >
                  <MessageCircle size={14} /> Book via WhatsApp
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-pearl/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Weavon. All rights reserved.</p>
          <p className="text-pearl/40">Colombo, Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
