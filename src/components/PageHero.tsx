import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

export type Crumb = { href: string; label: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

export default function PageHero({ eyebrow, title, description, crumbs, children }: Props) {
  return (
    <section className="relative overflow-hidden pt-[8.5rem] pb-10 sm:pt-44 sm:pb-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-float-slow absolute -top-40 left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-600/25 blur-[130px]" />
        <div className="animate-float-slower absolute top-10 -left-24 h-[320px] w-[320px] rounded-full bg-cyan-500/15 blur-[110px]" />
        <div className="animate-float-slow absolute top-24 -right-20 h-[320px] w-[320px] rounded-full bg-fuchsia-500/15 blur-[120px]" />
        <div className="ribbon-stripes absolute top-36 -right-24 hidden h-24 w-[420px] rotate-[18deg] opacity-60 lg:block" />
        <div className="ribbon-stripes absolute bottom-4 -left-28 hidden h-20 w-[380px] rotate-[-14deg] opacity-50 lg:block" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-500" />}
                  <Link href={c.href} className="transition hover:text-white">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          <Reveal>
            <span className="ribbon-tag">
              <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
              {eyebrow}
            </span>
          </Reveal>
          <Reveal delay={70}>
            <h1 className="font-display mt-5 text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={130}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {description}
              </p>
            </Reveal>
          )}
          {children && <Reveal delay={190}>{children}</Reveal>}
        </div>
      </div>

      {/* Vertical side ribbon */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-5 hidden -translate-y-1/2 [writing-mode:vertical-rl] text-[10px] font-semibold tracking-[0.4em] text-white/25 uppercase xl:block"
      >
        Infragle — Product studio — Karachi
      </span>
    </section>
  );
}
