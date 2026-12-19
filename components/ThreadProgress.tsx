'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Scroll progress indicator:
 * - Desktop (xl+): Stitched champagne thread down the left margin.
 * - Mobile/Tablet: Sleek top gradient progress bar.
 */
export default function ThreadProgress() {
  const { scrollYProgress } = useScroll();
  const scale = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-obsidian/10 xl:hidden">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-champagne via-rosewood to-champagne"
          style={{ scaleX: scale }}
        />
      </div>

      <div aria-hidden className="pointer-events-none fixed bottom-0 left-5 top-0 z-30 hidden xl:block">
        <div className="stitch-line-v absolute inset-y-0 left-0 text-champagne/35" />
        <motion.div
          className="absolute inset-y-0 left-[-1px] w-[3px] origin-top rounded-full bg-gradient-to-b from-champagne via-rosewood to-champagne"
          style={{ scaleY: scale }}
        />
      </div>
    </>
  );
}
