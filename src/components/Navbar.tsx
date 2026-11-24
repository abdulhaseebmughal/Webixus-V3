"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ServicesMenu from "@/components/ServicesMenu";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Logo letter shapes, positioned inside a 144x100 box (px values derived from the Figma frame).
const LOGO_PARTS = [
  { src: "logo-9be4e", l: 23.65, t: 25.37, w: 25.39, h: 40.2 },
  { src: "logo-063d7", l: 42.46, t: 25.37, w: 26.95, h: 40.2 },
  { src: "logo-ef6cd", l: 63.97, t: 25.37, w: 17.05, h: 40.2 },
  { src: "logo-de028", l: 73.38, t: 25.33, w: 29.89, h: 40.25 },
  { src: "logo-bd2c3", l: 98.34, t: 25.37, w: 26.9, h: 40.58 },
  { src: "logo-6eed4", l: 119.65, t: 25, w: 24.79, h: 40.95 },
  { src: "logo-3b522", l: 8.67, t: 25.35, w: 19.95, h: 49.65 },
  { src: "logo-23ded", l: 0.03, t: 25.33, w: 14.1, h: 25.61 },
  { src: "logo-90ae2", l: 4.06, t: 25.35, w: 17.32, h: 37.6 },
];
const FLAG_PARTS = ["88d45", "35466", "12722", "e0b6a", "acf02"];

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", menu: true },
  { label: "Portfolio", href: "/portfolio", menu: true },
  { label: "Offers", href: "/offers" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
];

export default function Navbar({ active = "Home" }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobileOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Hide the bar while scrolling down, bring it back when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 200);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus after navigating.
  useEffect(() => {
    setOpen(false);
    setMobileOpen(false);
    setLangOpen(false);
  }, [pathname]);

  const anyOpen = open || mobileOpen || langOpen;

  return (
    <header
      onMouseLeave={() => {
        setOpen(false);
        setLangOpen(false);
      }}
      className={`sticky top-0 z-30 flex h-[100px] w-full items-center justify-between border-b border-black/20 bg-cream px-6 transition-transform duration-300 ease-out lg:px-[100px] ${
        hidden && !anyOpen ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Logo */}
      <Link href="/" aria-label="Webixus home" className="relative block h-[100px] w-[144px] shrink-0">
        {LOGO_PARTS.map((p) => (
          <Image
            key={p.src}
            src={`/assets/nav/${p.src}.svg`}
            alt=""
            width={Math.round(p.w * 100) / 100}
            height={Math.round(p.h * 100) / 100}
            unoptimized
            priority
            className="absolute max-w-none"
            style={{ left: p.l, top: p.t, width: p.w, height: p.h }}
          />
        ))}
      </Link>

      {/* Primary links, centred on the page */}
      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:flex">
        {LINKS.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            onMouseEnter={() => setOpen(l.label === "Services")}
            onFocus={() => setOpen(l.label === "Services")}
            aria-expanded={l.label === "Services" ? open : undefined}
            className={`relative flex items-center gap-[6px] text-[16px] uppercase leading-[21px] tracking-[0.17px] transition-opacity duration-200 hover:opacity-60 ${
              l.label === active ? "font-semibold" : "font-normal"
            }`}
          >
            {l.label}
            {l.label === active && (
              <Image
                src="/assets/nav/active-dot.svg"
                alt=""
                width={3}
                height={3}
                unoptimized
                className="absolute -right-[2px] top-[1px]"
              />
            )}
            {l.menu && (
              <Image
                src="/assets/nav/chevron.svg"
                alt=""
                width={12}
                height={7}
                unoptimized
                className={`transition-transform ${l.label === "Services" && open ? "rotate-180" : ""}`}
              />
            )}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-5">
        <div className="relative hidden sm:block">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={langOpen}
          onClick={() => setLangOpen((v) => !v)}
          className="btn-hover relative block h-[46px] w-[143px] rounded-[80px] border border-black/20 text-[16px] font-semibold capitalize tracking-[0.16px] transition-colors duration-200 hover:border-black/40"
        >
          <span className="absolute left-[12.5px] top-[13.5px] h-5 w-5">
            {FLAG_PARTS.map((f) => (
              <Image
                key={f}
                src={`/assets/nav/flag-${f}.svg`}
                alt=""
                width={20}
                height={20}
                unoptimized
                className="absolute inset-0 size-full max-w-none"
              />
            ))}
          </span>
          English
          <Image
            src="/assets/nav/lang-arrow.svg"
            alt=""
            width={12}
            height={7}
            unoptimized
            className={`absolute left-[108px] top-5 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
          />
        </button>
        {langOpen && (
          <ul
            role="listbox"
            aria-label="Language"
            className="menu-in absolute right-0 top-[56px] w-[180px] overflow-hidden rounded-[16px] border border-black/10 bg-white py-2 text-[16px] shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
          >
            <li role="option" aria-selected="true">
              <button
                type="button"
                onClick={() => setLangOpen(false)}
                className="flex w-full items-center justify-between px-5 py-2 text-left font-semibold"
              >
                English
                <span aria-hidden>✓</span>
              </button>
            </li>
          </ul>
        )}
        </div>
        <Link
          href="/contact"
          className="btn-hover hidden h-[46px] w-[180px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] sm:flex"
        >
          Get In Touch
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="btn-hover relative flex size-[46px] items-center justify-center rounded-full border border-black/20 lg:hidden"
        >
          <span
            className={`absolute h-[2px] w-[18px] bg-black transition-transform duration-300 ${
              mobileOpen ? "rotate-45" : "-translate-y-[5px]"
            }`}
          />
          <span
            className={`absolute h-[2px] w-[18px] bg-black transition-transform duration-300 ${
              mobileOpen ? "-rotate-45" : "translate-y-[5px]"
            }`}
          />
        </button>
      </div>

      {open && <ServicesMenu onNavigate={() => setOpen(false)} />}

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="menu-in absolute left-0 right-0 top-[100px] z-40 max-h-[calc(100vh-100px)] overflow-y-auto border-b border-black/20 bg-cream px-6 pb-8 pt-4 lg:hidden"
        >
          <ul>
            {LINKS.map((l) => (
              <li key={l.label} className="border-b border-black/10">
                <Link
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-4 text-[18px] uppercase tracking-[0.17px] ${
                    l.label === active ? "font-semibold" : "font-normal"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="btn-hover mt-6 flex h-[46px] w-full items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px]"
          >
            Get In Touch
          </Link>
        </nav>
      )}
    </header>
  );
}
