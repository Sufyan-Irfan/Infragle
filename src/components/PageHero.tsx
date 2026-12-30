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
    <section className="relative overflow-hidden border-b border-line pt-32 pb-14 sm:pt-40 sm:pb-20">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,#000_0%,transparent_90%)]" />

      <div className="container-x">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-line" />}
                  {i === crumbs.length - 1 ? (
                    <span className="text-ink">{c.label}</span>
                  ) : (
                    <Link href={c.href} className="transition hover:text-ink">
                      {c.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="font-display mt-5 text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-ink sm:text-[3.25rem] lg:text-[3.75rem]">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={120}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            </Reveal>
          )}
          {children && <Reveal delay={180}>{children}</Reveal>}
        </div>
      </div>
    </section>
  );
}
