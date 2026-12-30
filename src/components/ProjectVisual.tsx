import type { Project } from "@/lib/db";

type Props = {
  project: Project;
  label?: string;
  aspect?: string;
  className?: string;
};

/**
 * Shows a real project screenshot when one exists.
 * When no screenshot exists yet, it shows a clearly typographic placeholder
 * instead of a fabricated interface.
 */
export default function ProjectVisual({
  project,
  label,
  aspect = "aspect-[16/10]",
  className = "",
}: Props) {
  if (project.image) {
    return (
      <div className={`frame img-zoom overflow-hidden rounded-xl ${className}`}>
        <div className="flex items-center gap-1.5 border-b border-line bg-[#f7f8f7] px-3.5 py-2.5">
          <span className="h-2 w-2 rounded-full bg-[#d6dce1]" />
          <span className="h-2 w-2 rounded-full bg-[#d6dce1]" />
          <span className="h-2 w-2 rounded-full bg-[#d6dce1]" />
          <span className="ml-2 truncate font-mono text-[10px] text-muted">{label ?? project.title}</span>
        </div>
        <div className={`relative overflow-hidden bg-[#f1f4f6] ${aspect}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`${project.title} interface`}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-soft ${aspect} ${className}`}
    >
      <div className="dot-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">
          <span>{label ?? "Product concept"}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </div>
        <div>
          <div className="font-display text-[2rem] leading-none font-semibold tracking-tight text-ink sm:text-[2.6rem]">
            {project.title}
          </div>
          <div className="mt-3 h-px w-14 bg-accent" />
          <div className="mt-3 max-w-xs text-sm leading-relaxed text-ink/65">{project.summary}</div>
        </div>
      </div>
    </div>
  );
}
