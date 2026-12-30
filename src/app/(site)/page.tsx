import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  MessagesSquare,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Impact from "@/components/Impact";
import Process from "@/components/Process";
import Technologies from "@/components/Technologies";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getProjects } from "@/lib/db";
import { differentiators, site } from "@/lib/site";

export const dynamic = "force-dynamic";

const ticker = [
  "Website Design & Development",
  "Custom Web Applications",
  "SaaS & MVP Development",
  "AI & Workflow Automation",
  "Mobile Applications",
  "Ideas to Impact",
];

const principleIcons: LucideIcon[] = [Target, Code2, MessagesSquare, TrendingUp];

function TickerRow({ hidden }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ticker.map((item) => (
        <span key={item} className="flex items-center">
          <span className="font-display px-5 text-sm font-semibold tracking-[0.16em] whitespace-nowrap text-white uppercase sm:px-8 sm:text-base">
            {item}
          </span>
          <span className="text-lg leading-none text-white/50" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

const introBlocks = [
  { title: "Design + build", text: "One team from first sketch to final deploy." },
  { title: "Weekly demos", text: "You see working progress every week." },
  { title: "Direct access", text: "You talk to the people building the product." },
];

const agencyPoints = [
  "Karachi, Pakistan",
  "UTC+5 time zone",
  "UK & US overlap",
  "Direct access to builders",
];

export default async function Home() {
  const projects = await getProjects();

  return (
    <main>
      <Hero />

      {/* Services marquee band */}
      <div
        className="marquee-band relative flex overflow-hidden border-y border-white/10 bg-accent py-4 select-none sm:py-5"
        aria-label="What we do"
      >
        <div className="animate-marquee flex w-max shrink-0 items-center">
          <TickerRow />
          <TickerRow hidden />
        </div>
      </div>

      {/* Introduction */}
      <section className="relative overflow-hidden bg-paper py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="eyebrow">The Studio</span>
              <h2 className="font-display mt-5 max-w-xl text-[2.1rem] leading-[1.07] font-semibold tracking-tight text-ink sm:text-[2.8rem] lg:text-[3.1rem]">
                Technology should do more than work. It should{" "}
                <span className="text-accent">move your business forward.</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-7 max-w-xl space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
                <p>
                  We believe effective digital products start with understanding
                  people, processes and business goals.
                </p>
                <p>
                  Infragle combines thoughtful design and engineering to create
                  solutions that are functional, scalable and built with purpose.
                </p>
              </div>
              <ul className="mt-9 grid gap-5 border-t border-line pt-7 sm:grid-cols-3">
                {introBlocks.map((b, i) => (
                  <li key={b.title}>
                    <span className="font-display text-xs font-semibold tracking-[0.16em] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display mt-2 text-base font-semibold tracking-tight text-ink">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{b.text}</p>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="link-arrow group mt-8">
                More About the Studio
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
            <div className="relative mx-auto max-w-[520px] pb-8 sm:pl-6">
              <div
                className="absolute top-8 right-0 hidden h-40 w-40 rounded-3xl bg-accent/15 sm:block"
                aria-hidden="true"
              />
              <div className="frame img-zoom relative overflow-hidden rounded-[1.5rem]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/studio-workspace.jpg"
                    alt="A laptop screen with code in a product development workspace"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
                </div>
                <div className="absolute top-4 right-4 rounded-full border border-white/30 bg-navy/70 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                  Karachi → US &amp; UK
                </div>
              </div>

              <div className="float-slow relative z-10 -mt-10 ml-0 max-w-[300px] rounded-2xl border border-line bg-white p-5 shadow-[0_30px_60px_-38px_rgba(16,27,42,0.55)] sm:-ml-8">
                <p className="font-display text-xs font-bold tracking-[0.2em] text-accent uppercase">
                  Ideas to Impact.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">{site.statement}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Selected work */}
      <Work projects={projects} />

      {/* Services */}
      <Services />

      {/* Impact numbers */}
      <Impact />

      {/* Why Infragle */}
      <section className="border-t border-line bg-paper py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="04 — Why Infragle"
              title={
                <>
                  A better way to <span className="text-accent">build digital products.</span>
                </>
              }
              description="Four principles we keep on every project, from the first call to life after launch."
            />
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {differentiators.map((d, i) => {
              const Icon = principleIcons[i] ?? Target;
              return (
                <Reveal key={d.title} delay={i * 80}>
                  <div className="card-lift group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-7 sm:p-8">
                    <span
                      className="font-display pointer-events-none absolute -top-3 right-5 text-[5rem] leading-none font-semibold tracking-tight text-soft select-none transition-colors duration-500 group-hover:text-accent/15"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-soft text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display mt-6 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {d.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">{d.text}</p>
                    <span
                      className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <Process />

      {/* Technologies */}
      <Technologies />

      {/* Agency / Team */}
      <section className="relative overflow-hidden border-t border-line bg-soft py-20 sm:py-28">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow">07 — The Studio</span>
            <h2 className="font-display mt-5 max-w-lg text-[2.1rem] leading-[1.07] font-semibold tracking-tight text-ink sm:text-[2.8rem] lg:text-[3.1rem]">
              Small team. <span className="text-accent">Thoughtful execution.</span>
            </h2>
            <div className="mt-6 max-w-xl space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
              <p>
                Infragle is a digital product and development studio based in
                Karachi, Pakistan. We work with businesses and startups
                internationally, from early ideas to working products.
              </p>
              <p>
                We keep the team small so decisions stay fast and you always work
                directly with the people designing and building your product.
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {agencyPoints.map((p) => (
                <li
                  key={p}
                  className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink"
                >
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/about" className="btn btn-primary">
                About Us
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Start a Conversation
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
            <div className="relative mx-auto max-w-[480px]">
              <div
                className="absolute -right-4 -bottom-5 h-32 w-32 rounded-3xl bg-accent sm:h-40 sm:w-40"
                aria-hidden="true"
              />
              <div className="frame img-zoom relative overflow-hidden rounded-[1.5rem]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/agency-space.jpg"
                    alt="A modern, light studio workspace with desks and plants"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-[11px] font-semibold tracking-[0.16em] text-white uppercase">
                    Studio workspace
                  </div>
                </div>
              </div>

              <div className="float-slower absolute -top-6 -left-3 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-xl sm:block lg:-left-8">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                  Based in
                </p>
                <p className="font-display mt-0.5 text-base font-semibold text-ink">
                  Karachi, Pakistan
                </p>
                <p className="mt-0.5 text-xs text-muted">Working worldwide · {site.timezone}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ — replaces testimonials until real feedback exists */}
      <Faq />

      {/* Final CTA */}
      <CtaBand />
    </main>
  );
}
