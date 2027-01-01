import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import WorkStack, { type WorkCard } from "./WorkStack";
import { getProjectDetail, orderProjects } from "@/lib/projects";
import type { Project } from "@/lib/db";

export default function Work({ projects }: { projects: Project[] }) {
  const featured = orderProjects(projects).slice(0, 3);
  const cards: WorkCard[] = featured.map((p) => {
    const d = getProjectDetail(p);
    return {
      project: p,
      category: d.category,
      type: d.type,
      blurb: d.blurb,
      stack: d.stack,
    };
  });

  return (
    <section id="work" className="dark-section relative overflow-hidden border-t border-dark-line py-20 sm:py-28">
      <div className="hero-grid-dark pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_20%_0%,#000_10%,transparent_70%)]" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="01 — Selected Work"
              title={
                <>
                  Selected work. <span className="text-accent">Real solutions.</span>
                </>
              }
              description="A look at the digital products and experiences we have designed and developed. Every project is labelled by its real status."
            />
          </Reveal>
          <Reveal delay={100}>
            <Link href="/projects" className="btn btn-ghost-light">
              View All Work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <WorkStack cards={cards} />
      </div>
    </section>
  );
}
