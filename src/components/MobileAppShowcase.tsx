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
      className={`group/phone relative shrink-0 flex-col overflow-hidden bg-[#18181B] text-left ring-1 transition-all duration-300 ${
        isSide
          ? "hidden aspect-[9/19.5] w-[160px] cursor-pointer rounded-[24px] p-[5px] opacity-50 ring-white/10 shadow-xl hover:opacity-80 md:flex lg:w-[175px]"
          : "z-10 flex aspect-[9/19.5] w-[220px] rounded-[28px] p-[6px] ring-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.6)] sm:w-[240px] md:w-[210px] lg:w-[230px]"
      } ${active && !isSide ? "ring-[#C84B17]/40" : ""}`}
    >
      {/* Inner screen container */}
      <div
        className={`relative h-full w-full overflow-hidden bg-black ${
          isSide ? "rounded-[19px]" : "rounded-[22px]"
        }`}
      >
        {/* Subtle tiny dynamic island */}
        {!isSide && (
          <span
            className="pointer-events-none absolute top-2 left-1/2 z-20 h-3.5 w-14 -translate-x-1/2 rounded-full bg-black"
            aria-hidden="true"
          />
        )}

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screen.src}
          alt={screen.alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/phone:scale-[1.02]"
        />
      </div>
    </button>
  );
}

/**
 * Bespoke Mobile Studio Frame for HaalChaal portrait app screenshots.
 * Uses natural vertical breathing room on mobile (no squashed 16:10 box) and a
 * crisp 3-phone showcase stage on desktop.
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
        className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[#243A30] px-4 py-8 md:min-h-[460px] md:px-6 md:py-7"
        style={{
          background:
            "radial-gradient(75% 85% at 50% 15%, #1A3A2E 0%, #12261E 52%, #0D1914 100%)",
        }}
      >
        {/* Subtle warm ambient highlight */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C84B17]/15 blur-3xl"
          aria-hidden="true"
        />

        {/* Single Centered Phone on Mobile | 3-Phone Stage on Desktop */}
        <div className="relative flex w-full items-center justify-center gap-4 lg:gap-6">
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
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 md:justify-start">
          {screens.map((screen, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={screen.label}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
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
