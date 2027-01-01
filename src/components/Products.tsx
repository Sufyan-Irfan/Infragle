"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import ProjectMockupFrame from "./ProjectMockupFrame";
import MobileAppShowcase from "./MobileAppShowcase";
import { productsData, type ProductRecord } from "@/data/products";

function ProductVisual({ product }: { product: ProductRecord }) {
  const [screenIdx, setScreenIdx] = useState(0);

  if (product.mobileScreens && product.mobileScreens.length > 0) {
    return <MobileAppShowcase screens={product.mobileScreens} />;
  }

  if (product.screens && product.screens.length > 0) {
    const activeScreen = product.screens[screenIdx] ?? product.screens[0];
    return (
      <div>
        <div className="overflow-hidden rounded-xl border border-[#E5E5E5]">
          <ProjectMockupFrame
            src={activeScreen.src}
            alt={activeScreen.alt}
            url={activeScreen.url}
            backdrop="light"
            cropClassName={activeScreen.cropClassName}
          />
        </div>
        {product.screens.length > 1 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {product.screens.map((screen, idx) => {
              const isSelected = idx === screenIdx;
              return (
                <button
                  key={screen.label}
                  type="button"
                  onClick={() => setScreenIdx(idx)}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    isSelected
                      ? "border-[#141414] bg-[#141414] text-on-dark"
                      : "border-[#E5E5E5] bg-[#FAFAFA] text-muted hover:border-accent/50 hover:text-ink"
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return null;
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

          {/* Compact Pill Tabs — auto-sized to exact product count */}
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
            <ProductVisual key={active.id} product={active} />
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
