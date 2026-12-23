import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Pricing — Clear starting prices | Infragle",
  description:
    "Landing pages from $300, business websites from $600, AI voice agents from $1,000, custom web apps from $1,500 and care plans from $99/month. Final fixed quote after a free 30-minute call.",
};

export default function PricingPage() {
  return (
    <main>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/pricing", label: "Pricing" },
        ]}
        eyebrow="Pricing"
        title={
          <>
            Simple pricing,{" "}
            <span className="font-light italic text-gradient">fixed before we start</span>
          </>
        }
        description="Pick the closest match for your project. After a free 30-minute call, you get one fixed price with no hidden charges."
      />

      <Pricing />
      <Faq />
      <CtaBand />
    </main>
  );
}
