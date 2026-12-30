import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { orderProjects } from "@/lib/projects";
import type { Project } from "@/lib/db";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const ordered = orderProjects(projects);

  return (
    <div className="grid gap-x-8 gap-y-16 md:grid-cols-12">
      {ordered.map((p, i) => {
        const span = i % 2 === 0 ? "md:col-span-7" : "md:col-span-5 md:mt-20";
        return (
          <Reveal key={p.slug} delay={(i % 2) * 80} className={`${span} h-full`}>
            <ProjectCard project={p} />
          </Reveal>
        );
      })}
    </div>
  );
}
