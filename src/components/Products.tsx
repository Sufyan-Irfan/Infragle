"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import ProjectMockupFrame from "./ProjectMockupFrame";
import { productsData, type ProductRecord } from "@/data/products";

function HaalChaalFrame() {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#141414] p-5 sm:p-8">
      <div className="w-full max-w-[300px] rounded-2xl border border-[#262626] bg-[#1A1A1A] p-4 transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:p-5">
        <div className="flex items-center justify-between border-b border-[#262626] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-mono text-[11px] font-semibold tracking-wider text-on-dark uppercase">
              HaalChaal Voice
            </span>
          </div>
          <span className="font-mono text-[10px] text-accent">ACTIVE CALL</span>
        </div>

        <div className="mt-4 flex h-14 items-center justify-center gap-1.5 rounded-lg border border-[#262626] bg-[#141414] px-4">
          {[14, 24, 38, 20, 42, 30, 18, 36, 26, 16, 28, 14].map((h, idx) => (
            <span
              key={idx}
              className={`w-1 rounded-full ${idx % 3 === 0 ? "bg-accent" : "bg-on-dark/25"}`}
              style={{ height: `${h}px` }}
            />
          ))}
        </div>

        <div className="mt-4 space-y-2 rounded-lg border border-[#262626] bg-[#141414] p-3">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="text-muted-dark">CHECK-IN SUMMARY</span>
            <span className="text-accent">DELIVERED</span>
          </div>
          <p className="text-xs leading-relaxed text-on-dark/80">
            Scheduled morning call completed. Medication confirmed and family digest sent.
          </p>
        </div>
      </div>
    </div>
  );
}

function AgentMeshFrame() {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#141414] p-5 text-on-dark sm:p-6">
      <div className="flex items-center justify-between border-b border-[#262626] pb-3">
        <span className="font-mono text-[10px] tracking-wider text-muted-dark">
          infragle-studio://agent-mesh
        </span>
        <span className="font-mono text-[10px] text-accent">EARLY ACCESS</span>
      </div>
      <div className="my-auto grid grid-cols-3 gap-3 py-4 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        <div className="rounded-lg border border-[#262626] bg-[#1A1A1A] p-3">
          <p className="font-mono text-[9px] text-muted-dark uppercase">Triggers</p>
          <p className="font-display mt-1.5 text-sm font-semibold text-on-dark">Webhooks &amp; SQL</p>
          <div className="mt-3 h-1.5 w-3/4 rounded bg-[#262626]" />
        </div>
        <div className="rounded-lg border border-accent/60 bg-soft-dark p-3">
          <p className="font-mono text-[9px] text-accent uppercase">Orchestrator</p>
          <p className="font-display mt-1.5 text-sm font-semibold text-on-dark">Multi-Agent</p>
          <div className="mt-3 h-1.5 w-full rounded bg-accent" />
        </div>
        <div className="rounded-lg border border-[#262626] bg-[#1A1A1A] p-3">
          <p className="font-mono text-[9px] text-muted-dark uppercase">Observability</p>
          <p className="font-display mt-1.5 text-sm font-semibold text-on-dark">Audit Logs</p>
          <div className="mt-3 h-1.5 w-2/3 rounded bg-[#262626]" />
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#262626] pt-3 font-mono text-[10px] text-muted-dark">
        <span>ZERO-TRUST EXECUTION</span>
        <span className="text-on-dark">Q2 RELEASE</span>
      </div>
    </div>
  );
}

function ProductVisual({ product }: { product: ProductRecord }) {
  if (product.image) {
    return (
      <div className="overflow-hidden rounded-xl border border-[#262626]">
        <ProjectMockupFrame
          src={product.image.src}
          alt={product.image.alt}
          url={product.image.url}
          backdrop="dashboard"
          cropClassName={product.image.cropClassName}
        />
      </div>
    );
  }
  if (product.customVisual === "haalchaal") return <HaalChaalFrame />;
  return <AgentMeshFrame />;
}

export default function Products() {
  const [activeId, setActiveId] = useState<string>(productsData[0].id);
  const active = productsData.find((p) => p.id === activeId) ?? productsData[0];

  return (
    <section id="products" className="bg-[#FAFAFA] py-20 text-ink sm:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                01 / OUR PRODUCTS
              </p>
              <h2 className="font-display mt-3.5 text-[2rem] leading-[1.08] font-semibold tracking-tight text-ink sm:text-[2.5rem] lg:text-[2.85rem]">
                Proprietary Software Built by Infragle
              </h2>
            </div>
          </Reveal>

          {/* Compact Pill Tabs */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Proprietary products"
          >
            {productsData.map((p) => {
              const isActive = p.id === active.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(p.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-150 sm:text-sm ${
                    isActive
                      ? "border-[#141414] bg-[#141414] text-on-dark"
                      : "border-[#E5E5E5] bg-white text-muted hover:border-accent/50 hover:text-ink"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] ${
                      isActive ? "text-[#C84B17]" : "text-muted/70"
                    }`}
                  >
                    {p.num}
                  </span>
                  <span>{p.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Single High-Impact Spotlight Card */}
        <article
          key={active.id}
          className="panel-snap group mt-10 grid items-center gap-8 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-7 lg:grid-cols-[1.22fr_1fr] lg:gap-10 lg:p-8"
        >
          <div>
            <ProductVisual product={active} />
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[2rem]">
                {active.name}
              </h3>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase ${
                  active.statusLive
                    ? "border-accent/25 bg-[#FFF3ED] text-accent"
                    : "border-[#E5E5E5] bg-[#F4F4F5] text-muted"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    active.statusLive ? "bg-accent" : "bg-muted"
                  }`}
                />
                {active.status}
              </span>
            </div>

            <p className="mt-4 text-base leading-relaxed text-muted">{active.valueProp}</p>

            <ul className="mt-6 space-y-2.5 border-t border-[#E5E5E5] pt-5">
              {active.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <Link href={active.ctaHref} className="btn btn-primary">
                {active.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
