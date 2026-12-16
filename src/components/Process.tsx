import { MessagesSquare, PenTool, Code2, Rocket } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { processSteps } from "@/lib/site";

const icons = [MessagesSquare, PenTool, Code2, Rocket];

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute top-1/2 right-0 -z-10 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-cyan-600/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                A simple process, <span className="text-gradient">serious results</span>
              </>
            }
            description="No black boxes. You see progress every week and know exactly what comes next."
          />
        </Reveal>

        <div className="relative mt-16">
          {/* Connector line (desktop) */}
          <div className="pointer-events-none absolute top-9 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-indigo-500/60 via-violet-500/40 to-cyan-400/60 lg:block" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((s, i) => {
              const Icon = icons[i] ?? Code2;
              return (
                <Reveal key={s.step} delay={i * 100} className="relative text-center">
                  <div className="relative mx-auto grid h-[72px] w-[72px] place-items-center rounded-2xl border border-white/12 bg-[#0a0c18] shadow-[0_0_40px_-12px_rgba(109,94,252,0.6)]">
                    <span className="absolute -top-2 -right-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-2 py-0.5 text-[10px] font-bold text-white">
                      {s.step}
                    </span>
                    <Icon className="h-7 w-7 text-indigo-300" />
                  </div>
                  <h3 className="font-display mt-6 text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mx-auto mt-2.5 max-w-xs text-sm leading-relaxed text-slate-400">
                    {s.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
