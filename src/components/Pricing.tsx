import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { pricing, pricingNote } from "@/lib/site";

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-line py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Pricing"
              title="Clear starting prices, fixed before we start."
              description="Pick the closest match. After a free call you get one fixed price for your exact project."
            />
          </Reveal>
          <Reveal delay={100}>
            <Link href="/contact" className="btn btn-primary">
              Get a Free Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-line">
          {pricing.map((p, i) => (
            <Reveal key={p.name} delay={i * 50}>
              <div className="grid gap-2 border-b border-line py-6 sm:grid-cols-[56px_1.3fr_1fr_auto] sm:items-center sm:gap-6">
                <span className="font-display text-xs font-semibold tracking-[0.14em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                  {p.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{p.note}</p>
                <div className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-right">
                  {p.price}
                  {p.suffix && <span className="ml-1 text-sm font-medium text-muted">{p.suffix}</span>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <p className="mt-6 text-sm text-muted">{pricingNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
