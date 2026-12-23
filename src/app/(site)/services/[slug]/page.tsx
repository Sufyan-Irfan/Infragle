import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Globe, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { pricing, pricingNote, services } from "@/lib/site";
import { serviceAccents, serviceDetails, serviceIcons } from "@/lib/service-details";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found — Infragle" };
  return {
    title: `${service.title} — Services | Infragle`,
    description: `${service.description} Fixed price agreed before work starts, with weekly demos.`,
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const index = services.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();

  const service = services[index];
  const extra = serviceDetails[service.slug];
  const Icon = serviceIcons[service.slug] ?? Globe;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <main>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { href: `/services/${service.slug}`, label: service.title },
        ]}
        eyebrow={`Service ${String(index + 1).padStart(2, "0")}`}
        title={
          <>
            <span
              className={`mr-4 inline-grid h-14 w-14 translate-y-[-2px] place-items-center rounded-2xl bg-gradient-to-br align-middle ${serviceAccents[index]} ring-1 ring-white/10`}
            >
              <Icon className="h-7 w-7" />
            </span>
            {service.title}
          </>
        }
        description={extra?.lead ?? service.description}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Get a free quote
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            All services
          </Link>
        </div>
      </PageHero>

      {/* What you get */}
      <section className="relative py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <div className="glass rounded-3xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  What you <span className="font-light italic text-gradient">get</span>
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                  {service.description}
                </p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {(extra?.deliverables ?? service.points).map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.035] px-4 py-3 text-sm text-slate-200"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="flex flex-col gap-5">
              <Reveal delay={80}>
                <div className="glass rounded-3xl p-6 sm:p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-500/10 text-indigo-300 ring-1 ring-white/10">
                    <Target className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-4 text-lg font-semibold text-white">Best for</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {extra?.bestFor ?? "Teams that want a reliable partner from idea to launch."}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="glass rounded-3xl p-6 sm:p-7">
                  <h3 className="font-display text-lg font-semibold text-white">Starting price</h3>
                  <ul className="mt-4 space-y-3">
                    {pricing.slice(0, 4).map((p) => (
                      <li key={p.name} className="flex items-start justify-between gap-3 text-sm">
                        <span className="text-slate-300">{p.name}</span>
                        <span className="shrink-0 font-semibold text-white">from {p.price}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs leading-relaxed text-slate-400">{pricingNote}</p>
                  <Link
                    href="/pricing"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition hover:text-white"
                  >
                    See full pricing
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="relative py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrowStyle="bar"
              eyebrow="More services"
              title={
                <>
                  Other ways we can <span className="font-light italic text-cyan-300">help you</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={i * 50}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-white/8 bg-white/[0.035] p-5 transition hover:border-white/20 hover:bg-white/[0.06]"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-display text-base font-semibold text-white">{s.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                  </span>
                  <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                    {s.description}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Pricing />
      <Faq />
      <CtaBand
        title={
          <>
            Ready to start your{" "}
            <span className="font-light italic text-gradient">{service.title.toLowerCase()}</span>{" "}
            project?
          </>
        }
      />
    </main>
  );
}
