"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ServicesMenu from "@/components/ServicesMenu";
import Link from "next/link";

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
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
];

export default function Navbar({ active = "Home" }: { active?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      onMouseLeave={() => setOpen(false)}
      className="relative z-30 flex h-[100px] w-full items-center justify-between border-b border-black/20 bg-cream px-6 lg:px-[100px]">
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
            className={`relative flex items-center gap-[6px] text-[16px] uppercase leading-[21px] tracking-[0.17px] ${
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
        <button
          type="button"
          className="relative hidden h-[46px] w-[143px] rounded-[80px] border border-black/20 text-[16px] font-semibold capitalize tracking-[0.16px] sm:block"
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
            className="absolute left-[108px] top-5"
          />
        </button>
        <Link
          href="/contact"
          className="flex h-[46px] w-[180px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px]"
        >
          Get In Touch
        </Link>
      </div>
      {open && <ServicesMenu onNavigate={() => setOpen(false)} />}
    </header>
  );
}
