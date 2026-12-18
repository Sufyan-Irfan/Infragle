import { Quote, Star } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import type { Testimonial } from "@/lib/db";

const avatarGradients = [
  "from-indigo-500 to-violet-500",
  "from-cyan-500 to-sky-500",
  "from-fuchsia-500 to-pink-500",
];

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="reviews" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Client reviews"
            eyebrowStyle="bar"
            title={
              <>
                Trusted by founders and <span className="italic text-cyan-300">product teams</span>
              </>
            }
            description="We care about the result, not just the deliverable. Here is what clients say."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 90}>
              <figure className="card-glow flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.035] p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-indigo-400/50" />
                </div>
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-slate-200">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br ${
                      avatarGradients[i % avatarGradients.length]
                    } text-sm font-bold text-white`}
                  >
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
