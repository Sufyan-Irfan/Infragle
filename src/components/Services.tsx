import {
  CloudCog,
  Globe,
  LayoutDashboard,
  PenTool,
  ShoppingBag,
  Smartphone,
  ArrowUpRight,
  Check,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/site";

const iconMap: Record<string, LucideIcon> = {
  "web-development": Globe,
  "web-apps": LayoutDashboard,
  "mobile-apps": Smartphone,
  "ui-ux": PenTool,
  ecommerce: ShoppingBag,
  "cloud-devops": CloudCog,
};

const accents = [
  "from-indigo-500/25 to-indigo-500/0 text-indigo-300",
  "from-violet-500/25 to-violet-500/0 text-violet-300",
  "from-cyan-500/25 to-cyan-500/0 text-cyan-300",
  "from-fuchsia-500/25 to-fuchsia-500/0 text-fuchsia-300",
  "from-amber-500/25 to-amber-500/0 text-amber-300",
  "from-emerald-500/25 to-emerald-500/0 text-emerald-300",
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute top-1/3 left-0 -z-10 h-[420px] w-[420px] rounded-full bg-indigo-700/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="What we do"
            title={
              <>
                Everything you need to <span className="font-light italic text-gradient">ship a great product</span>
              </>
            }
            description="From the first sketch to the final deploy, we cover the full product lifecycle under one roof."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = iconMap[s.slug] ?? Globe;
            return (
              <Reveal key={s.slug} delay={i * 70}>
                <article className="card-glow group flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.035] p-7">
                  <div className="flex items-start justify-between">
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${accents[i]} ring-1 ring-white/10`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>

                  <h3 className="font-display mt-6 text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{s.description}</p>

                  <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 pt-5 border-t border-white/8">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-1.5 text-[13px] text-slate-300">
                        <Check className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
