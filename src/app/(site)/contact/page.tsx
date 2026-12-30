import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Contact — Start a Project",
  description:
    "Tell us about your project. Infragle reviews every inquiry and replies within one business day. Based in Karachi, Pakistan — working worldwide.",
};

export default function ContactPage() {
  return (
    <main className="page-enter">
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about <span className="text-accent">your next project.</span>
          </>
        }
        description="Share a little about your idea, challenge or project requirements. Our team will review your inquiry and get back to you."
      />

      <Contact />
      <Faq />
    </main>
  );
}
