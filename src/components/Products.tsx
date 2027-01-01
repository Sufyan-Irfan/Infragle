import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function FinventoryMockup() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-dark-line bg-charcoal p-4 sm:p-5">
      <div
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-accent/15 blur-2xl"
        aria-hidden="true"
      />
      {/* Browser chrome */}
      <div className="relative flex items-center justify-between border-b border-dark-line pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-dark-line" />
          <span className="h-2 w-2 rounded-full bg-dark-line" />
          <span className="h-2 w-2 rounded-full bg-dark-line" />
        </div>
        <span className="rounded border border-dark-line bg-dark-card px-2.5 py-0.5 font-mono text-[10px] text-muted-dark">
          app.finventory.io/ledgers
        </span>
        <span className="text-[10px] font-medium text-accent">Multi-Entity</span>
      </div>

      {/* Dashboard body */}
      <div className="relative mt-4 grid grid-cols-[44px_1fr] gap-3 sm:grid-cols-[88px_1fr]">
        <div className="space-y-2 rounded-lg border border-dark-line bg-dark-card/60 p-2">
          <div className="h-2 w-full rounded bg-accent/80" />
          <div className="h-2 w-4/5 rounded bg-dark-line" />
          <div className="h-2 w-3/4 rounded bg-dark-line" />
          <div className="h-2 w-4/5 rounded bg-dark-line" />
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-dark-line bg-dark-card p-2.5">
              <p className="text-[9px] text-muted-dark uppercase">Net Ledger</p>
              <p className="font-display mt-1 text-xs font-semibold text-on-dark sm:text-sm">$482.4k</p>
            </div>
            <div className="rounded-lg border border-dark-line bg-dark-card p-2.5">
              <p className="text-[9px] text-muted-dark uppercase">Vouchers</p>
              <p className="font-display mt-1 text-xs font-semibold text-on-dark sm:text-sm">1,284</p>
            </div>
            <div className="rounded-lg border border-dark-line bg-dark-card p-2.5">
              <p className="text-[9px] text-muted-dark uppercase">Entities</p>
              <p className="font-display mt-1 text-xs font-semibold text-accent sm:text-sm">12 Active</p>
            </div>
          </div>

          {/* Ledger bar graph */}
          <div className="rounded-lg border border-dark-line bg-dark-card/80 p-3">
            <div className="flex items-end justify-between gap-1.5 pt-2">
              {[32, 46, 38, 58, 52, 72, 66, 84, 78, 92].map((h, idx) => (
                <span
                  key={idx}
                  className={`w-full rounded-t-xs ${idx >= 7 ? "bg-accent" : "bg-dark-line"}`}
                  style={{ height: `${Math.round(h * 0.55)}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HaalChaalMockup() {
  return (
    <div className="relative flex items-center justify-center overflow-hidden rounded-xl border border-dark-line bg-charcoal px-5 py-5">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-2xl"
        aria-hidden="true"
      />
      {/* Sleek phone frame */}
      <div className="relative w-[220px] rounded-[1.6rem] border border-dark-line bg-dark-card p-3.5 shadow-2xl">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-dark-line" />
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold tracking-wider text-on-dark uppercase">
            HaalChaal AI
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-soft-dark px-2 py-0.5 text-[9px] font-semibold text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Calling
          </span>
        </div>

        {/* Voice waveform */}
        <div className="mt-3.5 flex h-12 items-center justify-center gap-1 rounded-xl border border-dark-line bg-charcoal px-3">
          {[14, 24, 34, 20, 38, 28, 18, 32, 22, 14].map((h, idx) => (
            <span
              key={idx}
              className={`w-1 rounded-full ${idx % 2 === 0 ? "bg-accent" : "bg-on-dark/30"}`}
              style={{ height: `${h}px` }}
            />
          ))}
        </div>

        {/* Family summary alert */}
        <div className="mt-3 rounded-lg border border-dark-line bg-charcoal p-2.5">
          <p className="text-[9px] font-semibold tracking-wider text-accent uppercase">
            Daily Check-In Summary
          </p>
          <p className="mt-1 text-[10px] leading-snug text-muted-dark">
            Morning call completed · Medication confirmed · Family notified
          </p>
        </div>
      </div>
    </div>
  );
}

const proprietaryProducts = [
  {
    name: "Finventory",
    status: "Live Product",
    valueProp:
      "Multi-company accounting and financial operations platform for vouchers, ledgers, cash flow, and automated reporting.",
    tags: ["Multi-Entity SaaS", "Role-Based Access", "Financial Reporting", "Node.js & SQL"],
    ctaLabel: "Explore Product",
    ctaHref: "/projects/finventory",
    mockup: <FinventoryMockup />,
  },
  {
    name: "HaalChaal",
    status: "In Beta",
    valueProp:
      "Autonomous AI voice companion that runs scheduled check-in calls for elderly parents and delivers instant family summaries.",
    tags: ["AI Voice Agent", "LLM Summaries", "Automated Alerts", "Cross-Time-Zone"],
    ctaLabel: "Request Demo",
    ctaHref: "/contact",
    mockup: <HaalChaalMockup />,
  },
] as const;

export default function Products() {
  return (
    <section
      id="products"
      className="dark-section relative overflow-hidden border-t border-dark-line py-20 sm:py-28"
    >
      <div className="hero-grid-dark pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_25%_0%,#000_10%,transparent_72%)]" />

      <div className="container-x relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="01 — Proprietary Software"
              title={
                <>
                  Our <span className="text-accent">Products.</span>
                </>
              }
              description="Alongside client engineering, Infragle designs, builds, and operates proprietary software products—giving our partners battle-tested product ownership."
            />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {proprietaryProducts.map((product, i) => (
            <Reveal key={product.name} delay={i * 80}>
              <article className="card-lift group flex h-full flex-col justify-between rounded-2xl border border-dark-line bg-dark-card p-6 transition-colors hover:border-accent/50 sm:p-7">
                <div>
                  {product.mockup}

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-on-dark sm:text-[1.75rem]">
                      {product.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-soft-dark px-3 py-1 text-[11px] font-semibold text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {product.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-dark sm:text-[15px]">
                    {product.valueProp}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-dark-line bg-charcoal px-2.5 py-1 text-[11px] font-medium text-muted-dark"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-dark-line pt-5">
                  <Link
                    href={product.ctaHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-on-dark transition-colors hover:text-accent"
                  >
                    {product.ctaLabel}
                    <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
