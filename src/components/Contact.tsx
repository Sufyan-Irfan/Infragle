"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { services, site } from "@/lib/site";

const budgets = ["Under $1k", "$1k – $5k", "$5k – $15k", "$15k+", "Not sure yet"];

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none transition focus:border-indigo-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-indigo-500/20";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(body.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  const contactCards = [
    {
      icon: Mail,
      label: "Email us",
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      icon: Phone,
      label: "Call us",
      value: site.phone,
      href: `tel:${site.phone.replace(/\s+/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with us now",
      href: `https://wa.me/${site.whatsapp}`,
    },
    {
      icon: MapPin,
      label: "Based in",
      value: site.location,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-16 sm:py-20">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/25 to-transparent" />
        <div className="animate-float-slow absolute bottom-0 left-1/4 h-[420px] w-[520px] rounded-full bg-indigo-600/20 blur-[130px]" />
        <div className="animate-float-slower absolute top-10 right-10 h-[340px] w-[340px] rounded-full bg-cyan-500/15 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Let's talk"
            title={
              <>
                Have an idea? <span className="font-light italic text-gradient">Let&apos;s build it.</span>
              </>
            }
            description="Tell us about your project. We will reply within one business day with next steps and a clear plan."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* Left: info */}
          <Reveal className="flex flex-col gap-4">
            {contactCards.map((c) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-500/10 text-indigo-300 ring-1 ring-white/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-400">{c.label}</span>
                    <span className="mt-0.5 block text-sm font-medium break-all text-white">{c.value}</span>
                  </span>
                </>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="card-spot flex min-w-0 items-center gap-4 rounded-2xl p-4"
                >
                  {inner}
                </a>
              ) : (
                <div key={c.label} className="card-spot flex min-w-0 items-center gap-4 rounded-2xl p-4">
                  {inner}
                </div>
              );
            })}

            <div className="glass mt-2 rounded-2xl p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Clock className="h-4 w-4 text-cyan-300" /> Quick response, no pressure
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Share as much or as little as you like. We will schedule a free
                30-minute call to understand your goals and give honest advice.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-slate-300">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> NDA on request
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-cyan-300" /> Free consultation
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={100}>
            <div className="glass relative min-w-0 overflow-hidden rounded-3xl p-5 pt-12 sm:p-8 sm:pt-12">
              <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />
              <div className="ribbon-stripes absolute inset-x-0 top-0 h-1.5" />
              <span className="ribbon-tag absolute top-4 left-5">Free 30-minute call</span>

              {status === "sent" ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/30">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-bold text-white">Message received!</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300">
                    Thank you for reaching out. Our team will review your message
                    and get back to you within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 rounded-full border border-white/12 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="relative space-y-5" noValidate={false}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Your name <span className="text-rose-400">*</span>
                      </label>
                      <input id="name" name="name" required minLength={2} maxLength={80} placeholder="Ali Ahmed" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Email <span className="text-rose-400">*</span>
                      </label>
                      <input id="email" name="email" type="email" required maxLength={120} placeholder="you@company.com" className={inputClass} />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Company <span className="text-slate-400">(optional)</span>
                      </label>
                      <input id="company" name="company" maxLength={100} placeholder="Company or brand" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="service" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Service needed
                      </label>
                      <select id="service" name="service" defaultValue="" className={`${inputClass} appearance-none`}>
                        <option value="" className="bg-[#0a0c16]">Select a service</option>
                        {services.map((s) => (
                          <option key={s.slug} value={s.title} className="bg-[#0a0c16]">
                            {s.title}
                          </option>
                        ))}
                        <option value="Something else" className="bg-[#0a0c16]">Something else</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="budget" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Estimated budget
                    </label>
                    <select id="budget" name="budget" defaultValue="" className={`${inputClass} appearance-none`}>
                      <option value="" className="bg-[#0a0c16]">Select a range</option>
                      {budgets.map((b) => (
                        <option key={b} value={b} className="bg-[#0a0c16]">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Project details <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={4000}
                      rows={5}
                      placeholder="Tell us what you want to build, your goals and timeline..."
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  {status === "error" && (
                    <p role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3.5 text-base font-semibold text-white shadow-[0_16px_40px_-14px_rgba(109,94,252,0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <LoaderCircle className="h-4.5 w-4.5 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        Send message
                        <Send className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[11px] text-slate-400">
                    Your details stay private. We never share them with third parties.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
