"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarCheck, FolderKanban, Globe2, Layers, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function CountUp({ to, duration = 1400 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf = 0;
    let started = false;

    const run = () => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(Math.round(to * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            run();
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref}>
      {String(val).padStart(2, "0")}
    </span>
  );
}

type Metric = {
  value?: number;
  text?: string;
  label: string;
  note: string;
  icon: LucideIcon;
};

const metrics: Metric[] = [
  {
    value: 4,
    label: "Projects built",
    note: "Finventory, SLOVENT, HaalChaal and RMI Surfaces — real products and client work.",
    icon: FolderKanban,
  },
  {
    value: 15,
    label: "Core technologies",
    note: "The tools we use day to day across frontend, backend, data and deployment.",
    icon: Layers,
  },
  {
    text: "Fixed",
    label: "Development approach",
    note: "A fixed price agreed before work starts, with weekly demo checkpoints.",
    icon: CalendarCheck,
  },
  {
    text: "UTC+5",
    label: "Global collaboration",
    note: "Based in Karachi, working with clients in the US, the UK and beyond.",
    icon: Globe2,
  },
];

export default function Impact() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-soft py-20 sm:py-28">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="drift-slow pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-white/60 blur-3xl" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            eyebrow="03 — Impact"
            title={
              <>
                Numbers we can <span className="text-accent">stand behind.</span>
              </>
            }
            description="No inflated claims. These are real facts about our work, our stack and how we operate."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.label} delay={i * 90}>
                <div className="card-lift group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-navy p-6 text-white">
                  <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
                  <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-accent/25 blur-2xl transition-transform duration-700 group-hover:scale-125" aria-hidden="true" />

                  <div className="relative flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-sky">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-xs font-semibold tracking-[0.16em] text-white/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <div className="font-display text-[3.1rem] leading-none font-semibold tracking-tight text-white">
                      {m.value !== undefined ? <CountUp to={m.value} /> : m.text}
                    </div>
                    <div className="mt-3 text-sm font-semibold text-sky">{m.label}</div>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/60">{m.note}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
