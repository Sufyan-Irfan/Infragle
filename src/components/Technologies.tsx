"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Marquee from "./Marquee";
import { techCategories } from "@/lib/site";

const tileAccents = [
  "from-indigo-500/30 to-indigo-500/5 text-indigo-200",
  "from-cyan-500/30 to-cyan-500/5 text-cyan-200",
  "from-violet-500/30 to-violet-500/5 text-violet-200",
  "from-emerald-500/30 to-emerald-500/5 text-emerald-200",
  "from-amber-500/30 to-amber-500/5 text-amber-200",
  "from-fuchsia-500/30 to-fuchsia-500/5 text-fuchsia-200",
];

const allTech = techCategories.flatMap((cat) => cat.items);

function initials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length > 1) {
    return parts
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }
  return name.replace(/\.[a-z]+$/i, "").slice(0, 2).toUpperCase();
}

export default function Technologies() {
  const [active, setActive] = useState(0);
  const category = techCategories[active];

  return (
    <section id="technologies" className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute top-1/4 right-0 -z-10 h-[380px] w-[380px] rounded-full bg-cyan-600/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrowStyle="bar"
            eyebrow="Technology"
            title={
              <>
                The technology behind{" "}
                <span className="font-light italic text-gradient">smarter solutions</span>
              </>
            }
            description="We pick the right tool for your product, not just the trendy one. Every stack we use is proven in production, fast to ship and easy to maintain."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="card-spot mt-8 rounded-3xl p-4 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Technology categories"
                className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {techCategories.map((cat, i) => (
                  <button
                    key={cat.title}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    aria-controls="tech-panel"
                    onClick={() => setActive(i)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition sm:text-sm ${
                      active === i
                        ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-[0_8px_24px_-8px_rgba(99,102,241,0.9)]"
                        : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
              <span className="ribbon-tag self-start lg:self-auto">
                {category.items.length} tools in this stack
              </span>
            </div>

            <div
              id="tech-panel"
              role="tabpanel"
              aria-label={category.title}
              key={active}
              className="hero-in mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            >
              {category.items.map((item, i) => (
                <div
                  key={item}
                  className="group flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.035] px-3.5 py-3 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-[0_18px_36px_-22px_rgba(34,211,238,0.7)]"
                >
                  <span
                    className={`font-display grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-[11px] font-bold ring-1 ring-white/10 ${
                      tileAccents[(i + active) % tileAccents.length]
                    }`}
                  >
                    {initials(item)}
                  </span>
                  <span className="min-w-0 truncate text-sm font-medium text-slate-200 transition group-hover:text-white">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 -rotate-1">
        <Marquee items={allTech} dense reverse />
      </div>
    </section>
  );
}
