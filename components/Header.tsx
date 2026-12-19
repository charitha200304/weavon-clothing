'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Facebook, Instagram, Menu, X } from 'lucide-react';
import { site, waLink } from '@/lib/site';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#collection', label: 'Collection' },
  { href: '#process', label: 'How it works' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`relative inline-block h-10 w-24 sm:h-11 sm:w-28 ${className}`}>
      <Image
        src="/images/dark mode logo.png"
        alt="Weavon"
        fill
        loading="eager"
        sizes="128px"
        className="object-contain"
      />
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const onDone = () => setIntroDone(true);
    window.addEventListener('weavon-intro-done', onDone);
    const fallback = setTimeout(() => setIntroDone(true), 2300);
    return () => {
      window.removeEventListener('weavon-intro-done', onDone);
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    if (open) {
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      body.style.touchAction = 'none';
      body.dataset.menuOpen = 'true';
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.touchAction = '';
      body.dataset.menuOpen = 'false';
    }
    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.touchAction = '';
      delete body.dataset.menuOpen;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-pearl/10 bg-obsidian/85 shadow-lg shadow-obsidian/20 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          id="navbar-wordmark"
          href="#top"
          aria-label="Weavon home"
          className={`relative z-50 inline-flex items-center ${
            introDone ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Wordmark />
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-pearl/80 md:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative py-1 transition-colors hover:text-champagne after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-champagne after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-champagne px-5 py-2 font-semibold text-obsidian transition-all duration-300 hover:bg-pearl hover:shadow-md hover:shadow-champagne/20"
          >
            Chat with us
          </a>
        </nav>

        <button
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-pearl/15 bg-velvet/60 text-pearl backdrop-blur-md transition hover:border-champagne hover:text-champagne md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex h-[100dvh] touch-none flex-col justify-between overflow-hidden bg-obsidian/95 px-6 pb-8 pt-24 backdrop-blur-2xl md:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col">
              {links.map((l, idx) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.4 }}
                  className="group flex items-center justify-between border-b border-pearl/10 py-4 text-pearl transition-colors hover:text-champagne"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-champagne/80">0{idx + 1}</span>
                    <span className="font-display text-3xl font-medium">{l.label}</span>
                  </div>
                  <ArrowUpRight size={20} className="text-pearl/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-champagne" />
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="space-y-5"
            >
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-champagne py-4 text-center font-semibold text-obsidian shadow-lg shadow-champagne/20"
              >
                Chat on WhatsApp
              </a>

              <div className="flex items-center justify-between text-xs text-pearl/60">
                <span>{site.location}</span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Weavon on Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-pearl/15 bg-velvet/70 text-pearl/80 transition hover:border-champagne hover:bg-champagne hover:text-obsidian"
                  >
                    <Instagram size={16} />
                  </a>
                  <a
                    href={site.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Weavon on TikTok"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-pearl/15 bg-velvet/70 text-pearl/80 transition hover:border-champagne hover:bg-champagne hover:text-obsidian"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Weavon on Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-pearl/15 bg-velvet/70 text-pearl/80 transition hover:border-champagne hover:bg-champagne hover:text-obsidian"
                  >
                    <Facebook size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
