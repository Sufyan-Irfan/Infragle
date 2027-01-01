"use client";

import { useState } from "react";
import ProjectMockupFrame from "./ProjectMockupFrame";
import ArchitectureMockupFrame from "./ArchitectureMockupFrame";
import MobileAppShowcase, { type MobileScreen } from "./MobileAppShowcase";

export type DetailScreen = {
  label: string;
  src: string;
  alt: string;
  url: string;
  backdrop?: "light" | "dark" | "dashboard";
  cropClassName?: string;
};

type Props = {
  screens?: DetailScreen[];
  mobileScreens?: MobileScreen[];
  architecture?: {
    src: string;
    alt: string;
    label: string;
  };
};

export default function ProjectDetailVisual({ screens, mobileScreens, architecture }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (mobileScreens && mobileScreens.length > 0) {
    return <MobileAppShowcase screens={mobileScreens} />;
  }

  if (architecture) {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#262626]">
        <ArchitectureMockupFrame
          src={architecture.src}
          alt={architecture.alt}
          label={architecture.label}
        />
      </div>
    );
  }

  if (screens && screens.length > 0) {
    const active = screens[activeIdx] ?? screens[0];

    return (
      <div>
        {screens.length > 1 && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {screens.map((s, i) => {
              const isSelected = i === activeIdx;
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-[#141414] bg-[#141414] text-on-dark"
                      : "border-[#E5E5E5] bg-white text-muted hover:border-accent/50 hover:text-ink"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="group overflow-hidden rounded-2xl border border-[#E5E5E5]">
          <ProjectMockupFrame
            src={active.src}
            alt={active.alt}
            url={active.url}
            backdrop={active.backdrop ?? "light"}
            cropClassName={active.cropClassName}
          />
        </div>
      </div>
    );
  }

  return null;
}
