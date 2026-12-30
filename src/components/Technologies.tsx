import { Sparkles, Webhook, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { techCategories } from "@/lib/site";

const genericIcons: Record<"rest" | "ai", LucideIcon> = {
  rest: Webhook,
  ai: Sparkles,
};

type TechItem = { name: string; logo?: string; icon?: "rest" | "ai" };

function TechTile({ item }: { item: TechItem }) {
  const GenericIcon = item.icon ? genericIcons[item.icon] : null;
  return (
    <li className="group flex w-[104px] flex-col items-center justify-center gap-2.5 rounded-xl border border-line bg-white px-3 py-4 text-center transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_36px_-24px_rgba(57,120,213,0.6)] sm:w-[116px]">
      <span className="grid h-9 w-9 place-items-center">
        {item.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.logo}
            alt={`${item.name} logo`}
            width={36}
            height={36}
            loading="lazy"
            className="h-9 w-9 object-contain transition duration-300 group-hover:scale-110"
          />
        ) : (
          GenericIcon && (
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-soft text-accent transition duration-300 group-hover:scale-110">
              <GenericIcon className="h-5 w-5" />
            </span>
          )
        )}
      </span>
      <span className="text-xs leading-tight font-medium text-muted transition-colors group-hover:text-ink">
        {item.name}
      </span>
    </li>
  );
}

export default function Technologies() {
  return (
    <section id="technology" className="border-t border-line bg-white py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="06 — Technology Stack"
              title={
                <>
                  The right tools for the <span className="text-accent">right solution.</span>
                </>
              }
              description="We choose proven tools that fit your product and stay easy to maintain."
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Every tool on this list is something we use in real projects, not a
              list of buzzwords.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-line">
          {techCategories.map((cat, i) => (
            <Reveal
              key={cat.title}
              delay={i * 60}
              className="grid gap-5 border-b border-line py-7 md:grid-cols-[220px_1fr] md:gap-8"
            >
              <div className="flex items-start gap-3 md:flex-col md:gap-1.5">
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
                  {cat.title}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-3">
                {cat.items.map((item) => (
                  <TechTile key={item.name} item={item as TechItem} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
