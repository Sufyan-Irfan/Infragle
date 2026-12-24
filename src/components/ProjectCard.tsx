import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/db";
import { getProjectDetail } from "@/lib/projects";
import GithubIcon from "./GithubIcon";

export default function ProjectCard({ project: p }: { project: Project }) {
  const detail = getProjectDetail(p);
  const isLive = Boolean(detail.liveUrl);

  return (
    <Link href={`/projects/${p.slug}`} className="group block h-full" aria-label={`View ${p.title} case study`}>
      <article className="card-spot card-shine flex h-full flex-col rounded-3xl p-2.5">
        {/* Cover in browser frame */}
        <div className={`relative overflow-hidden rounded-[1.15rem] bg-gradient-to-br ${p.gradient} ring-1 ring-white/10`}>
          {/* Browser bar */}
          <div className="flex items-center gap-1.5 px-3.5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/90" />
            <span className="h-2 w-2 rounded-full bg-amber-400/90" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
            <span className="ml-2 truncate font-mono text-[10px] text-white/70">/{p.slug}</span>
          </div>

          <div className="relative h-48 overflow-hidden">
            {p.image ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_50%)]" />

                {/* Placeholder app window */}
                <div className="absolute top-7 left-1/2 w-[82%] -translate-x-1/2 rounded-xl border border-white/25 bg-[#0b0d18]/90 p-3 shadow-2xl backdrop-blur transition duration-500 group-hover:-translate-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/40" />
                    <span className="h-2 w-2 rounded-full bg-white/30" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="ml-2 h-2 w-20 rounded-full bg-white/10" />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <div className="h-14 w-1/3 rounded-lg bg-white/10 p-2">
                      <div className="h-1.5 w-8 rounded bg-white/30" />
                      <div className="mt-2 h-1.5 w-10 rounded bg-white/15" />
                    </div>
                    <div className="flex flex-1 items-end gap-1 rounded-lg bg-white/[0.06] p-2">
                      {[35, 55, 40, 75, 60, 90, 70].map((h, idx) => (
                        <span
                          key={idx}
                          className="flex-1 rounded-sm bg-gradient-to-t from-white/20 to-white/70"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <div className="h-1.5 flex-1 rounded bg-white/10" />
                    <div className="h-1.5 w-8 rounded bg-white/20" />
                  </div>
                </div>
              </>
            )}

            {/* Status ribbon */}
            <span
              className={`absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase backdrop-blur-md ring-1 ${
                isLive
                  ? "bg-emerald-500/20 text-emerald-100 ring-emerald-300/40"
                  : "bg-black/40 text-white ring-white/20"
              }`}
            >
              {isLive ? (
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-300" />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              )}
              {isLive ? "Live" : "Case study"}
            </span>

            {/* Metric pill */}
            {p.metric && (
              <div className="absolute bottom-3 left-3 rounded-xl border border-white/20 bg-black/40 px-3 py-2 backdrop-blur-md">
                <div className="font-display text-lg leading-none font-bold text-white">{p.metric}</div>
                <div className="mt-1 text-[10px] tracking-wide text-white/75 uppercase">{p.metricLabel}</div>
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.14em] text-cyan-300 uppercase">
                {p.category}
                {p.year ? ` · ${p.year}` : ""}
              </span>
              <h3 className="font-display mt-1 text-lg font-semibold text-white">{p.title}</h3>
              {p.client && p.client !== p.title && (
                <p className="mt-0.5 text-xs text-slate-400">For {p.client}</p>
              )}
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-500 group-hover:to-cyan-500 group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{p.summary}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/8 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/8 pt-4">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-cyan-300 transition group-hover:text-white">
              View case study
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="inline-flex items-center gap-2 text-[11px] text-slate-400">
              {detail.liveUrl && <ExternalLink className="h-3.5 w-3.5 text-emerald-300" />}
              {detail.githubUrl && <GithubIcon className="h-3.5 w-3.5 text-slate-300" />}
              {isLive ? "Live demo" : "Demo on request"}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
