import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { pricing, pricingNote } from "@/lib/site";

const tags = ["Start small", "For business", "AI product", "Most picked", "Ongoing"];

export default function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute top-1/3 left-0 -z-10 h-[420px] w-[420px] rounded-full bg-indigo-700/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[320px] w-[320px] rounded-full bg-cyan-600/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrowStyle="bar"
            eyebrow="Pricing"
            title={
              <>
                Clear starting prices, <span className="font-light italic text-gradient">fixed before we start</span>
              </>
            }
            description="Pick the closest match. After a free call you get one fixed price for your exact project."
          />
        </Reveal>

        <div className="mt-10 grid gap-x-5 gap-y-7 md:grid-cols-6">
          {pricing.map((p, i) => {
            const wide = i >= 3;
            const featured = i === 3;
            return (
              <Reveal
                key={p.name}
                delay={i * 60}
                className={wide ? "md:col-span-3" : "md:col-span-2"}
              >
                <div className={`relative h-full pt-3 ${featured ? "md:-mt-1" : ""}`}>
                  <span
                    className={`ribbon-tag absolute top-0 left-1/2 z-10 -translate-x-1/2 ${
                      featured ? "" : "ribbon-muted"
                    }`}
                  >
                    {featured && <Sparkles className="h-3 w-3" />}
                    {tags[i]}
                  </span>

                  <div className={featured ? "ring-conic h-full rounded-[1.7rem] p-[1.5px]" : "h-full"}>
                    <article
                      className={`card-spot card-shine flex h-full flex-col rounded-3xl p-6 pt-8 sm:p-7 sm:pt-9 ${
                        featured ? "card-featured" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display max-w-[15rem] text-lg leading-snug font-semibold text-white">
                          {p.name}
                        </h3>
                        <span className="font-display text-outline text-3xl leading-none font-black">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="mt-5 flex items-end gap-1.5">
                        <span className="pb-1 text-xs text-slate-400">from</span>
                        <span className="font-display text-4xl leading-none font-bold text-white">
                          {p.price}
                        </span>
                        {p.suffix && (
                          <span className="pb-0.5 text-sm text-slate-400">{p.suffix}</span>
                        )}
                      </div>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{p.note}</p>

                      <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-[13px] text-slate-200">
                        <Check className="h-4 w-4 shrink-0 text-cyan-400" />
                        Fixed quote before work starts
                      </div>
                    </article>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={100}>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="inline-flex items-center gap-2 text-sm text-slate-300">
              <Sparkles className="h-4 w-4 shrink-0 text-cyan-300" />
              {pricingNote}
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-14px_rgba(109,94,252,0.9)] transition hover:brightness-110"
            >
              Get a free quote
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
