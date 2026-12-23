import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { pricing, pricingNote } from "@/lib/site";

export default function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute top-1/3 left-0 -z-10 h-[420px] w-[420px] rounded-full bg-indigo-700/10 blur-[120px]" />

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

        <div className="mt-10 grid gap-5 md:grid-cols-6">
          {pricing.map((p, i) => {
            const wide = i >= 3;
            return (
              <Reveal
                key={p.name}
                delay={i * 60}
                className={wide ? "md:col-span-3" : "md:col-span-2"}
              >
                <article className="card-glow flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.035] p-6 sm:p-7">
                  <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
                  <div className="mt-4 flex items-end gap-1.5">
                    <span className="pb-1 text-xs text-slate-400">from</span>
                    <span className="font-display text-3xl leading-none font-bold text-white">
                      {p.price}
                    </span>
                    {p.suffix && (
                      <span className="pb-0.5 text-sm text-slate-400">{p.suffix}</span>
                    )}
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{p.note}</p>
                  <div className="mt-5 flex items-center gap-2 border-t border-white/8 pt-4 text-[13px] text-slate-300">
                    <Check className="h-4 w-4 shrink-0 text-cyan-400" />
                    Fixed quote before work starts
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-300">{pricingNote}</p>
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
