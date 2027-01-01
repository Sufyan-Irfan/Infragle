"use client";

import { useState } from "react";

export type MobileScreen = {
  label: string;
  src: string;
  alt: string;
};

type Props = {
  screens: MobileScreen[];
  showSwitcherBelow?: boolean;
};

function PhoneFrame({
  screen,
  active,
  onClick,
  size = "primary",
}: {
  screen: MobileScreen;
  active: boolean;
  onClick?: () => void;
  size?: "primary" | "side";
}) {
  const isSide = size === "side";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${screen.label} screen`}
      className={`group/phone relative flex shrink-0 flex-col overflow-hidden rounded-[2rem] border bg-[#0E0E0E] p-[6px] text-left transition-all duration-300 ${
        isSide
          ? "hidden h-[78%] aspect-[9/19] cursor-pointer border-white/10 opacity-50 shadow-xl hover:opacity-80 sm:flex"
          : "z-10 h-[92%] aspect-[9/19] border-white/20 shadow-[0_28px_60px_-18px_rgba(0,0,0,0.85)]"
      } ${active && !isSide ? "ring-1 ring-[#C84B17]/40" : ""}`}
    >
      {/* Subtle dynamic-island pill */}
      <span
        className="pointer-events-none absolute top-[12px] left-1/2 z-20 h-[10px] w-[42px] -translate-x-1/2 rounded-full bg-[#0E0E0E]/90 ring-1 ring-white/10"
        aria-hidden="true"
      />

      {/* Screen viewport masking raw top/bottom Android bars */}
      <div className="relative h-full w-full overflow-hidden rounded-[1.55rem] bg-[#12261E]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screen.src}
          alt={screen.alt}
          loading="lazy"
          className="h-[112%] w-full -mt-[5.2%] object-cover object-top transition-transform duration-500 ease-out group-hover/phone:scale-[1.02]"
        />
      </div>
    </button>
  );
}

/**
 * Bespoke Mobile Studio Frame for HaalChaal portrait app screenshots.
 * Renders a calm Dark Botanical Green (#12261E) studio backdrop with a centered
 * elevated smartphone bezel flanked by interactive secondary screens on desktop,
 * and a single clean centered phone with switcher pills on mobile.
 */
export default function MobileAppShowcase({ screens, showSwitcherBelow = true }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!screens.length) return null;

  const active = screens[activeIdx] ?? screens[0];
  const prevIdx = (activeIdx - 1 + screens.length) % screens.length;
  const nextIdx = (activeIdx + 1) % screens.length;

  return (
    <div>
      <div
        className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#243A30] px-4 py-4 sm:px-6 sm:py-5"
        style={{
          background:
            "radial-gradient(75% 85% at 50% 15%, #1A3A2E 0%, #12261E 52%, #0D1914 100%)",
        }}
      >
        {/* Subtle warm ambient highlight */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C84B17]/15 blur-3xl"
          aria-hidden="true"
        />

        {/* 3-Phone Stage on Desktop | Single Centered Phone on Mobile */}
        <div className="relative flex h-full w-full items-center justify-center gap-4 md:gap-6">
          {screens.length > 2 && (
            <PhoneFrame
              screen={screens[prevIdx]}
              active={false}
              size="side"
              onClick={() => setActiveIdx(prevIdx)}
            />
          )}

          <PhoneFrame screen={active} active size="primary" />

          {screens.length > 1 && (
            <PhoneFrame
              screen={screens[nextIdx]}
              active={false}
              size="side"
              onClick={() => setActiveIdx(nextIdx)}
            />
          )}
        </div>
      </div>

      {/* Interactive Screen Switcher Pills */}
      {showSwitcherBelow && screens.length > 1 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {screens.map((screen, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={screen.label}
                type="button"
                onClick={() => setActiveIdx(idx)}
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
