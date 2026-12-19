'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

type TargetDelta = { x: number; y: number; scale: number };

/**
 * Opening screen using the dark-mode Weavon logo on the site's obsidian
 * background, gliding seamlessly into the navbar logo with zero blink.
 */
export default function Preloader() {
  const [phase, setPhase] = useState<'center' | 'fly' | 'done'>('center');
  const [delta, setDelta] = useState<TargetDelta>({ x: 0, y: 0, scale: 0.35 });
  const logoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if (window.scrollY > 0) {
      const prev = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      requestAnimationFrame(() => {
        document.documentElement.style.scrollBehavior = prev;
      });
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      window.dispatchEvent(new Event('weavon-intro-done'));
      setPhase('done');
      return;
    }

    const flyTimer = setTimeout(() => {
      const navEl = document.getElementById('navbar-wordmark');
      const centerEl = logoRef.current;

      if (navEl && centerEl) {
        const navRect = navEl.getBoundingClientRect();
        const centerRect = centerEl.getBoundingClientRect();
        const dx = navRect.left + navRect.width / 2 - (centerRect.left + centerRect.width / 2);
        const dy = navRect.top + navRect.height / 2 - (centerRect.top + centerRect.height / 2);
        const targetScale = navRect.height / centerRect.height;
        setDelta({ x: dx, y: dy, scale: targetScale });
      }
      setPhase('fly');
    }, 750);

    const handoffTimer = setTimeout(() => {
      window.dispatchEvent(new Event('weavon-intro-done'));
      requestAnimationFrame(() => setPhase('done'));
    }, 2120);

    return () => {
      clearTimeout(flyTimer);
      clearTimeout(handoffTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center"
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'fly' ? 0 : 1 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-obsidian"
      />

      <motion.div
        ref={logoRef}
        initial={{ opacity: 0, scale: 0.95, y: 6 }}
        animate={
          phase === 'fly'
            ? { opacity: 1, x: delta.x, y: delta.y, scale: delta.scale }
            : { opacity: 1, x: 0, y: 0, scale: 1 }
        }
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 origin-center will-change-transform"
      >
        <div className="relative h-28 w-56 sm:h-40 sm:w-80">
          <Image
            src="/images/dark mode logo.png"
            alt="Weavon"
            fill
            priority
            sizes="(max-width: 640px) 224px, 320px"
            className="object-contain"
          />
        </div>
      </motion.div>
    </div>
  );
}
