import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Contact — Start a project | Infragle",
  description:
    "Tell us about your project. Infragle replies within one business day. Based in Karachi, Pakistan — working worldwide.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about{" "}
            <span className="font-light italic text-gradient">your project</span>
          </>
        }
        description="Share your idea, goals and timeline. We reply within one business day and offer a free 30-minute call to plan the next steps."
      />

      <Contact />
      <Faq />
    </main>
  );
}
