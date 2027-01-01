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
        <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3.5 py-2.5">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-2 truncate font-mono text-[10px] text-muted">{label ?? project.title}</span>
        </div>
        <div className={`relative overflow-hidden bg-surface ${aspect}`}>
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
      className={`relative overflow-hidden rounded-xl border border-line bg-charcoal p-5 text-on-dark ${aspect} ${className}`}
    >
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative flex h-full flex-col justify-between rounded-lg border border-dark-line bg-dark-card p-4">
        <div className="flex items-center justify-between border-b border-dark-line pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-dark-line" />
            <span className="h-2 w-2 rounded-full bg-dark-line" />
            <span className="h-2 w-2 rounded-full bg-dark-line" />
          </div>
          <span className="rounded bg-soft-dark px-2 py-0.5 text-[10px] font-semibold tracking-wider text-accent uppercase">
            {label ?? "Product preview"}
          </span>
        </div>
        <div className="my-auto grid grid-cols-3 gap-2 py-3">
          <div className="col-span-2 space-y-2 rounded-md border border-dark-line bg-charcoal p-3">
            <div className="h-2 w-2/3 rounded-full bg-on-dark/75" />
            <div className="h-1.5 w-full rounded-full bg-dark-line" />
            <div className="h-1.5 w-4/5 rounded-full bg-dark-line" />
            <div className="mt-3 h-4 w-20 rounded bg-accent" />
          </div>
          <div className="space-y-2 rounded-md border border-dark-line bg-charcoal p-3">
            <div className="h-2 w-1/2 rounded-full bg-accent/80" />
            <div className="h-8 rounded bg-dark-card" />
            <div className="h-1.5 w-3/4 rounded-full bg-dark-line" />
          </div>
        </div>
      </div>
    </div>
  );
}
