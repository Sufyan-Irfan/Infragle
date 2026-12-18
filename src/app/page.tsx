import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Technologies from "@/components/Technologies";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getProjects, getTestimonials } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, testimonials] = await Promise.all([
    getProjects(),
    getTestimonials(),
  ]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Work projects={projects} />
        <Technologies />
        <Process />
        <Testimonials testimonials={testimonials} />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
