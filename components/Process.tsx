import { steps } from '@/lib/site';
import Reveal from './Reveal';

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <Reveal variant="blur-in">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rosewood">The Process</p>
        <h2 className="mt-2 max-w-xl font-display text-4xl font-medium leading-tight text-obsidian sm:text-5xl">
          From your idea to your doorstep
        </h2>
      </Reveal>

      <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-10">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1} variant="fade-up">
            <li className="group rounded-2xl border border-obsidian/10 bg-blush/35 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:bg-blush/70 hover:shadow-lg hover:shadow-obsidian/5">
              <div className="flex items-center gap-4 text-rosewood">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-champagne bg-pearl font-display text-xl font-semibold text-obsidian transition-colors duration-300 group-hover:bg-champagne">
                  {i + 1}
                </span>
                {i < steps.length - 1 && (
                  <span className="stitch-line hidden flex-1 text-champagne/60 lg:block" aria-hidden />
                )}
              </div>
              <h3 className="mt-6 font-display text-2xl font-medium text-obsidian">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-obsidian/70 sm:text-base">{s.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
