import Reveal from "./Reveal";
import { processNote, processSteps } from "@/lib/site";

export default function Process() {
  return (
    <section
      id="process"
      className="border-t border-[#E5E5E5] bg-white py-20 text-ink sm:py-24"
    >
      <div className="container-x">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                05 / HOW WE DELIVER
              </p>
              <h2 className="font-display mt-3.5 text-[2rem] leading-[1.08] font-semibold tracking-tight text-ink sm:text-[2.5rem] lg:text-[2.85rem]">
                From discovery to <span className="text-accent">production launch.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <p className="max-w-md border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
              {processNote}
            </p>
          </Reveal>
        </div>

        {/* Desktop: 5-step horizontal timeline bar | Mobile: compact vertical timeline */}
        <ol className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-5">
          {/* Horizontal connector line on desktop */}
          <span
            className="pointer-events-none absolute top-[18px] right-6 left-6 hidden h-px bg-[#E5E5E5] lg:block"
            aria-hidden="true"
          />
          {/* Vertical connector line on mobile */}
          <span
            className="pointer-events-none absolute top-4 bottom-4 left-[17px] w-px bg-[#E5E5E5] lg:hidden"
            aria-hidden="true"
          />

          {processSteps.map((s) => (
            <li
              key={s.step}
              className="relative flex items-start gap-4 lg:flex-col lg:gap-0"
            >
              <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent/40 bg-[#FFF3ED] font-mono text-xs font-bold text-accent">
                {s.step}
              </span>

              <div className="min-w-0 pt-0.5 lg:mt-5 lg:pt-0">
                <h3 className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {s.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
