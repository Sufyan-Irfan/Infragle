import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ProjectGrid from "./ProjectGrid";
import type { Project } from "@/lib/db";

export default function Work({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrowStyle="bar"
              eyebrow="Selected work"
              title={
                <>
                  Products we are <span className="font-light italic text-gradient">proud of</span>
                </>
              }
              description="A few projects that show how we think, design and build. Open any project to see the full story."
            />
          </Reveal>

          <Reveal delay={100}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
            >
              All projects
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10">
          <ProjectGrid projects={projects} />
        </div>
      </div>
    </section>
  );
}
