"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { InfragleLogo } from "./InfragleLogo";
import { navLinks } from "@/lib/site";

type NavTheme = "transparent" | "dark-frosted" | "light-frosted";

export default function Navbar() {
  const pathname = usePathname();
  const [navTheme, setNavTheme] = useState<NavTheme>("transparent");
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      if (!isHome) {
        setNavTheme("light-frosted");
        return;
      }
      const y = window.scrollY;
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      const lightThreshold = hero ? hero.offsetHeight * 0.8 : window.innerHeight * 0.72;

      if (y > lightThreshold) {
        setNavTheme("light-frosted");
      } else if (y > 20) {
        setNavTheme("dark-frosted");
      } else {
        setNavTheme("transparent");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const effectiveTheme: NavTheme = open || !isHome ? "light-frosted" : navTheme;
  const isLight = effectiveTheme === "light-frosted";

  const headerSurface =
    effectiveTheme === "light-frosted"
      ? "border-b border-[#E5E5E5] bg-white/90 backdrop-blur-md"
      : effectiveTheme === "dark-frosted"
        ? "border-b border-[#262626] bg-[#0E0E0E]/85 backdrop-blur-md"
        : "border-b border-transparent bg-transparent";

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${headerSurface}`}>
      <nav className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="Infragle home" onClick={() => setOpen(false)} className="shrink-0">
          <InfragleLogo variant={isLight ? "light" : "dark"} />
        </Link>

        <ul className="nav-links items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`nav-item ${isLight ? "" : "nav-item-dark"}`}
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
              isLight
                ? "bg-charcoal text-on-dark hover:bg-accent"
                : "bg-accent text-white hover:bg-accent-hover"
            }`}
          >
            Book a Call
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`nav-burger h-10 w-10 place-items-center rounded-lg border transition-colors ${
              isLight
                ? "border-[#E5E5E5] bg-white text-ink"
                : "border-[#262626] bg-[#161616]/85 text-on-dark"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      <div
        className={`nav-menu overflow-hidden border-t border-[#E5E5E5] bg-white transition-[max-height,opacity] duration-300 ${
          open ? "max-h-[calc(100dvh-72px)] overflow-y-auto opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="container-x py-5">
          {navLinks.map((l) => (
            <li key={l.href} className="border-b border-[#E5E5E5] last:border-b-0">
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between py-3.5 text-lg font-medium ${
                  isActive(l.href) ? "text-ink" : "text-muted"
                }`}
              >
                {l.label}
                <ArrowUpRight className="h-4 w-4 text-accent" />
              </Link>
            </li>
          ))}
          <li className="pt-5">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-accent w-full"
            >
              Book a Call
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
