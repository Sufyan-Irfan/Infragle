import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

type Props = {
  title?: React.ReactNode;
  text?: string;
};

export default function CtaBand({
  title = (
    <>
      Have a project in mind?{" "}
      <span className="font-light italic text-gradient">Let&apos;s build it.</span>
    </>
  ),
  text = "Tell us what you want to build. You get a free 30-minute call, a clear plan and one fixed price before work starts.",
}: Props) {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl px-6 py-10 text-center sm:px-10 sm:py-14">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl" />

            <h2 className="font-display relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {text}
            </p>
            <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-14px_rgba(109,94,252,0.9)] transition hover:brightness-110"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-cyan-300" />
                Email us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
