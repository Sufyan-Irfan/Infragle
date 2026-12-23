import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Globe, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/site";
import { serviceAccents, serviceDetails, serviceIcons } from "@/lib/service-details";

export const metadata: Metadata = {
  title: "Services — Web, App, AI & Design | Infragle",
  description:
    "Web development, web apps, mobile apps, UI/UX design, e-commerce and cloud support. Fixed price agreed before work starts, with weekly demos.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
        ]}
        eyebrow="Services"
        title={
          <>
            Everything you need to{" "}
            <span className="font-light italic text-gradient">ship a great product</span>
          </>
        }
        description="From the first sketch to the final deploy, we cover the full product lifecycle under one roof. Pick a service to see what you get and how it works."
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Get a free quote
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
          >
            See pricing
          </Link>
        </div>
      </PageHero>

      <section className="relative py-10 sm:py-14">
        <div className="pointer-events-none absolute top-1/3 left-0 -z-10 h-[420px] w-[420px] rounded-full bg-indigo-700/10 blur-[120px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 lg:grid-cols-2">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.slug] ?? Globe;
              const extra = serviceDetails[s.slug];
              return (
                <Reveal key={s.slug} delay={(i % 2) * 80} className="h-full">
                  <article className="card-glow flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.035] p-7 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${serviceAccents[i]} ring-1 ring-white/10`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="font-display text-sm font-semibold text-slate-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h2 className="font-display mt-5 text-2xl font-semibold text-white">{s.title}</h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-200">{s.description}</p>
                    {extra && (
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">{extra.lead}</p>
                    )}

                    <div className="mt-6 border-t border-white/8 pt-5">
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-cyan-300 uppercase">
                        What you get
                      </p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {(extra?.deliverables ?? s.points).map((d) => (
                          <li key={d} className="flex items-start gap-2 text-[13px] leading-snug text-slate-300">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5">
                      <Link
                        href={`/services/${s.slug}`}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-cyan-300"
                      >
                        Explore {s.title}
                        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:text-white"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                        Get a quote
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Process />
      <Pricing />
      <CtaBand />
    </main>
  );
}
