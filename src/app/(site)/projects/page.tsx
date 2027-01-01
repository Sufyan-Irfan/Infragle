import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { ProjectsLibrary } from "@/components/SelectedProjects";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore Infragle's portfolio of custom web platforms, mobile apps, AI agents, and cloud data engineering case studies.",
};

export default function ProjectsPage() {
  return (
    <main className="page-enter">
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/projects", label: "Projects" },
        ]}
        eyebrow="Selected Work"
        title={
          <>
            Client Projects &amp; <span className="text-accent">Case Studies.</span>
          </>
        }
        description="Production platforms, websites, mobile applications, and AI & data systems engineered for measurable business impact."
      />

      <section className="bg-[#F4F4F5] py-16 sm:py-24">
        <div className="container-x">
          <ProjectsLibrary />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
