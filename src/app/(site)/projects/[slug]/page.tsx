import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  Folder,
  Layers,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";
import GithubIcon from "@/components/GithubIcon";
import ProjectCard from "@/components/ProjectCard";
import Marquee from "@/components/Marquee";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { getProjects } from "@/lib/db";
import { getProjectDetail } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found — Infragle" };
  return {
    title: `${project.title} — Project | Infragle`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const detail = getProjectDetail(project);
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const liveHost = detail.liveUrl ? safeHost(detail.liveUrl) : null;

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden pt-[8.25rem] pb-10 sm:pt-40 sm:pb-12">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid absolute inset-0" />
          <div className="animate-float-slow absolute -top-40 left-1/3 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-600/25 blur-[130px]" />
          <div className="animate-float-slower absolute top-16 -right-24 h-[320px] w-[320px] rounded-full bg-cyan-500/15 blur-[110px]" />
          <div className="ribbon-stripes absolute top-40 -right-24 hidden h-24 w-[420px] rotate-[18deg] opacity-60 lg:block" />
        </div>

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All projects
            </Link>
          </nav>

          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <Reveal>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-indigo-200 uppercase">
                    {project.category}
                  </span>
                  {project.metric && (
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-wide text-slate-200 uppercase">
                      {project.metric} · {project.metricLabel}
                    </span>
                  )}
                </div>
              </Reveal>
              <Reveal delay={70}>
                <h1 className="font-display mt-4 text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
                  {project.title}
                </h1>
              </Reveal>
              <Reveal delay={120}>
                <p className="font-display mt-4 max-w-2xl text-lg leading-snug font-medium text-gradient sm:text-2xl">
                  {detail.tagline}
                </p>
              </Reveal>
              <Reveal delay={170}>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                  {project.summary}
                </p>
              </Reveal>
              <Reveal delay={220}>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/8 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Actions */}
            <Reveal delay={140}>
              <div className="glass rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap gap-3">
                  {detail.liveUrl && (
                    <a
                      href={detail.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(99,102,241,0.9)] transition hover:brightness-110"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live demo
                    </a>
                  )}
                  {detail.githubUrl && (
                    <a
                      href={detail.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
                    >
                      <GithubIcon className="h-4 w-4" />
                      View on GitHub
                    </a>
                  )}
                  {!detail.liveUrl && !detail.githubUrl && (
                    <Link
                      href="/contact"
                      className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(99,102,241,0.9)] transition hover:brightness-110"
                    >
                      <Sparkles className="h-4 w-4" />
                      Request a demo
                    </Link>
                  )}
                  {(detail.liveUrl || detail.githubUrl) && (
                    <Link
                      href="/contact"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
                    >
                      Start a similar project
                    </Link>
                  )}
                </div>
                <p className="mt-4 text-center text-xs leading-relaxed text-slate-400">
                  {detail.liveUrl
                    ? "The live link opens the real product in a new tab."
                    : "This project is not public. Message us to see a walkthrough."}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Screenshot */}
      <section className="relative pb-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="glass overflow-hidden rounded-3xl p-2 sm:p-3">
              <div className="flex items-center gap-2 px-3 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                <span className="ml-2 truncate rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                  {liveHost ?? project.title.toLowerCase().replace(/\s+/g, "-")}
                </span>
              </div>
              <div
                className={`relative aspect-[16/9] overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient}`}
              >
                {project.image ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      className="h-full w-full object-cover object-top"
                    />
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_50%)]" />
                    <div className="absolute inset-0 grid place-items-center">
                      <div className="rounded-2xl border border-white/20 bg-black/25 px-6 py-4 text-center backdrop-blur-md">
                        <div className="font-display text-2xl font-bold text-white">{project.title}</div>
                        <div className="mt-1 text-xs tracking-wide text-white/75 uppercase">
                          {project.metric} {project.metricLabel}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="-rotate-1 pb-6">
        <Marquee items={[project.category, ...project.tags, project.title]} dense reverse />
      </div>

      {/* Details */}
      <section className="relative pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
            <div className="min-w-0">
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Overview
                </h2>
                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                  {detail.overview.map((para) => (
                    <p key={para.slice(0, 40)}>{para}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={80}>
                <h2 className="font-display mt-12 text-2xl font-bold text-white sm:text-3xl">
                  What we <span className="font-light italic text-gradient">built</span>
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {detail.highlights.map((h) => (
                    <div
                      key={h.title}
                      className="rounded-2xl border border-white/8 bg-white/[0.035] p-5"
                    >
                      <h3 className="font-display text-base font-semibold text-white">{h.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{h.text}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={120}>
                <h2 className="font-display mt-12 text-2xl font-bold text-white sm:text-3xl">
                  Key features
                </h2>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {detail.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>

              {detail.outcome && (
                <Reveal delay={160}>
                  <div className="mt-12 rounded-2xl border border-indigo-400/20 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 p-6">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-cyan-300 uppercase">
                      Outcome
                    </p>
                    <p className="font-display mt-2 text-lg leading-snug font-medium text-white sm:text-xl">
                      {detail.outcome}
                    </p>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
              <Reveal delay={100}>
                <div className="glass rounded-2xl p-6">
                  <h3 className="font-display text-base font-semibold text-white">Project info</h3>
                  <dl className="mt-4 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Folder className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      <div>
                        <dt className="text-xs text-slate-400">Category</dt>
                        <dd className="mt-0.5 font-medium text-white">{project.category}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      <div>
                        <dt className="text-xs text-slate-400">Status</dt>
                        <dd className="mt-0.5 font-medium text-white">
                          {project.metric} · {project.metricLabel}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <User className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      <div>
                        <dt className="text-xs text-slate-400">Our role</dt>
                        <dd className="mt-0.5 font-medium text-white">{detail.role}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      <div>
                        <dt className="text-xs text-slate-400">Team location</dt>
                        <dd className="mt-0.5 font-medium text-white">{site.location}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      <div>
                        <dt className="text-xs text-slate-400">Tech &amp; scope</dt>
                        <dd className="mt-1.5 flex flex-wrap gap-1.5">
                          {detail.stack.map((s) => (
                            <span
                              key={s}
                              className="rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-slate-300"
                            >
                              {s}
                            </span>
                          ))}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={160}>
                <div className="glass rounded-2xl p-6">
                  <h3 className="font-display text-base font-semibold text-white">Project links</h3>
                  <div className="mt-4 space-y-2.5">
                    {detail.liveUrl ? (
                      <a
                        href={detail.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:text-white"
                      >
                        <span className="inline-flex items-center gap-2">
                          <ExternalLink className="h-4 w-4 text-cyan-300" />
                          Live site
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </a>
                    ) : (
                      <p className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-xs text-slate-400">
                        Live link: not public right now.
                      </p>
                    )}

                    {detail.githubUrl ? (
                      <a
                        href={detail.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:text-white"
                      >
                        <span className="inline-flex items-center gap-2">
                          <GithubIcon className="h-4 w-4 text-cyan-300" />
                          Source on GitHub
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </a>
                    ) : (
                      <p className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-xs text-slate-400">
                        GitHub: source code available on request. Message us and we share
                        it.
                      </p>
                    )}
                  </div>
                  <Link
                    href="/contact"
                    className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                  >
                    Build something like this
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* More projects */}
      {others.length > 0 && (
        <section className="relative border-t border-white/8 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                  <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400" />
                  More work
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                  More <span className="font-light italic text-gradient">projects</span>
                </h2>
              </div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
              >
                All projects
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {others.map((p, i) => (
                <Reveal key={p.slug} delay={i * 60} className="h-full">
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </main>
  );
}

function safeHost(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}
