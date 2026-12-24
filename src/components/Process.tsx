import Link from "next/link";
import { MessagesSquare, PenTool, Code2, Rocket, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { processNote, processSteps } from "@/lib/site";

const icons = [MessagesSquare, PenTool, Code2, Rocket];

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute top-1/2 right-0 -z-10 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-cyan-600/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrowStyle="bar"
              eyebrow="How we work"
              title={
                <>
                  A simple process, <span className="font-light italic text-indigo-300">serious results</span>
                </>
              }
              description="No black boxes. You see progress every week and know exactly what comes next."
            />
          </Reveal>
          <Reveal delay={100}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
            >
              Book a free call
            </Link>
          </Reveal>
        </div>

        <div className="relative mt-12">
          {/* Connector line (desktop) */}
          <div className="pointer-events-none absolute top-14 right-[8%] left-[8%] hidden border-t border-dashed border-white/15 lg:block" />

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => {
              const Icon = icons[i] ?? Code2;
              return (
                <Reveal
                  key={s.step}
                  as="li"
                  delay={i * 100}
                  className={`h-full ${i % 2 === 1 ? "lg:mt-12" : ""}`}
                >
                  <article className="card-spot card-shine relative flex h-full flex-col rounded-3xl p-6 pt-7">
                    <span
                      aria-hidden
                      className="text-outline font-display pointer-events-none absolute top-3 right-4 text-[72px] leading-none font-black tracking-tighter opacity-60 select-none"
                    >
                      {s.step}
                    </span>

                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-cyan-500/10 text-indigo-200 ring-1 ring-white/10">
                      <Icon className="h-6 w-6" />
                    </span>

                    <span className="ribbon-tag mt-6 self-start">
                      <Sparkles className="h-3 w-3" /> Step {s.step}
                    </span>

                    <h3 className="font-display mt-3 text-lg font-semibold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal delay={120}>
          <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]">
            <div className="ribbon-stripes absolute inset-y-0 left-0 w-2" />
            <p className="px-5 py-4 text-center text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              {processNote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
