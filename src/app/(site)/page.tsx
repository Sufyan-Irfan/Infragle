import Hero from "@/components/Hero";
import Products from "@/components/Products";
import SelectedProjects from "@/components/SelectedProjects";
import Services from "@/components/Services";
import WhyInfragle from "@/components/WhyInfragle";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <main>
      {/* Full-Bleed Dark Hero (#0E0E0E) */}
      <Hero />

      {/* 01 / OUR PRODUCTS (Clean Light #FAFAFA — Tabbed Showcase) */}
      <Products />

      {/* 02 / SELECTED WORK (Soft Grey #F4F4F5 — 2x2 Featured Grid + /projects CTA) */}
      <SelectedProjects />

      {/* 03 / CAPABILITIES (Clean Light #FAFAFA — Interactive Split-Showcase) */}
      <Services />

      {/* 04 / WHY INFRAGLE (Soft Grey #F4F4F5 — Merged Metrics + 3 Differentiators) */}
      <WhyInfragle />

      {/* 05 / HOW WE DELIVER (Crisp White #FFFFFF — Compact 5-Step Horizontal Timeline) */}
      <Process />

      {/* FAQ (Clean Light #FAFAFA) */}
      <Faq />

      {/* Final CTA (Soft Grey #F4F4F5) */}
      <CtaBand />
    </main>
  );
}
