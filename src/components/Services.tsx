import Link from "next/link";
import { ArrowUpRight, Check, Globe, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/site";
import { serviceAccents as accents, serviceIcons as iconMap } from "@/lib/service-details";

const ribbons = [
  "Most requested",
  "For products",
  "iOS & Android",
  "Design first",
  "Sell online",
  "Always on",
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
                Everything you need to{" "}
                <span className="font-light italic text-gradient">ship a great product</span>
              </>
            }
            description="From the first sketch to the final deploy, we cover the full product lifecycle under one roof."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = iconMap[s.slug] ?? Globe;
            const featured = i === 0;
            return (
              <Reveal
                key={s.slug}
                delay={i * 70}
                className={`h-full ${featured ? "lg:col-span-2 lg:row-span-2" : ""}`}
              >
                <Link href={`/services/${s.slug}`} className="group block h-full">
                  <article
                    className={`card-spot card-shine flex h-full flex-col rounded-3xl p-7 ${
                      featured ? "lg:p-9" : ""
                    }`}
                  >
                    {/* Ghost number */}
                    <span
                      aria-hidden
                      className={`text-outline font-display pointer-events-none absolute right-4 bottom-2 leading-none font-black tracking-tighter opacity-70 select-none ${
                        featured ? "text-[150px]" : "text-[92px]"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Ribbon row */}
                    <div className="relative flex items-start justify-between gap-3">
                      <span
                        className={`grid place-items-center rounded-2xl bg-gradient-to-br ring-1 ring-white/10 ${
                          accents[i]
                        } ${featured ? "h-14 w-14" : "h-12 w-12"}`}
                      >
                        <Icon className={featured ? "h-7 w-7" : "h-6 w-6"} />
                      </span>
                      <span className="ribbon-tag relative">{ribbons[i]}</span>
                    </div>

                    <h3
                      className={`font-display relative mt-6 font-semibold text-white ${
                        featured ? "text-2xl sm:text-3xl" : "text-xl"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p className="relative mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
                      {s.description}
                    </p>

                    {featured && (
                      <div className="relative mt-6 hidden items-center gap-2 sm:flex">
                        {["Design", "Build", "Launch"].map((step, idx) => (
                          <span key={step} className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                              <Sparkles className="h-3 w-3 text-cyan-300" />
                              {step}
                            </span>
                            {idx < 2 && <span className="h-px w-6 bg-gradient-to-r from-indigo-400/60 to-cyan-400/60" />}
                          </span>
                        ))}
                      </div>
                    )}

                    <ul
                      className={`relative mt-6 grid gap-2 border-t border-white/8 pt-5 ${
                        featured ? "sm:grid-cols-2" : "grid-cols-2"
                      }`}
                    >
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-2.5 py-2 text-[13px] text-slate-200"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                          {p}
                        </li>
                      ))}
                    </ul>

                    {featured && (
                      <div className="relative mt-6 hidden flex-1 items-end md:flex">
                        <div className="w-full rounded-2xl border border-white/10 bg-[#0a0c16]/80 p-4 backdrop-blur">
                          <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                            <span className="ml-2 h-2 w-24 rounded-full bg-white/10" />
                            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                              <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              Live
                            </span>
                          </div>
                          <div className="mt-4 grid grid-cols-3 gap-3">
                            <div className="col-span-2 flex h-24 items-end gap-1.5 rounded-xl bg-white/[0.04] p-3">
                              {[38, 58, 44, 72, 55, 88, 66, 92].map((h, idx) => (
                                <span
                                  key={idx}
                                  className="flex-1 rounded-sm bg-gradient-to-t from-indigo-500/30 to-cyan-300/80"
                                  style={{ height: `${h}%` }}
                                />
                              ))}
                            </div>
                            <div className="space-y-2.5">
                              <div className="h-1/3 rounded-xl bg-gradient-to-br from-indigo-500/30 to-transparent ring-1 ring-white/10" />
                              <div className="h-1/3 rounded-xl bg-gradient-to-br from-cyan-500/25 to-transparent ring-1 ring-white/10" />
                              <div className="h-1/3 rounded-xl bg-gradient-to-br from-fuchsia-500/25 to-transparent ring-1 ring-white/10" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <span
                      className={`relative inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition group-hover:text-white ${
                        featured ? "mt-6" : "mt-auto pt-6"
                      }`}
                    >
                      Explore service
                      <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </article>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
