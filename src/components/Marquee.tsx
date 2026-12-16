import { techStack } from "@/lib/site";

export default function Marquee() {
  const items = [...techStack, ...techStack];
  return (
    <section aria-label="Technologies we use" className="relative border-y border-white/8 bg-white/[0.02] py-7">
      <p className="mb-5 text-center text-xs font-semibold tracking-[0.22em] text-slate-500 uppercase">
        Technologies we build with
      </p>
      <div className="pause-on-hover relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#05060b] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#05060b] to-transparent" />
        <div className="animate-marquee flex w-max items-center gap-3">
          {items.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm font-medium whitespace-nowrap text-slate-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
