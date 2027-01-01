import { Clock, Layers, Server, ShieldCheck, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Metric = {
  value: string;
  label: string;
  note: string;
  icon: LucideIcon;
};

const metrics: Metric[] = [
  {
    value: "100%",
    label: "Code & IP Ownership",
    note: "Full repository, architecture, and intellectual property transferred directly to your organization.",
    icon: ShieldCheck,
  },
  {
    value: "2+",
    label: "Proprietary Products",
    note: "In-house software built and operated by our engineering team alongside client systems.",
    icon: Layers,
  },
  {
    value: "99.9%",
    label: "Uptime-First Architecture",
    note: "Production-hardened deployments with automated testing, monitoring, and resilient cloud design.",
    icon: Server,
  },
  {
    value: "24h",
    label: "Dedicated Response SLA",
    note: "Direct access to senior engineers with guaranteed business-day communication across US & UK overlap.",
    icon: Clock,
  },
];

export default function Impact() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-surface py-20 sm:py-28">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            eyebrow="03 — Engineering Standards"
            title={
              <>
                Enterprise standards we{" "}
                <span className="text-accent">stand behind.</span>
              </>
            }
            description="Built for reliability, transparency, and long-term technical ownership from day one."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.label} delay={i * 60}>
                <div className="card-lift group relative flex h-full min-h-[248px] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-card p-6 text-ink hover:border-accent/40">
                  <div className="relative flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-xs font-semibold tracking-[0.16em] text-muted/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <div className="font-display text-[3rem] leading-none font-semibold tracking-tight text-ink">
                      {m.value}
                    </div>
                    <div className="mt-3 text-sm font-semibold text-accent">{m.label}</div>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{m.note}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
