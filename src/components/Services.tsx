import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/site";
import { serviceIcons } from "@/lib/service-details";

const spans = [
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/10 bg-navy py-20 text-white sm:py-28"
    >
      <div className="hero-grid-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_20%_0%,#000_10%,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="02 — Services"
              title={
                <>
                  Digital solutions built around{" "}
                  <span className="text-sky">real business needs.</span>
                </>
              }
              description="From the first idea to the final product, we build around the problem — not the hype."
            />
          </Reveal>
          <Reveal delay={100}>
            <Link href="/services" className="btn btn-ghost-light">
              Explore Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.slug];
            const light = i === 0;
            const accent = i === 1;
            const darkCard = !light && !accent;

            const titleCls = light ? "text-ink" : "text-white";
            const descCls = light ? "text-muted" : "text-white/70";
            const numCls = light
              ? "text-navy/10"
              : accent
                ? "text-white/20"
                : "text-white/10";
            const iconCls = accent
              ? "bg-white text-accent"
              : darkCard
                ? "bg-white/10 text-sky"
                : "bg-soft text-accent";
            const chipCls = light
              ? "border-line bg-paper text-ink/70"
              : "border-white/15 text-white/75";
            const linkCls = light ? "text-ink" : "text-white";
            const arrowCls = light
              ? "border-line group-hover:border-accent"
              : "border-white/25 group-hover:border-white";

            return (
              <Reveal key={s.slug} delay={i * 80} className={spans[i]}>
                <Link
                  href={`/services/${s.slug}`}
                  className={`card-lift group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-2xl p-6 sm:p-7 ${
                    light
                      ? "border border-transparent bg-white"
                      : accent
                        ? "border border-transparent bg-accent"
                        : "border border-white/10 bg-white/[0.045] hover:border-white/25 hover:bg-white/[0.08]"
                  }`}
                >
                  <span
                    className={`font-display pointer-events-none absolute top-4 right-5 text-[4.4rem] leading-none font-semibold tracking-tight select-none ${numCls}`}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`grid h-12 w-12 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 ${iconCls}`}
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                  </span>

                  <h3
                    className={`font-display mt-7 max-w-[16rem] text-[1.35rem] leading-[1.15] font-semibold tracking-tight sm:text-[1.5rem] ${titleCls}`}
                  >
                    {s.title}
                  </h3>
                  <p className={`mt-3 max-w-md text-sm leading-relaxed ${descCls}`}>
                    {s.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {s.points.slice(0, 3).map((p) => (
                      <span
                        key={p}
                        className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${chipCls}`}
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  <span
                    className={`mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold ${linkCls}`}
                  >
                    Learn More
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-full border transition group-hover:translate-x-1 ${arrowCls}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>

                  <span
                    className={`absolute right-0 bottom-0 left-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                      light ? "bg-accent" : accent ? "bg-white" : "bg-accent"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
