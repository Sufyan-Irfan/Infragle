"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

const serviceOptions = [
  "Website Development",
  "Custom Web Application",
  "SaaS / MVP Development",
  "AI Automation",
  "Mobile App Development",
  "Data & Cloud Engineering",
  "Other",
];

const budgets = ["Under $1k", "$1k – $3k", "$3k – $10k", "$10k+", "Not sure yet"];
const timelines = ["As soon as possible", "1 – 2 months", "3 – 6 months", "Flexible / not sure"];

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition focus:border-accent focus:ring-2 focus:ring-soft";
const labelClass = "mb-1.5 block text-[13px] font-medium text-ink";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedTimeline, setSelectedTimeline] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const svc = params.get("service");
    const tl = params.get("timeline");
    if (svc && serviceOptions.includes(svc)) setSelectedService(svc);
    if (tl && timelines.includes(tl)) setSelectedTimeline(tl);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    if ((data.name || "").trim().length < 2) {
      setError("Please enter your full name.");
      setStatus("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((data.email || "").trim())) {
      setError("Please enter a valid business email.");
      setStatus("error");
      return;
    }
    if (!data.service) {
      setError("Please select the service you need.");
      setStatus("error");
      return;
    }
    if ((data.message || "").trim().length < 10) {
      setError("Please write a few more details about your project.");
      setStatus("error");
      return;
    }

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

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Left: info */}
        <Reveal className="flex flex-col">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-white text-accent">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs tracking-wide text-muted uppercase">Email</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-0.5 block text-base font-medium break-all text-ink transition hover:text-accent"
              >
                {site.email}
              </a>
            </div>
          </div>

          <div className="mt-7 flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-white text-accent">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs tracking-wide text-muted uppercase">Phone / WhatsApp</p>
              <a
                href={site.phoneHref}
                className="mt-0.5 block text-base font-medium text-ink transition hover:text-accent"
              >
                {site.phone}
              </a>
            </div>
          </div>

          <div className="mt-7 flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-white text-accent">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs tracking-wide text-muted uppercase">Based in</p>
              <p className="mt-0.5 text-base font-medium text-ink">{site.location}</p>
            </div>
          </div>

          <div className="mt-7 flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-white text-accent">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs tracking-wide text-muted uppercase">Response time</p>
              <p className="mt-0.5 text-base font-medium text-ink">Within one business day</p>
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-line bg-soft/60 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <ShieldCheck className="h-4 w-4 text-accent" />
              What happens next
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              We review your inquiry, reply with honest feedback and schedule a free
              30-minute call. You get a fixed price before any work starts. NDAs are
              available on request.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-ink">
              <span className="rounded-md border border-line bg-white px-2.5 py-1">Free 30-minute call</span>
              <span className="rounded-md border border-line bg-white px-2.5 py-1">Fixed quote</span>
              <span className="rounded-md border border-line bg-white px-2.5 py-1">NDA on request</span>
            </div>
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={80}>
          <div className="frame relative rounded-xl p-5 sm:p-8">
            {status === "sent" ? (
              <div className="flex min-h-[480px] flex-col items-center justify-center text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-soft text-accent">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h3 className="font-display mt-5 text-2xl font-semibold text-ink">
                  Inquiry received.
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  Thank you for reaching out. We will review your message and get back
                  to you within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="btn btn-outline mt-7"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Your full name"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Business Email <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={120}
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="company" className={labelClass}>
                      Company Name <span className="font-normal text-muted">(optional)</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      maxLength={100}
                      autoComplete="organization"
                      placeholder="Company or brand"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className={labelClass}>
                      Service Required <span className="text-accent">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className={`${fieldClass} appearance-none`}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="budget" className={labelClass}>
                      Estimated Budget
                    </label>
                    <select id="budget" name="budget" defaultValue="" className={`${fieldClass} appearance-none`}>
                      <option value="" disabled>
                        Select a range
                      </option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="timeline" className={labelClass}>
                      Project Timeline
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={selectedTimeline}
                      onChange={(e) => setSelectedTimeline(e.target.value)}
                      className={`${fieldClass} appearance-none`}
                    >
                      <option value="" disabled>
                        Select a timeline
                      </option>
                      {timelines.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    Project Description <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={4000}
                    rows={6}
                    placeholder="What are you building or improving? Share goals, key features and anything that matters."
                    className={`${fieldClass} resize-y`}
                  />
                </div>

                {status === "error" && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#e3b8b8] bg-[#fdf3f3] px-4 py-3 text-sm text-[#8a2f2f]"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
                <p className="text-xs text-muted">
                  Your details stay private. We never share them with third parties.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
