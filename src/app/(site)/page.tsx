import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Technologies from "@/components/Technologies";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";
import { getProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

const heroTicker = [
  "Web development",
  "Web apps",
  "Mobile apps",
  "UI/UX design",
  "E-commerce",
  "AI voice agents",
];

const ideaTicker = [
  "Have an idea?",
  "Free 30-minute call",
  "Fixed quote",
  "Weekly demos",
  "Let's build it",
];

export default async function Home() {
  const projects = await getProjects();

  return (
    <main>
      <Hero />
      <Marquee items={heroTicker} dense />
      <Services />
      <Work projects={projects} />
      <Technologies />
      <Process />
      <Pricing />
      <Faq />
      <Marquee items={ideaTicker} reverse />
      <Contact />
    </main>
  );
}
