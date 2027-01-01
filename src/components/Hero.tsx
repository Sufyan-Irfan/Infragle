"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Database,
  Globe,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

type BuildOption = {
  id: string;
  label: string;
  speedPill: string;
  timelineText: string;
  contactService: string;
  icon: LucideIcon;
};

const buildOptions: BuildOption[] = [
  {
    id: "web-saas",
    label: "Web / SaaS Platform",
    speedPill: "4–8 wks",
    timelineText: "4–8 weeks",
    contactService: "SaaS / MVP Development",
    icon: Globe,
  },
  {
    id: "mobile",
    label: "Mobile App",
    speedPill: "6–10 wks",
    timelineText: "6–10 weeks",
    contactService: "Mobile App Development",
    icon: Smartphone,
  },
  {
    id: "ai-agents",
    label: "AI Agents & Automation",
    speedPill: "2–4 wks",
    timelineText: "2–4 weeks",
    contactService: "AI Automation",
    icon: Bot,
  },
  {
    id: "data-cloud",
    label: "Data & Cloud",
    speedPill: "3–6 wks",
    timelineText: "3–6 weeks",
    contactService: "Data & Cloud Engineering",
    icon: Database,
  },
];

const timelineOptions = [
  { label: "As soon as possible", value: "As soon as possible" },
  { label: "1 – 2 months", value: "1 – 2 months" },
  { label: "3 – 6 months", value: "3 – 6 months" },
  { label: "Flexible / not sure", value: "Flexible / not sure" },
] as const;

const heroTrustItems = [
  "100% IP Ownership",
  "Senior-Led Engineering",
  "AI-Native Delivery",
  "In-House Products",
] as const;

