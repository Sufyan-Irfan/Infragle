import { Maximize2 } from "lucide-react";

type ArchitectureMockupFrameProps = {
  src: string;
  alt: string;
  label?: string;
  expandable?: boolean;
  onExpand?: () => void;
};

/**
 * Enterprise Architecture Frame for system & data pipeline diagrams.
 * Uses object-contain inside a clean hairline-bordered studio container so no
 * node, arrow, or label is ever cropped on desktop or mobile.
 */
export default function ArchitectureMockupFrame({
  src,
  alt,
  label = "SYSTEM ARCHITECTURE • PRODUCTION PIPELINE",
  expandable = false,
  onExpand,
}: ArchitectureMockupFrameProps) {
  return (
    <div
      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden p-3.5 md:p-5"
      style={{
        background: "radial-gradient(85% 90% at 50% 0%, #222222 0%, #141414 100%)",
      }}
    >
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#141414] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
        {/* Enterprise architecture top bar */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#262626] bg-[#1A1A1A] px-3 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C84B17]" aria-hidden="true" />
            <span className="truncate font-mono text-[9px] font-semibold tracking-[0.14em] text-[#A1A1AA] uppercase sm:text-[10px]">
              {label}
            </span>
          </div>

          {expandable && onExpand ? (
            <button
              type="button"
              onClick={onExpand}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-[#2E2E2E] bg-[#141414] px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-on-dark uppercase transition hover:border-[#C84B17] hover:text-[#C84B17]"
            >
              <Maximize2 className="h-2.5 w-2.5" />
              Expand
            </button>
          ) : (
            <span className="shrink-0 font-mono text-[9px] font-semibold tracking-wider text-[#C84B17] uppercase">
              BLUEPRINT
            </span>
          )}
        </div>

        {/* Crisp white diagram viewport with object-contain */}
        <div className="relative flex-1 overflow-hidden bg-white p-2 sm:p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </div>
  );
}
