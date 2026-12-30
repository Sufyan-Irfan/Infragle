import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/db";
import { getProjectDetail } from "@/lib/projects";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ project: p }: { project: Project }) {
  const detail = getProjectDetail(p);

  return (
    <Link
      href={`/projects/${p.slug}`}
      className="group block h-full"
      aria-label={`View ${p.title} case study`}
    >
      <article className="flex h-full flex-col">
        <ProjectVisual project={p} label={detail.type} />

        <div className="flex flex-1 flex-col pt-5">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] uppercase">
            <span className="text-accent">{detail.category}</span>
            <span className="h-px w-5 bg-line" />
            <span className="text-muted">{detail.type}</span>
          </div>

          <div className="mt-2 flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{p.title}</h3>
            <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-ink transition group-hover:border-ink group-hover:bg-ink group-hover:text-white">
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{detail.blurb}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {detail.stack.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-md border border-line bg-white px-2 py-1 text-[11px] font-medium text-muted"
              >
                {t}
              </span>
            ))}
          </div>

          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition group-hover:text-accent">
            View Case Study
            <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </article>
    </Link>
  );
}
