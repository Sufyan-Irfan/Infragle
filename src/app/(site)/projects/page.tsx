import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import CtaBand from "@/components/CtaBand";
import { getProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Selected work by Infragle: Finventory accounting platform, SLOVENT booking marketplace, HaalChaal AI voice concept and the RMI Surfaces website.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="page-enter">
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/projects", label: "Our Work" },
        ]}
        eyebrow="Our Work"
        title={
          <>
            Selected work. <span className="text-accent">Real solutions.</span>
          </>
        }
        description="A curated look at the products and websites we have designed and developed. Each project is labelled as a product, a prototype or a client project."
      />

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <ProjectGrid projects={projects} />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