export default function Hero() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedBuild, setSelectedBuild] = useState<BuildOption>(buildOptions[2]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>("1 – 2 months");

  const handleContinueToContact = () => {
    const params = new URLSearchParams();
    params.set("service", selectedBuild.contactService);
    params.set("timeline", selectedTimeline);
    router.push(`/contact?${params.toString()}#contact`);
  };

  return (
    <section
      id="top"
      data-hero
      className="relative flex min-h-[min(100svh,780px)] flex-col justify-between overflow-hidden bg-[#0E0E0E] pt-24 text-on-dark sm:pt-28"
    >
      {/* Subtle burnt-orange ambient radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 58% at 78% 18%, rgba(200, 75, 23, 0.16) 0%, transparent 65%), radial-gradient(40% 45% at 12% 88%, rgba(200, 75, 23, 0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Faint architectural grid & sweeping SVG wave accent */}
      <div
        className="hero-grid-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_60%_30%,#000_15%,transparent_78%)]"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute right-0 bottom-16 left-0 w-full opacity-[0.16]"
        aria-hidden="true"
      >
        <path
          d="M-40 310 C 260 190, 520 390, 820 240 C 1060 120, 1260 220, 1480 120"
          stroke="#C84B17"
          strokeWidth="1.25"
        />
        <path
          d="M-40 355 C 310 235, 570 420, 870 275 C 1110 155, 1290 250, 1480 165"
          stroke="#FAFAFA"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      {/* Main 2-Column Hero Grid */}
      <div className="container-x relative my-auto grid items-center gap-10 py-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 lg:py-10">
        {/* Left Column: Editorial Corporate Copy */}
        <div className="min-w-0">
          <p className="hero-in inline-flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            SOFTWARE, AI &amp; PRODUCT ENGINEERING
          </p>

          <h1 className="font-display mt-5 text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.035em] text-on-dark sm:text-[3rem] lg:text-[3.35rem]">
            We build production software, AI agents &amp; SaaS.{" "}
            <span className="text-[#C84B17]">Launch faster, lead your market.</span>
          </h1>

          <p className="hero-fade mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            From revenue-ready MVPs to autonomous AI workflows and cloud infrastructure, our senior
            teams ship software built to scale.
          </p>

          <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/contact" className="btn btn-accent">
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/#products" className="btn btn-ghost-light">
              Explore Products
            </Link>
          </div>
        </div>

        {/* Right Column: Interactive Scope Builder Widget */}
        <div className="min-w-0">
          <div className="relative overflow-hidden rounded-2xl border border-[#262626] bg-[#141414]/95 shadow-[0_32px_80px_-40px_rgba(0,0,0,0.85)] backdrop-blur-md">
            {/* Subtle 1px burnt-orange top-edge gradient highlight */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C84B17]/60 to-transparent"
              aria-hidden="true"
            />
            {/* Thin animated progress bar */}
            <div className="h-[2px] w-full bg-[#222222]">
              <div
                className="h-full bg-[#C84B17] transition-all duration-300 ease-out"
                style={{ width: step === 1 ? "50%" : "100%" }}
              />
            </div>

            <div className="p-5 sm:p-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#C84B17] uppercase">
                    INTERACTIVE SCOPE BUILDER
                  </p>
                  <h2 className="font-display mt-1 text-xl font-semibold tracking-tight text-on-dark">
                    Estimate your build
                  </h2>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#262626] bg-[#0E0E0E] px-2.5 py-1 text-[11px] font-medium text-[#A1A1AA]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C84B17] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C84B17]" />
                  </span>
                  24h response
                </span>
              </div>

              {step === 1 ? (
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {buildOptions.map((opt) => {
                    const Icon = opt.icon;
                    const isSelected = selectedBuild.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedBuild(opt)}
                        className={`group relative flex cursor-pointer flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-150 ${
                          isSelected
                            ? "border-[#C84B17] bg-[#C84B17]/10"
                            : "border-[#262626] bg-[#0E0E0E]/85 hover:border-[#C84B17]/50 hover:bg-[#1A1A1A]"
                        }`}
                      >
                        {/* Top-right checkmark badge when selected */}
                        {isSelected && (
                          <span className="absolute top-3 right-3 grid h-5 w-5 place-items-center rounded-full bg-[#C84B17] text-white">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                        )}

                        <span
                          className={`grid h-8 w-8 place-items-center rounded-lg transition-colors ${
                            isSelected
                              ? "bg-[#C84B17] text-white"
                              : "bg-[#1A1A1A] text-[#C84B17] group-hover:bg-[#C84B17]/20"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>

                        <span className="font-display mt-3 pr-5 text-sm font-semibold text-on-dark">
                          {opt.label}
                        </span>

                        <span className="mt-1.5 inline-flex rounded border border-[#262626] bg-[#141414] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                          {opt.speedPill}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#C84B17]/50 bg-[#C84B17]/10 px-3.5 py-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-on-dark">
                      <Check className="h-3.5 w-3.5 text-[#C84B17]" />
                      <span>{selectedBuild.label}</span>
                      <span className="font-mono text-[10px] text-[#A1A1AA]">
                        ({selectedBuild.speedPill})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#A1A1AA] transition hover:text-on-dark"
                    >
                      <ArrowLeft className="h-3 w-3" />
                      Back
                    </button>
                  </div>

                  <p className="mt-4 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#A1A1AA] uppercase">
                    Target Delivery Window
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {timelineOptions.map((t) => {
                      const active = selectedTimeline === t.value;
                      return (
                        <button
                          key={t.value}
                          type="button"
                          onClick={() => setSelectedTimeline(t.value)}
                          className={`cursor-pointer rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition ${
                            active
                              ? "border-[#C84B17] bg-[#C84B17]/10 text-on-dark"
                              : "border-[#262626] bg-[#0E0E0E]/85 text-[#A1A1AA] hover:border-[#C84B17]/50 hover:text-on-dark"
                          }`}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Live Dynamic Footer Bar inside Card */}
            <div className="flex flex-col gap-3 border-t border-[#262626] bg-[#0E0E0E]/90 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#C84B17] uppercase">
                  Step {step} of 2
                </p>
                <p className="mt-0.5 truncate text-xs font-medium text-on-dark/90">
                  Est. Timeline:{" "}
                  <span className="font-semibold text-on-dark">{selectedBuild.timelineText}</span>{" "}
                  <span className="text-[#A1A1AA]">• Senior-Led Team</span>
                </p>
              </div>

              {step === 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#C84B17] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A83D11]"
                >
                  Next: Project Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleContinueToContact}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#C84B17] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A83D11]"
                >
                  Continue to Contact
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Enterprise Trust Strip */}
      <div className="relative border-t border-[#262626] bg-[#141414]/70">
        <div className="container-x py-4">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
            {heroTrustItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#A1A1AA] sm:text-sm"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span className="text-on-dark/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
