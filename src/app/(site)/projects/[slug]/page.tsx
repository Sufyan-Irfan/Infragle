import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { getProjects } from "@/lib/db";
import { getProjectDetail, orderProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  const detail = getProjectDetail(project);
  return {
    title: `${project.title} — ${detail.category}`,
    description: detail.blurb,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const detail = getProjectDetail(project);
  const others = orderProjects(projects.filter((p) => p.slug !== project.slug)).slice(0, 3);

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="hero-grid pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,#000_0%,transparent_90%)]" />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              All Work
            </Link>
          </nav>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.16em] uppercase">
                  <span className="text-accent">{detail.category}</span>
                  <span className="h-px w-6 bg-line" />
                  <span className="text-muted">{detail.type}</span>
                </div>
              </Reveal>
              <Reveal delay={60}>
                <h1 className="font-display mt-4 text-[2.6rem] leading-[1.03] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.8rem]">
                  {project.title}
                </h1>
              </Reveal>
              <Reveal delay={110}>
                <p className="mt-4 max-w-2xl text-lg font-medium text-ink/75 sm:text-xl">
                  {detail.tagline}
                </p>
              </Reveal>
              <Reveal delay={150}>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                  {detail.blurb}
                </p>
              </Reveal>
            </div>

            <Reveal delay={140} className="lg:col-span-4">
              <div className="flex flex-col gap-3">
                {detail.liveUrl ? (
                  <a href={detail.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary w-full">
                    Open Live Product
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <Link href="/contact" className="btn btn-primary w-full">
                    Request a Walkthrough
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
                <Link href="/contact" className="btn btn-outline w-full">
                  Start a Similar Project
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Visual */}
      <section className="py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <ProjectVisual
              project={project}
              label={`${project.title} — ${detail.category}`}
              aspect="aspect-[16/9]"
            />
          </Reveal>
          {!project.image && (
            <p className="mt-3 text-xs text-muted">
              A product screenshot is not available for this concept yet. A walkthrough can be
              shared on request.
            </p>
          )}
        </div>
      </section>

      {/* Details */}
      <section className="pb-20 sm:pb-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <div className="min-w-0">
            <Reveal>
              <span className="eyebrow">Overview</span>
              <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-muted sm:text-[17px]">
                {detail.overview.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="font-display mt-14 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                What we built
              </h2>
              <div className="mt-6 border-t border-line">
                {detail.highlights.map((h, i) => (
                  <div
                    key={h.title}
                    className="grid gap-2 border-b border-line py-5 sm:grid-cols-[48px_1fr] sm:gap-6"
                  >
                    <span className="font-display text-xs font-semibold tracking-[0.14em] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                        {h.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <h2 className="font-display mt-14 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Key features
              </h2>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {detail.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            {detail.outcome && (
              <Reveal delay={150}>
                <div className="mt-14 border-l-2 border-accent bg-soft/60 p-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">
                    Outcome
                  </p>
                  <p className="font-display mt-2 text-xl leading-snug font-medium text-ink sm:text-2xl">
                    {detail.outcome}
                  </p>
                </div>
              </Reveal>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={100}>
              <div className="rounded-xl border border-line bg-white p-6">
                <h3 className="font-display text-base font-semibold text-ink">Project info</h3>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs tracking-wide text-muted uppercase">Category</dt>
                    <dd className="mt-0.5 font-medium text-ink">{detail.category}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wide text-muted uppercase">Project type</dt>
                    <dd className="mt-0.5 font-medium text-ink">{detail.type}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wide text-muted uppercase">Status</dt>
                    <dd className="mt-0.5 font-medium text-ink">
                      {project.metric ? `${project.metric} · ${project.metricLabel}` : detail.type}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wide text-muted uppercase">Our role</dt>
                    <dd className="mt-0.5 font-medium text-ink">{detail.role}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wide text-muted uppercase">Team location</dt>
                    <dd className="mt-0.5 font-medium text-ink">{site.location}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wide text-muted uppercase">Tech &amp; scope</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {detail.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-line bg-paper px-2 py-0.5 text-[11px] font-medium text-muted"
                        >
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-line pt-5">
                  {detail.liveUrl ? (
                    <a
                      href={detail.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="link-arrow group"
                    >
                      Visit live product
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <p className="text-xs leading-relaxed text-muted">
                      This project is not public right now. Message us for a walkthrough.
                    </p>
                  )}
                </div>

                <Link href="/contact" className="btn btn-primary mt-5 w-full">
                  Build Something Like This
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* More work */}
      {others.length > 0 && (
        <section className="border-t border-line bg-white py-20 sm:py-24">
          <div className="container-x">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">More Work</span>
                <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink">
                  More projects.
                </h2>
              </div>
              <Link href="/projects" className="link-arrow group">
                All Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {others.map((p, i) => (
                <Reveal key={p.slug} delay={i * 70} className="h-full">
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
