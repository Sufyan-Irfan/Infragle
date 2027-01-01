type ProjectMockupFrameProps = {
  src: string;
  alt: string;
  url: string;
  backdrop?: "light" | "dark" | "dashboard";
  cropClassName?: string;
};

/**
 * Reusable studio-grade browser/dashboard frame for raw project screenshots.
 * Renders a refined studio backdrop, minimal macOS browser chrome, smart object-top
 * cropping, and smooth hover zoom.
 */
export default function ProjectMockupFrame({
  src,
  alt,
  url,
  backdrop = "light",
  cropClassName = "object-cover object-top",
}: ProjectMockupFrameProps) {
  const isDarkBackdrop = backdrop === "dark" || backdrop === "dashboard";

  const backdropStyle =
    backdrop === "dashboard"
      ? {
          background:
            "radial-gradient(85% 90% at 50% 0%, #242424 0%, #141414 100%)",
        }
      : backdrop === "dark"
        ? {
            background:
              "radial-gradient(80% 80% at 50% 10%, #222222 0%, #141414 100%)",
          }
        : {
            background:
              "radial-gradient(90% 90% at 50% 0%, #F8F8F9 0%, #ECECEE 100%)",
          };

  return (
    <div
      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden p-4 md:p-6"
      style={backdropStyle}
    >
      {/* Minimal Browser / Dashboard Window Frame */}
      <div
        className={`flex h-full w-full flex-col overflow-hidden rounded-xl border transition-shadow duration-500 ${
          isDarkBackdrop
            ? "border-[#2E2E2E] bg-[#141414] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]"
            : "border-[#DEDEE2] bg-white shadow-[0_20px_48px_-22px_rgba(20,20,20,0.28)]"
        }`}
      >
        {/* Subtle macOS-style top bar */}
        <div
          className={`flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2 ${
            isDarkBackdrop
              ? "border-[#262626] bg-[#1A1A1A]"
              : "border-[#EBEBEF] bg-[#FAFAFB]"
          }`}
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span
              className={`h-2 w-2 rounded-full ${
                isDarkBackdrop ? "bg-[#383838]" : "bg-[#D4D4D8]"
              }`}
            />
            <span
              className={`h-2 w-2 rounded-full ${
                isDarkBackdrop ? "bg-[#383838]" : "bg-[#D4D4D8]"
              }`}
            />
            <span
              className={`h-2 w-2 rounded-full ${
                isDarkBackdrop ? "bg-[#383838]" : "bg-[#D4D4D8]"
              }`}
            />
          </div>

          <span
            className={`max-w-[65%] truncate rounded-md border px-2.5 py-0.5 font-mono text-[10px] ${
              isDarkBackdrop
                ? "border-[#2A2A2A] bg-[#121212] text-[#A1A1AA]"
                : "border-[#E5E5E5] bg-white text-[#71717A]"
            }`}
          >
            {url}
          </span>

          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C84B17]" aria-hidden="true" />
        </div>

        {/* Viewport container with smooth hover zoom */}
        <div className="relative flex-1 overflow-hidden bg-white">
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className={`h-full w-full ${cropClassName}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
