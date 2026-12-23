import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section id="faq" className="relative py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Questions, <span className="font-light italic text-cyan-300">answered</span>
              </>
            }
            description="Still unsure about something? Send a message and we will reply within one business day."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.035]">
            {faqs.map((f) => (
              <details key={f.q} className="group px-5 py-5 sm:px-7">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[15px] font-semibold text-white sm:text-base [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-cyan-300 transition duration-300 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
