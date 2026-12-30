"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";
  const solid = scrolled || open || !isHome;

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
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-line bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="Infragle home" onClick={() => setOpen(false)} className="shrink-0">
          <Logo tone={solid ? "light" : "dark"} />
        </Link>

        <ul className="nav-links items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`nav-item ${solid ? "" : "nav-item-dark"}`}
                data-active={isActive(l.href)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/contact"
            className={`group hidden items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition sm:inline-flex ${
              solid
                ? "bg-charcoal text-white hover:bg-accent"
                : "bg-white text-navy hover:bg-soft"
            }`}
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`nav-burger h-10 w-10 place-items-center rounded-lg border ${
              solid
                ? "border-line bg-white text-ink"
                : "border-white/20 bg-white/10 text-white"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`nav-menu overflow-hidden border-t border-line bg-paper transition-[max-height,opacity] duration-300 ${
          open ? "max-h-[calc(100dvh-72px)] overflow-y-auto opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="container-x py-5">
          {navLinks.map((l) => (
            <li key={l.href} className="border-b border-line last:border-b-0">
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between py-3.5 text-lg font-medium ${
                  isActive(l.href) ? "text-ink" : "text-muted"
                }`}
              >
                {l.label}
                <ArrowUpRight className="h-4 w-4 text-muted" />
              </Link>
            </li>
          ))}
          <li className="pt-5">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
