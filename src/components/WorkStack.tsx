"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectVisual from "./ProjectVisual";
import type { Project } from "@/lib/db";

export type WorkCard = {
  project: Project;
  category: string;
  type: string;
  blurb: string;
  stack: string[];
};

export default function WorkStack({ cards }: { cards: WorkCard[] }) {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = refs.current.filter(Boolean) as HTMLDivElement[];
    let raf = 0;

    const update = () => {
      raf = 0;
      els.forEach((el, i) => {
        const next = els[i + 1];
        if (!next) {
          el.style.setProperty("--stack-scale", "1");
          el.style.setProperty("--stack-dim", "0");
          return;
        }
        const rect = next.getBoundingClientRect();
        const start = window.innerHeight * 0.92;
        const end = 140;
        const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        el.style.setProperty("--stack-scale", (1 - p * 0.045).toFixed(3));
        el.style.setProperty("--stack-dim", (p * 0.32).toFixed(3));
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative mt-14 space-y-8 lg:mt-16 lg:space-y-12">
      {cards.map((c, i) => {
        const dark = i % 2 === 1;
        const flip = i % 2 === 1;
        return (
          <div
            key={c.project.slug}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="lg:sticky"
            style={{
              top: `${92 + i * 20}px`,
              zIndex: i + 1,
              transform: "scale(var(--stack-scale, 1))",
              transformOrigin: "top center",
              willChange: "transform",
            }}
          >
            <article
              className={`relative overflow-hidden rounded-[1.75rem] border shadow-[0_44px_100px_-56px_rgba(16,27,42,0.6)] ${
                dark ? "border-navy bg-navy text-white" : "border-line bg-white text-ink"
              }`}
            >
              {/* Dim layer when the next card overlaps */}
              <div
                className="pointer-events-none absolute inset-0 z-20 rounded-[1.75rem] bg-[#0b1420]"
                style={{ opacity: "var(--stack-dim, 0)" }}
                aria-hidden="true"
              />

              <div className="grid lg:grid-cols-12">
                <div
                  className={`p-5 sm:p-7 lg:col-span-7 ${
                    dark ? "bg-[#0c1622]" : "bg-soft/70"
                  } ${flip ? "lg:order-2" : ""}`}
                >
                  <Link href={`/projects/${c.project.slug}`} className="group block">
                    <ProjectVisual
                      project={c.project}
                      label={c.type}
                      aspect="aspect-[16/10]"
                      className="img-zoom"
                    />
                  </Link>
                </div>

                <div className="flex flex-col justify-between gap-8 p-7 sm:p-9 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] uppercase">
                      <span className={`font-display ${dark ? "text-sky" : "text-ink"}`}>
                        Project {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={`h-px w-6 ${dark ? "bg-white/20" : "bg-line"}`} />
                      <span className={dark ? "text-white/55" : "text-muted"}>{c.type}</span>
                    </div>

                    <h3 className="font-display mt-4 text-3xl leading-[1.05] font-semibold tracking-tight sm:text-[2.4rem]">
                      {c.project.title}
                    </h3>
                    <p className={`mt-2 text-sm font-semibold ${dark ? "text-sky" : "text-accent"}`}>
                      {c.category}
                    </p>
                    <p
                      className={`mt-4 text-[15px] leading-relaxed ${
                        dark ? "text-white/65" : "text-muted"
                      }`}
                    >
                      {c.blurb}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {c.stack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                            dark
                              ? "border-white/15 text-white/70"
                              : "border-line bg-paper text-muted"
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/projects/${c.project.slug}`}
                    className={`group inline-flex items-center gap-3 text-sm font-semibold ${
                      dark ? "text-white hover:text-sky" : "text-ink hover:text-accent"
                    } transition-colors`}
                  >
                    View Case Study
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full border transition group-hover:translate-x-1 ${
                        dark
                          ? "border-white/20 group-hover:border-sky"
                          : "border-line group-hover:border-accent"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}
