import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  HeartHandshake,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Process from "@/components/Process";
import Technologies from "@/components/Technologies";
import CtaBand from "@/components/CtaBand";
import { services, site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Infragle — Product studio in Karachi, working worldwide",
  description:
    "Infragle is a full-stack product studio from Karachi, Pakistan. We design and build websites, web apps and AI products with fixed pricing and weekly demos.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Fixed price upfront",
    text: "You get one clear price before work starts. No surprise bills in the middle of the project.",
  },
  {
    icon: CalendarCheck,
    title: "Weekly demos",
    text: "You see working progress every week. Feedback goes in early, not after launch.",
  },
  {
    icon: MessagesSquare,
    title: "Clear communication",
    text: "Simple updates in plain language. We reply within one business day.",
  },
  {
    icon: HeartHandshake,
    title: "Support after launch",
    text: "Our care plan keeps your product updated, fixed and improving every month.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
        eyebrow="About Infragle"
        title={
          <>
            A product studio from Karachi,{" "}
            <span className="font-light italic text-gradient">building for the world</span>
          </>
        }
        description="Infragle is a full-stack software studio. We help startups and growing businesses turn ideas into websites, web apps, AI products and mobile apps that people love to use."
      />

      {/* Story + stats */}
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrowStyle="bar"
                eyebrow="Who we are"
                title={
                  <>
                    Small team,{" "}
                    <span className="font-light italic text-cyan-300">serious craft</span>
                  </>
                }
              />
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                <p>
                  We are a lean team of designers and developers who love building
                  useful software. From the first call to the final launch, you work
                  directly with the people building your product.
                </p>
                <p>
                  We keep the process simple: agree on a fixed price, show working
                  progress every week, and launch on time. After launch, our care plan
                  keeps the product healthy while your business grows.
                </p>
                <p>
                  Our work covers live products like SLOVENT and Finventory, an AI voice
                  prototype called HaalChaal, and business websites such as RMI Surfaces.
                  We are based in {site.location}.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  See our projects
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
                >
                  Book a free call
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="card-spot rounded-2xl p-5">
                    <div className="font-display text-3xl font-bold text-gradient">{s.value}</div>
                    <div className="mt-1 text-sm text-slate-300">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-12 sm:py-16">
        <div className="pointer-events-none absolute top-1/3 left-0 -z-10 h-[380px] w-[380px] rounded-full bg-indigo-700/10 blur-[120px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrowStyle="bar"
              eyebrow="How we work"
              title={
                <>
                  Promises we keep on{" "}
                  <span className="font-light italic text-gradient">every project</span>
                </>
              }
              description="These are not slogans. They are part of how every Infragle project runs."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 70} className="h-full">
                  <article className="card-spot card-shine relative flex h-full flex-col rounded-3xl p-6">
                    <span
                      aria-hidden
                      className="text-outline font-display pointer-events-none absolute top-4 right-4 text-[54px] leading-none font-black opacity-60 select-none"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-cyan-500/10 text-indigo-200 ring-1 ring-white/10">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="font-display mt-5 text-lg font-semibold text-white">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{v.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services quick links */}
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                align="left"
                eyebrowStyle="bar"
                eyebrow="What we do"
                title={
                  <>
                    Services built for{" "}
                    <span className="font-light italic text-cyan-300">real business needs</span>
                  </>
                }
              />
              <Link
                href="/services"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
              >
                All services
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 50}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.035] px-5 py-4 transition hover:border-white/20 hover:bg-white/[0.06]"
                >
                  <span className="text-sm font-medium text-slate-200 transition group-hover:text-white">
                    {s.title}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Technologies />
      <CtaBand />
    </main>
  );
}
