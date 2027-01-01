"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowRight, Check, Maximize2, X } from "lucide-react";
import Reveal from "./Reveal";
import ProjectMockupFrame from "./ProjectMockupFrame";
import ArchitectureMockupFrame from "./ArchitectureMockupFrame";
import { projectsData, type FilterTab, type ProjectRecord } from "@/data/projects";

const filterTabs: FilterTab[] = ["All", "Websites", "Web & Mobile Apps", "AI & Data"];

function CustomProjectVisual({ type }: { type?: ProjectRecord["customVisual"] }) {
  if (type === "slovent") {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between bg-[#141414] p-5 text-on-dark transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-[#262626] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#333333]" />
            <span className="h-2 w-2 rounded-full bg-[#333333]" />
            <span className="h-2 w-2 rounded-full bg-[#333333]" />
          </div>
          <span className="font-mono text-[10px] text-muted-dark">slovent.app/venues</span>
          <span className="font-mono text-[10px] text-accent">LIVE</span>
        </div>
        <div className="my-auto grid grid-cols-2 gap-3 py-4">
          <div className="rounded-lg border border-[#262626] bg-[#1A1A1A] p-3">
            <span className="inline-block rounded bg-soft-dark px-2 py-0.5 font-mono text-[9px] text-accent">
              HOURLY SLOT
            </span>
            <div className="mt-3 h-2 w-3/4 rounded bg-on-dark/80" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded bg-[#333333]" />
            <div className="mt-4 flex items-center justify-between border-t border-[#262626] pt-2.5 font-mono text-[10px]">
              <span className="text-muted-dark">10:00–14:00</span>
              <span className="text-on-dark">Confirmed</span>
            </div>
          </div>
          <div className="rounded-lg border border-[#262626] bg-[#1A1A1A] p-3">
            <span className="inline-block rounded bg-[#262626] px-2 py-0.5 font-mono text-[9px] text-muted-dark">
              HOST CONSOLE
            </span>
            <div className="mt-3 h-2 w-2/3 rounded bg-on-dark/80" />
            <div className="mt-1.5 h-1.5 w-3/5 rounded bg-[#333333]" />
            <div className="mt-4 h-5 w-full rounded bg-accent/90" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#ECECEE] p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
      <div className="grid w-full max-w-[340px] grid-cols-[1fr_104px] items-end gap-3">
        <div className="rounded-lg border border-[#E5E5E5] bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-2">
            <span className="font-mono text-[9px] text-muted uppercase">Dispatch Portal</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2 w-3/4 rounded bg-charcoal/85" />
            <div className="h-1.5 w-1/2 rounded bg-[#E5E5E5]" />
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="h-8 rounded border border-[#E5E5E5] bg-[#FAFAFA]" />
              <div className="h-8 rounded border border-[#E5E5E5] bg-[#FAFAFA]" />
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-[#262626] bg-[#141414] p-2.5 text-on-dark">
          <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-[#333333]" />
          <div className="h-10 rounded bg-[#1A1A1A]" />
          <div className="mt-2 h-4 rounded bg-accent" />
        </div>
      </div>
    </div>
  );
}

function CaseStudyModal({
  study,
  onClose,
}: {
  study: ProjectRecord | null;
  onClose: () => void;
}) {
  const [expandedArch, setExpandedArch] = useState(false);

  useEffect(() => {
    setExpandedArch(false);
    if (!study) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpandedArch((isExpanded) => {
          if (isExpanded) return false;
          onClose();
          return false;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [study, onClose]);

  if (!study || typeof document === "undefined") return null;

  return createPortal(
    <>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/75 p-4 backdrop-blur-xs sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onClick={onClose}
      >
        <div
          className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-white p-6 text-ink shadow-2xl sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E5] pb-5">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
                {study.category} · {study.industry}
              </p>
              <h3
                id="case-study-title"
                className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                {study.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-muted">{study.outcome}</p>
            </div>
            <button
              type="button"
              aria-label="Close case study"
              onClick={onClose}
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] text-ink transition hover:border-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Expandable Architecture Diagram preview inside modal */}
          {study.architecture && (
            <div className="mt-6">
              <div className="overflow-hidden rounded-xl border border-[#262626]">
                <ArchitectureMockupFrame
                  src={study.architecture.src}
                  alt={study.architecture.alt}
                  label={study.architecture.label}
                  expandable
                  onExpand={() => setExpandedArch(true)}
                />
              </div>
              <div className="mt-2.5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setExpandedArch(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold text-accent transition hover:text-accent-hover"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Click to Expand Architecture
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 space-y-6">
            <div>
              <h4 className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                01 / The Challenge
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
                {study.challenge}
              </p>
            </div>

            <div className="border-t border-[#E5E5E5] pt-5">
              <h4 className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                02 / Our Approach
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
                {study.approach}
              </p>
            </div>

            <div className="border-t border-[#E5E5E5] pt-5">
              <h4 className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                03 / Key Deliverables
              </h4>
              <ul className="mt-3 space-y-2.5">
                {study.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E5E5E5] pt-5">
              <h4 className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                04 / Tech Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E5E5E5] bg-[#F4F4F5] px-3 py-1 text-xs font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E5] pt-5">
            <Link href="/contact" onClick={onClose} className="btn btn-primary">
              Start a Similar Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            {study.pageHref && (
              <Link
                href={study.pageHref}
                onClick={onClose}
                className="text-sm font-semibold text-muted transition hover:text-accent"
              >
                Open Full Case Study Page →
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Architecture Lightbox */}
      {expandedArch && study.architecture && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0E0E0E]/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${study.title} full architecture diagram`}
          onClick={() => setExpandedArch(false)}
        >
          <div
            className="flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#141414] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#262626] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-accent uppercase">
                  {study.architecture.label}
                </p>
                <p className="font-display truncate text-sm font-semibold text-on-dark sm:text-base">
                  {study.title} — {study.industry}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close expanded architecture"
                onClick={() => setExpandedArch(false)}
                className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-[#262626] bg-[#1A1A1A] text-on-dark transition hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-white p-3 sm:p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={study.architecture.src}
                alt={study.architecture.alt}
                className="mx-auto max-h-[80dvh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>,
    document.body
  );
}

function CaseStudyCard({
  project,
  onSelect,
}: {
  project: ProjectRecord;
  onSelect: (study: ProjectRecord) => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white transition-colors duration-300 hover:border-accent/40">
      <div className="overflow-hidden border-b border-[#E5E5E5]">
        {project.architecture ? (
          <ArchitectureMockupFrame
            src={project.architecture.src}
            alt={project.architecture.alt}
            label={project.architecture.label}
          />
        ) : project.image ? (
          <ProjectMockupFrame
            src={project.image.src}
            alt={project.image.alt}
            url={project.image.url}
            backdrop={project.image.backdrop ?? "light"}
            cropClassName={project.image.cropClassName}
          />
        ) : (
          <CustomProjectVisual type={project.customVisual} />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
            <span className="text-accent">{project.category}</span>
            <span className="text-[#D4D4D8]">/</span>
            <span className="text-muted">{project.industry}</span>
          </div>
          <h3 className="font-display mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed font-medium text-ink/85 sm:text-[15px]">
            {project.outcome}
          </p>
        </div>

        <div className="mt-5 border-t border-[#E5E5E5] pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
          >
            View Case Study
            <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}

/**
 * Homepage section: 2 top client websites + 2 Data Engineering case studies in a balanced 2x2 grid.
 */
export default function SelectedProjects() {
  const [selectedStudy, setSelectedStudy] = useState<ProjectRecord | null>(null);
  const featured = projectsData.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="projects" className="border-t border-[#E5E5E5] bg-[#F4F4F5] py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              02 / SELECTED WORK
            </p>
            <h2 className="font-display mt-3.5 text-[2rem] leading-[1.08] font-semibold tracking-tight text-ink sm:text-[2.5rem] lg:text-[2.85rem]">
              Client Projects &amp; Case Studies
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {featured.map((project) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              onSelect={setSelectedStudy}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/projects" className="btn btn-primary">
            View All Projects &amp; Case Studies
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
    </section>
  );
}

/**
 * Full /projects library with category filter tabs and Case Study modal.
 */
export function ProjectsLibrary() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [selectedStudy, setSelectedStudy] = useState<ProjectRecord | null>(null);

  const visible =
    activeTab === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeTab);

  return (
    <>
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {filterTabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isActive
                  ? "border-[#141414] bg-[#141414] text-on-dark"
                  : "border-[#E5E5E5] bg-white text-muted hover:border-accent/50 hover:text-ink"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
        {visible.map((project) => (
          <CaseStudyCard
            key={project.id}
            project={project}
            onSelect={setSelectedStudy}
          />
        ))}
      </div>

      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
    </>
  );
}
