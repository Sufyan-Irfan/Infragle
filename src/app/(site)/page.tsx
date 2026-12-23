import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Technologies from "@/components/Technologies";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import { getProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await getProjects();

  return (
    <main>
      <Hero />
      <Services />
      <Work projects={projects} />
      <Technologies />
      <Process />
      <Pricing />
      <Faq />
      <Contact />
    </main>
  );
}
