"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Globe, Menu, Sparkles, X } from "lucide-react";
import Logo from "./Logo";
import { services } from "@/lib/site";
import { serviceIcons } from "@/lib/service-details";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", hasMenu: true },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

const ribbonItems = [
  "Free 30-minute discovery call",
  "Fixed price agreed before we start",
  "Weekly demos — you always see progress",
  "Reply within 1 business day",
];

function RibbonContent() {
  return (
    <>
      {ribbonItems.map((t) => (
        <span key={t} className="inline-flex items-center gap-2 pr-8">
          <Sparkles className="h-3 w-3 shrink-0" />
          {t}
        </span>
      ))}
    </>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-[#05060b]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Top ribbon ticker */}
      <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-white">
        <div className="marquee-mask flex overflow-hidden py-1.5 text-[11px] font-semibold tracking-wide whitespace-nowrap sm:text-xs">
          <div className="animate-marquee flex w-max shrink-0 items-center">
            <RibbonContent />
            <RibbonContent />
          </div>
        </div>
      </div>

      <nav className="mx-auto flex h-[66px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/" aria-label="Infragle home" onClick={() => setOpen(false)} className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <ul className="nav-links items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur">
          {links.map((l) =>
            l.hasMenu ? (
              <li key={l.href} className="group relative">
                <Link
                  href={l.href}
                  className={`flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium transition md:px-3.5 lg:text-sm ${
                    isActive(l.href)
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {l.label}
                  <ChevronDown className="h-3.5 w-3.5 transition duration-300 group-hover:rotate-180" />
                </Link>

                {/* Services dropdown */}
                <div className="invisible absolute top-full left-1/2 z-50 w-[540px] -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-2xl border border-white/10 bg-[#0a0c16]/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                    <div className="grid grid-cols-2 gap-1">
                      {services.map((s) => {
                        const Icon = serviceIcons[s.slug] ?? Globe;
                        return (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-white/[0.06]"
                          >
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-indigo-500/25 to-cyan-500/10 text-indigo-200 ring-1 ring-white/10">
                              <Icon className="h-4.5 w-4.5" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-white">{s.title}</span>
                              <span className="mt-0.5 block truncate text-xs text-slate-400">
                                {s.points[0]} · {s.points[1]}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                    <Link
                      href="/services"
                      className="mt-1 flex items-center justify-between rounded-xl border-t border-white/8 px-3 py-3 text-xs font-semibold text-cyan-300 transition hover:text-white"
                    >
                      Explore all services
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`block rounded-full px-3 py-2 text-[13px] font-medium transition md:px-3.5 lg:text-sm ${
                    isActive(l.href)
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            )
          )}
        </ul>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/contact"
            className="group hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(99,102,241,0.9)] transition hover:shadow-[0_8px_36px_-6px_rgba(34,211,238,0.8)] md:inline-flex lg:px-5"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="nav-burger h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`nav-menu overflow-hidden border-t border-white/10 bg-[#05060b]/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 ${
          open ? "max-h-[calc(100dvh-104px)] overflow-y-auto opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="space-y-1 px-5 py-4">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-base font-medium transition hover:bg-white/5 hover:text-white ${
                  isActive(l.href) ? "bg-white/5 text-white" : "text-slate-200"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-1">
            <div className="grid grid-cols-2 gap-1.5 px-1 pb-2">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2.5 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:text-white"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </li>
          <li className="pt-1">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-3 text-base font-semibold text-white"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
