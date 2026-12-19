import ModernImage from './ModernImage';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-obsidian text-pearl">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-rosewood/15 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-14 lg:py-32">
        <Reveal variant="scale-in">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-champagne/30 bg-velvet shadow-2xl shadow-black/40 sm:max-w-md">
            <ModernImage
              src="/images/shop image.jpg"
              alt="Weavon Colombo studio"
              fill
              shimmerDark
              sizes="(max-width: 640px) 90vw, 448px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.12} variant="slide-left">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">Our Studio</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">
            A Colombo studio for dresses that fit the moment
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-pearl/75 sm:text-lg">
            Weavon designs and stitches outfits for birthdays, parties, evenings out and the days you want to remember. Tell us the occasion and the colours you love. We handle the pattern, the fabric and the finishing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
