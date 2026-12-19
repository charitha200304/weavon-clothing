import { services } from '@/lib/site';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal variant="blur-in">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rosewood">Bespoke Tailoring</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-obsidian sm:text-5xl">
            Cut for one person. <span className="italic text-rosewood">You.</span>
          </h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-obsidian/70 sm:text-lg">
            Every Weavon piece starts with your measurements and your idea, never a size chart.
          </p>
        </Reveal>

        <ul>
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07} variant="slide-left">
              <li className="group text-slate">
                <div className="stitch-line opacity-50 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="flex flex-col gap-2 rounded-2xl px-2 py-6 transition-all duration-300 group-hover:translate-x-2 group-hover:bg-blush/50 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10 sm:px-4 sm:py-7">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-champagne">0{i + 1}</span>
                    <h3 className="font-display text-2xl font-medium text-obsidian transition-colors group-hover:text-rosewood sm:text-3xl">
                      {s.title}
                    </h3>
                  </div>
                  <p className="max-w-sm text-sm text-obsidian/70 sm:text-right sm:text-base">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
          <li className="stitch-line text-slate opacity-50" aria-hidden />
        </ul>
      </div>
    </section>
  );
}
