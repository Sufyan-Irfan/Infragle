import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/site";
import { serviceDetails, serviceIcons } from "@/lib/service-details";

export const metadata: Metadata = {
  title: "Services — Websites, Software, AI & Mobile",
  description:
    "Website development, custom web applications, SaaS and MVP development, AI and workflow automation, and mobile app development. Fixed price agreed before work starts.",
};

export default function ServicesPage() {
  return (
    <main className="page-enter">
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
        ]}
        eyebrow="Services"
        title={
          <>
            Digital solutions built around <span className="text-accent">real business needs.</span>
          </>
        }
        description="From the first idea to the final product, we design and build websites, custom software and AI-powered solutions. Every service starts with the problem, not the technology."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            Discuss a Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link href="/pricing" className="btn btn-outline">
            See Pricing
          </Link>
        </div>
      </PageHero>

      {/* Quick index */}
      <section className="border-b border-line bg-white py-10">
        <div className="container-x flex flex-wrap gap-x-8 gap-y-3">
          {services.map((s, i) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="font-display text-sm font-medium text-muted transition hover:text-ink"
            >
              <span className="mr-2 text-xs font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </a>
          ))}
        </div>
      </section>

      {/* Service sections */}
      <section className="py-16 sm:py-24">
        <div className="container-x space-y-20 sm:space-y-28">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.slug];
            const extra = serviceDetails[s.slug];
            if (!extra) return null;
            return (
              <Reveal key={s.slug} as="article" className="scroll-mt-28" >
                <div id={s.slug} className="scroll-mt-28 border-t border-line pt-10">
                  <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-4">
                        <span className="font-display text-sm font-semibold tracking-[0.14em] text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="grid h-11 w-11 place-items-center rounded-lg border border-line bg-white text-accent">
                          {Icon && <Icon className="h-5 w-5" />}
                        </span>
                      </div>
                      <h2 className="font-display mt-5 text-[1.9rem] leading-[1.1] font-semibold tracking-tight text-ink sm:text-[2.4rem]">
                        {s.title}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-muted sm:text-[17px]">
                        {extra.lead}
                      </p>

                      <div className="mt-7 rounded-xl border border-line bg-soft/60 p-5">
                        <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
                          Best for
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink/80">{extra.bestFor}</p>
                      </div>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <Link href={`/services/${s.slug}`} className="btn btn-primary">
                          Service Details
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <Link href="/contact" className="btn btn-outline">
                          Discuss a Project
                        </Link>
                      </div>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
                      <div>
                        <h3 className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
                          What it includes
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {extra.includes.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
                          Problems it solves
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {extra.problems.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
                          Typical deliverables
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {extra.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
                          Technologies
                        </h3>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {extra.technologies.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-line bg-white px-2.5 py-1 text-xs font-medium text-muted"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <h3 className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
                          How we work
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {extra.process.map((p) => p.title).join(" → ")}. Each stage ends with a clear checkpoint.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Process />
      <Pricing />
      <Faq />
      <CtaBand />
    </main>
  );
}
