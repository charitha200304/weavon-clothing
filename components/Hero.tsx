'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { waLink } from '@/lib/site';
import ModernImage from './ModernImage';

const words = ['Elegance', 'in', 'every', 'stitch.'];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.3]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-obsidian text-pearl"
    >
      {/* Ambient editorial lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-champagne/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-24 h-[26rem] w-[26rem] rounded-full bg-rosewood/20 blur-3xl"
      />

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-8 px-5 pb-12 pt-20 sm:gap-12 sm:px-8 sm:pb-16 sm:pt-28 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div style={{ opacity: textOpacity }}>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-velvet/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-champagne"
          >
            <Sparkles size={13} className="animate-pulse text-champagne" />
            Custom Couture &bull; Sri Lanka
          </motion.span>

          <h1 className="font-display text-[clamp(3rem,8.5vw,6.8rem)] font-medium leading-[0.94] tracking-tight">
            {words.map((w, i) => (
              <span key={w} className="mr-[0.24em] inline-block overflow-hidden align-bottom">
                <motion.span
                  className={`inline-block ${w === 'stitch.' ? 'italic text-champagne' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.12 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-md text-base leading-relaxed text-pearl/75 sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
          >
            Made-to-measure dresses and evening wear, designed with you in Colombo and delivered anywhere in Sri Lanka.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap gap-3 sm:gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8 }}
          >
            <a
              href="#contact"
              className="rounded-full bg-champagne px-7 py-3.5 text-sm font-semibold text-obsidian transition-all duration-300 hover:bg-pearl hover:shadow-lg hover:shadow-champagne/20 sm:px-8 sm:py-4 sm:text-base"
            >
              Book a consultation
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-pearl/25 px-7 py-3.5 text-sm font-medium text-pearl transition-all duration-300 hover:border-champagne hover:bg-champagne/10 hover:text-champagne sm:px-8 sm:py-4 sm:text-base"
            >
              Chat on WhatsApp
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm md:max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="arch absolute -right-3 -top-3 h-full w-full border border-champagne/50 sm:-right-4 sm:-top-4" aria-hidden />
          <div className="arch relative aspect-[4/5] overflow-hidden bg-velvet shadow-2xl shadow-black/40">
            <motion.div className="h-full w-full" style={{ y: imageY }}>
              <ModernImage
                src="/images/White Gown Mirror Portrait.png"
                alt="Weavon bespoke ivory lace gown with golden rim lighting"
                fill
                priority
                shimmerDark
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 60vw, 42vw"
                className="object-cover object-center"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
