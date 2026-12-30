import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

type Props = {
  title?: React.ReactNode;
  text?: string;
};

export default function CtaBand({
  title = "Have something worth building?",
  text = "Tell us what you're working on. Let's explore how we can turn your idea into a practical digital solution.",
}: Props) {
  return (
    <section className="dark-section relative overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
      <div className="container-x relative py-20 sm:py-28">
        <Reveal className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="eyebrow eyebrow-dark">Start a conversation</span>
            <h2 className="font-display mt-6 max-w-2xl text-[2.3rem] leading-[1.06] font-semibold text-white sm:text-[3rem] lg:text-[3.4rem]">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              {text}
            </p>
          </div>
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <Link href="/contact" className="btn btn-light">
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
            >
              <Mail className="h-4 w-4" />
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
