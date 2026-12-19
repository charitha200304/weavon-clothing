'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { categories, looks, type Category } from '@/lib/site';
import ModernImage from './ModernImage';
import Reveal from './Reveal';

// Asymmetric 12-column editorial bento spans for the 8 lookbook items on desktop
const bentoSpans = [
  'lg:col-span-5 lg:row-span-2 min-h-[420px] sm:min-h-[480px] lg:min-h-[600px]',
  'lg:col-span-4 min-h-[320px] lg:min-h-[290px]',
  'lg:col-span-3 min-h-[320px] lg:min-h-[290px]',
  'lg:col-span-3 min-h-[320px] lg:min-h-[290px]',
  'lg:col-span-4 min-h-[320px] lg:min-h-[290px]',
  'lg:col-span-4 min-h-[340px] lg:min-h-[340px]',
  'lg:col-span-5 min-h-[340px] lg:min-h-[340px]',
  'lg:col-span-3 min-h-[340px] lg:min-h-[340px]',
];

export default function Gallery() {
  const [cat, setCat] = useState<Category>('All');
  const [active, setActive] = useState<number | null>(null);
  const shown = looks.filter((l) => cat === 'All' || l.category === cat);

  const stepActive = useCallback((dir: 1 | -1) => {
    setActive((prev) => {
      if (prev === null) return null;
      return (prev + dir + looks.length) % looks.length;
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') stepActive(1);
      if (e.key === 'ArrowLeft') stepActive(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepActive]);

  return (
    <section id="collection" className="bg-blush/70 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="blur-in">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rosewood">Lookbook</p>
            <h2 className="mt-2 font-display text-4xl font-medium text-obsidian sm:text-5xl">
              Curated pieces
            </h2>
          </Reveal>

          <Reveal variant="fade-up" delay={0.1}>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter collection">
              {categories.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={cat === c}
                  onClick={() => setCat(c)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 sm:px-5 sm:text-sm ${
                    cat === c
                      ? 'border-obsidian bg-obsidian text-pearl shadow-md shadow-obsidian/15'
                      : 'border-obsidian/15 bg-pearl/75 text-obsidian/80 hover:border-rosewood hover:text-rosewood'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
          {shown.map((l, idx) => {
            const globalIndex = looks.indexOf(l);
            const spanClass =
              cat === 'All'
                ? bentoSpans[globalIndex] ?? 'lg:col-span-4 min-h-[340px]'
                : 'lg:col-span-6 min-h-[380px] sm:min-h-[440px]';

            return (
              <motion.button
                key={l.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 4) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActive(globalIndex)}
                className={`group relative block w-full overflow-hidden rounded-3xl bg-velvet text-left shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-obsidian/20 ${spanClass}`}
                aria-label={`View ${l.title}`}
              >
                <ModernImage
                  src={l.src}
                  alt={l.title}
                  fill
                  priority={globalIndex === 0}
                  loading="eager"
                  noFade
                  shimmerDark
                  sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />

                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="rounded-full border border-pearl/20 bg-obsidian/45 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-pearl backdrop-blur-md">
                      {l.category}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pearl/90 text-obsidian opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-obsidian/85 via-obsidian/35 to-transparent p-5 pt-20 text-pearl">
                    <div>
                      <p className="font-display text-2xl font-medium leading-tight sm:text-[1.65rem]">
                        {l.title}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-champagne/90">
                      0{globalIndex + 1}
                    </span>
                  </div>
                </motion.button>
              );
            })}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={looks[active].title}
          >
            <button
              className="absolute right-4 top-4 z-10 rounded-full bg-pearl/95 p-3 text-obsidian shadow-lg transition hover:bg-champagne sm:right-6 sm:top-6"
              aria-label="Close"
              onClick={() => setActive(null)}
            >
              <X size={20} />
            </button>

            <button
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-pearl/15 p-3 text-pearl backdrop-blur-md transition hover:bg-champagne hover:text-obsidian sm:left-6"
              aria-label="Previous look"
              onClick={(e) => {
                e.stopPropagation();
                stepActive(-1);
              }}
            >
              <ChevronLeft size={22} />
            </button>

            <button
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-pearl/15 p-3 text-pearl backdrop-blur-md transition hover:bg-champagne hover:text-obsidian sm:right-6"
              aria-label="Next look"
              onClick={(e) => {
                e.stopPropagation();
                stepActive(1);
              }}
            >
              <ChevronRight size={22} />
            </button>

            <motion.div
              key={looks[active].src}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[76vh] w-full max-w-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <ModernImage
                src={looks[active].src}
                alt={looks[active].title}
                fill
                shimmerDark
                sizes="(max-width: 768px) 94vw, 70vw"
                className="rounded-2xl object-contain"
              />
              <div className="absolute inset-x-0 -bottom-11 text-center text-pearl">
                <p className="font-display text-xl">{looks[active].title}</p>
                <p className="text-xs uppercase tracking-widest text-champagne">{looks[active].category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
