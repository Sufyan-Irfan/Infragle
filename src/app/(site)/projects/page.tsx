import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import CtaBand from "@/components/CtaBand";
import { getProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects — Our Work | Infragle",
  description:
    "Real products built by Infragle: SLOVENT booking marketplace, HaalChaal AI voice check-ins, Finventory accounting system and the RMI Surfaces website.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/projects", label: "Projects" },
        ]}
        eyebrow="Our work"
        title={
          <>
            Projects we have{" "}
            <span className="font-light italic text-gradient">designed and built</span>
          </>
        }
        description="Real products, used by real people. Open any project to read the full story, see screenshots and find live links."
      />

      <section className="relative pb-14 sm:pb-20">
        <div className="pointer-events-none absolute top-0 left-0 -z-10 h-[420px] w-[420px] rounded-full bg-indigo-700/10 blur-[120px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ProjectGrid projects={projects} />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
