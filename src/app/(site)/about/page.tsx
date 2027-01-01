import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Technologies from "@/components/Technologies";
import CtaBand from "@/components/CtaBand";
import { differentiators, services, site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Digital Product Studio",
  description:
    "Infragle is a digital product and development studio based in Karachi, Pakistan, working with businesses and startups in the US, UK and beyond.",
};

export default function AboutPage() {
  return (
    <main className="page-enter">
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
        eyebrow="About Infragle"
        title={
          <>
            Senior-Led Engineering. <span className="text-accent">Enterprise Execution.</span>
          </>
        }
        description="Infragle is a product and service engineering company building scalable software, AI systems, and proprietary digital products."
      />

      {/* What we do */}
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">The Studio</span>
            <h2 className="font-display mt-5 text-[2rem] leading-[1.08] font-semibold text-ink sm:text-[2.5rem]">
              We turn complex ideas into purposeful digital products.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
              <p>
                Infragle designs and develops websites, custom software and AI-powered
                solutions for businesses and growing startups in the United States, the
                United Kingdom and beyond.
              </p>
              <p>
                We bring together design, development and problem-solving to help teams
                move from ideas to working products. From the first conversation to
                launch, you work directly with the people building your product.
              </p>
              <p>
                Our work covers live products like Finventory and SLOVENT, an AI voice
                concept called HaalChaal, and business websites such as RMI Surfaces.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="btn btn-primary">
                See Our Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Start a Conversation
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
              {stats.map((s) => (
                <div key={s.label} className="bg-white p-5">
                  <div className="font-display text-[2rem] leading-none font-semibold tracking-tight text-ink">
                    {s.value}
                  </div>
                  <div className="mt-2 text-xs leading-snug text-muted">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 border-l-2 border-accent pl-4">
              <p className="font-display text-sm font-semibold tracking-[0.16em] text-accent uppercase">
                Ideas to Impact.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{site.statement}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Working principles */}
      <section className="border-t border-line bg-white py-16 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="Working principles we keep on every project."
              description="These principles guide how we scope, design and build every product."
            />
          </Reveal>
          <div className="mt-14 grid gap-x-8 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={i * 70}>
                <span className="font-display text-sm font-semibold tracking-[0.14em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold tracking-tight text-ink">
                  {d.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we deliver */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Team</span>
            <h2 className="font-display mt-5 text-[2rem] leading-[1.08] font-semibold text-ink sm:text-[2.5rem]">
              A lean team, close to the work.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-[17px]">
              Infragle is a small studio of designers and developers based in Karachi,
              Pakistan. We keep the team small so decisions stay fast and quality stays
              high. We work in Pakistan time (UTC+5), with overlap for UK and US hours.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We do not publish team portraits or names you cannot meet. The people who
              talk to you are the people who design and build your product.
            </p>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-ink">
                How we deliver, in plain terms
              </h3>
              <ul className="mt-5 space-y-4">
                {[
                  "A fixed price agreed before work starts.",
                  "A working demo every week, so you see progress early.",
                  "Simple updates in plain language, with a reply within one business day.",
                  "NDAs available on request, before you share sensitive details.",
                  "A care plan for updates, fixes and small changes after launch.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-line bg-white py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Services built for real business needs."
            />
          </Reveal>
          <div className="mt-10 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 50}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between gap-4 border-b border-line py-4"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-display text-xs font-semibold tracking-[0.14em] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-lg font-medium text-ink transition group-hover:text-accent">
                      {s.title}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Technologies />
      <CtaBand />
    </main>
  );
}
