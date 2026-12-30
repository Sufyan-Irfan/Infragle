import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/site";
import { serviceDetails, serviceIcons } from "@/lib/service-details";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return {
    title: `${service.title} — Services`,
    description: `${service.description} Fixed price agreed before work starts, with weekly demos.`,
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const index = services.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();

  const service = services[index];
  const extra = serviceDetails[service.slug];
  if (!extra) notFound();
  const Icon = serviceIcons[service.slug];
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <main className="page-enter">
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { href: `/services/${service.slug}`, label: service.title },
        ]}
        eyebrow={`Service ${String(index + 1).padStart(2, "0")}`}
        title={
          <span className="inline-flex items-start gap-4">
            {Icon && (
              <span className="mt-2 grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-white text-accent sm:mt-3 sm:h-14 sm:w-14">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
            )}
            <span>{service.title}</span>
          </span>
        }
        description={extra.lead}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            Discuss a Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link href="/services" className="btn btn-outline">
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>
        </div>
      </PageHero>

      {/* Includes + problems */}
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">What the service includes</span>
            <h2 className="font-display mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Everything needed to ship and run it.
            </h2>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {extra.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 border-b border-line pb-3 text-sm leading-relaxed text-ink/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-5">
            <div className="rounded-xl border border-line bg-soft/60 p-6 sm:p-7">
              <span className="eyebrow">Best for</span>
              <p className="mt-4 text-sm leading-relaxed text-ink/80">{extra.bestFor}</p>
              <h3 className="font-display mt-7 text-lg font-semibold text-ink">Problems it solves</h3>
              <ul className="mt-4 space-y-3">
                {extra.problems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deliverables + technologies */}
      <section className="border-t border-line bg-white py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Typical deliverables</span>
            <h2 className="font-display mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              What you receive at the end.
            </h2>
            <div className="mt-8 border-t border-line">
              {extra.deliverables.map((item, i) => (
                <div key={item} className="flex items-start gap-5 border-b border-line py-4 text-sm text-ink/85 sm:text-[15px]">
                  <span className="font-display text-xs font-semibold tracking-[0.14em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-5">
            <span className="eyebrow">Relevant technologies</span>
            <h2 className="font-display mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Proven tools, chosen for fit.
            </h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {extra.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-line bg-paper px-3.5 py-2 text-sm font-medium text-ink"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Development process */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">Development process</span>
            <h2 className="font-display mt-4 max-w-2xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              How this service runs, step by step.
            </h2>
          </Reveal>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {extra.process.map((p, i) => (
              <Reveal key={p.step} as="li" delay={i * 70} className="border-t border-line pt-5">
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-accent">
                  STEP {p.step}
                </span>
                <h3 className="font-display mt-2 text-lg font-semibold tracking-tight text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={100}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Discuss a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="border-t border-line bg-white py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">More services</span>
            <h2 className="font-display mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Other ways we can help.
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {others.map((s, i) => {
              const OtherIcon = serviceIcons[s.slug];
              return (
                <Reveal key={s.slug} delay={i * 50}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="card-lift group flex h-full items-start justify-between gap-4 rounded-xl border border-line bg-paper p-5"
                  >
                    <span>
                      <span className="flex items-center gap-2.5">
                        {OtherIcon && <OtherIcon className="h-4 w-4 text-accent" />}
                        <span className="font-display text-base font-semibold text-ink">{s.title}</span>
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-muted">{s.description}</span>
                    </span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                  </Link>
                </Reveal>
              );
            })}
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
            <span className="text-[#9fc2de]">{service.shortTitle.toLowerCase()}</span> project?
          </>
        }
      />
    </main>
  );
}
