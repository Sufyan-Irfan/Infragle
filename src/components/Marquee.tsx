import { Sparkles } from "lucide-react";

type Props = {
  items: string[];
  reverse?: boolean;
  dense?: boolean;
  className?: string;
};

export default function Marquee({ items, reverse = false, dense = false, className = "" }: Props) {
  return (
    <div
      className={`marquee-mask relative flex overflow-hidden border-y border-white/8 bg-white/[0.02] select-none ${
        dense ? "py-3" : "py-4"
      } ${className}`}
    >
      <div
        className={`flex w-max shrink-0 items-center ${
          reverse ? "animate-marquee-rev" : "animate-marquee"
        }`}
      >
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((item, i) => (
              <span key={`${copy}-${i}`} className="flex shrink-0 items-center">
                <span
                  className={`font-display px-5 font-semibold tracking-tight whitespace-nowrap sm:px-7 ${
                    dense
                      ? "text-xs tracking-[0.16em] text-slate-300 uppercase sm:text-sm"
                      : "text-lg text-white/85 sm:text-2xl"
                  }`}
                >
                  {item}
                </span>
                <Sparkles
                  className={`shrink-0 text-cyan-300 ${dense ? "h-3 w-3" : "h-4 w-4 sm:h-5 sm:w-5"}`}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
