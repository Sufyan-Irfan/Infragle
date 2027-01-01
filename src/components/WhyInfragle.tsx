import { Code2, ShieldCheck, Target } from "lucide-react";
import Reveal from "./Reveal";

const metrics = [
  { value: "100%", label: "IP Ownership" },
  { value: "24h", label: "Response SLA" },
  { value: "99.9%", label: "Uptime Architecture" },
  { value: "2+", label: "Proprietary Products" },
] as const;

const pillars = [
  {
    title: "Senior-Led Engineering",
    text: "You work directly with senior architects and product engineers—eliminating account-manager handoffs and accelerating every sprint.",
    icon: Code2,
  },
  {
    title: "Business-First Architecture",
    text: "We scope around measurable business outcomes, fixed milestones, and maintainable systems—never bloated technology for its own sake.",
    icon: Target,
  },
  {
    title: "Long-Term Ownership & SLA",
    text: "NDA-protected delivery with 100% repository ownership, clean documentation, and dedicated post-launch support.",
    icon: ShieldCheck,
  },
] as const;

export default function WhyInfragle() {
  return (
    <section
      id="why-infragle"
      className="border-t border-[#E5E5E5] bg-[#F4F4F5] py-20 text-ink sm:py-24"
    >
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              04 / WHY INFRAGLE
            </p>
            <h2 className="font-display mt-3.5 text-[2rem] leading-[1.08] font-semibold tracking-tight text-ink sm:text-[2.5rem] lg:text-[2.85rem]">
              Senior-Led Engineering.{" "}
              <span className="text-accent">Enterprise Execution.</span>
            </h2>
          </div>
        </Reveal>

        {/* Compact 4-Metric Enterprise Strip */}
        <div className="mt-10 grid grid-cols-2 divide-x divide-y divide-[#E5E5E5] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white lg:grid-cols-4 lg:divide-y-0">
          {metrics.map((m) => (
            <div key={m.label} className="p-5 sm:p-6">
              <p className="font-display text-3xl leading-none font-semibold tracking-tight text-ink sm:text-[2.4rem]">
                {m.value}
              </p>
              <p className="mt-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-accent uppercase">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Crisp Differentiators */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E5E5E5] bg-white p-6 transition-colors hover:border-accent/40">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#FFF3ED] text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-5 text-lg font-semibold tracking-tight text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
