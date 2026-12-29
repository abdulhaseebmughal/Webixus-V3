"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
// Secondary for now: the older service areas with their sub items (src/data/services.ts)
// import { SERVICES, serviceHref, subHref } from "@/data/services";
import { SERVICE_PAGES, servicePageHref } from "@/data/service-pages";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/i18n/LangProvider";
import { openWalkthrough } from "@/lib/walkthrough";
import { openVoice, VOICE_READY, WEBI_LABEL } from "@/lib/voice";
import ServiceToy from "@/components/ServiceToy";
import type { CritterApi } from "@/components/ui/fuzzy-critter";

// The green W mark, positioned inside the 100px tall logo box (px values derived from the Figma frame).
// The rest of the name (EBIXUS) is set as text in Didot (font-didot), not drawn.
const LOGO_PARTS = [
  { src: "logo-3b522", l: 8.67, t: 25.35, w: 19.95, h: 49.65 },
  { src: "logo-23ded", l: 0.03, t: 25.33, w: 14.1, h: 25.61 },
  { src: "logo-90ae2", l: 4.06, t: 25.35, w: 17.32, h: 37.6 },
];

// The Blog is hidden for now (no articles planned yet); /blog redirects to /resources (next.config.ts).
const RESOURCE_LINKS = [
  { label: "All Resources", href: "/resources" },
  { label: "FAQs", href: "/resources#faq" },
];

// Under Work: the case studies and the client voices feed. The Work label itself still goes to /portfolio.
const WORK_LINKS = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "Client Voices", href: "/client-voices" },
];

// Which `active` values highlight which nav item.
const ACTIVE_FOR: Record<string, string[]> = {
  Home: ["Home"],
  Services: ["Services"],
  Work: ["Work", "Portfolio"],
  About: ["About"],
  Resources: ["Resources"],
};

type MenuId = "services" | "work" | "resources";

const LINK = "text-[16px] uppercase leading-[21px] tracking-[0.17px] transition-opacity duration-150 hover:opacity-60";
const SUB_LINK = "block py-[6px] text-[16px] leading-6 transition-opacity duration-150 hover:opacity-60";
const CTA_HREF = "/contact"; // no cal.com link exists in the project yet; keeps the current Get In Touch target.

function ChevronIcon() {
  return <Image src="/assets/nav/chevron.svg" alt="" width={12} height={7} unoptimized />;
}

/** A microphone drawn like the Walkthrough play mark next to it */
function MicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden>
      <rect x="6.4" y="1.6" width="5.2" height="9" rx="2.6" />
      <path d="M3.4 8.4a5.6 5.6 0 0 0 11.2 0M9 14v2.4" />
    </svg>
  );
}

/** A speech bubble: Chat with Webi, while the voice guide is off (src/lib/voice.ts) */
function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3.5 9.6c0-3.4 2.9-5.9 6.5-5.9s6.5 2.5 6.5 5.9-2.9 5.9-6.5 5.9c-.9 0-1.8-.15-2.6-.45L4 16.3l.95-3.1C4 12.2 3.5 11 3.5 9.6Z" />
    </svg>
  );
}

/**
 * One service in the Services menu: its fuzzy toy on the left (src/data/service-toys.ts) in place of an icon, then its
 * name and short line. The toy is only a picture inside the link; it hops when the service is hovered or focused.
 */
function ServiceMenuLink({ svc, onClick, mobile = false }: { svc: (typeof SERVICE_PAGES)[number]; onClick: () => void; mobile?: boolean }) {
  const api = useRef<CritterApi | null>(null);
  const hop = () => api.current?.hop(0.6);
  const size = mobile ? 52 : 76;
  return (
    <Link
      href={servicePageHref(svc)}
      onClick={onClick}
      onMouseEnter={hop}
      onFocus={hop}
      className={mobile ? "flex items-start gap-3 py-1" : "group flex items-start gap-4 transition-opacity duration-150 hover:opacity-60"}
    >
      <span className="relative block shrink-0" style={{ width: size, height: Math.round(size * 1.3), marginTop: mobile ? -20 : -30 }}>
        <ServiceToy slug={svc.slug} size={size} strands={mobile ? 2600 : 3400} decorative api={api} className="left-0 top-0" />
      </span>
      {mobile ? (
        <span className="min-w-0">
          <span className="block font-display text-[22px] leading-[1.2]">{svc.name}</span>
          <span className="block text-[14px] leading-5 opacity-60">{svc.card.subline}</span>
        </span>
      ) : (
        <span className="min-w-0">
          <span className="block font-display text-[26px] leading-[1.15]">{svc.name}</span>
          <span className="mt-2 block text-[15px] leading-[22px] opacity-70">{svc.card.subline}</span>
        </span>
      )}
    </Link>
  );
}

export default function Navbar({ active = "Home" }: { active?: string }) {
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuId | null>(null);
  const { lang: current, setLang } = useLang();
  const lang = current === "sv" ? "SV" : "EN";
  const headerRef = useRef<HTMLElement>(null);
  const triggers = useRef<Record<MenuId, HTMLButtonElement | null>>({ services: null, work: null, resources: null });
  const pathname = usePathname();

  const isActive = (key: string) => ACTIVE_FOR[key]?.includes(active);

  // Esc closes everything and returns focus to the trigger that opened the menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) triggers.current[menu]?.focus();
      setMenu(null);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  // Click or tap outside the header closes the menus.
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  // Close menus after navigating.
  useEffect(() => {
    setMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // The site always opens in English. SV is chosen here and kept while moving between pages.
  const chooseLang = (l: "EN" | "SV") => setLang(l === "SV" ? "sv" : "en");

  const closeAll = () => {
    setMenu(null);
    setMobileOpen(false);
  };
  // Hover opens on mouse only; touch and keyboard use the click handler.
  const hoverOpen = (id: MenuId) => (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setMenu(id);
  };

  const trigger = (id: MenuId, label: string, key: string, href?: string) =>
    href ? (
      // The label itself goes to the page; hovering or focusing it opens the menu of its sections.
      <Link
        href={href}
        ref={(el) => {
          triggers.current[id] = el as unknown as HTMLButtonElement | null;
        }}
        aria-haspopup="true"
        aria-controls={`menu-${id}`}
        onClick={closeAll}
        onFocus={() => setMenu(id)}
        className={`relative flex items-center gap-[6px] ${LINK} ${isActive(key) ? "font-semibold" : "font-normal"}`}
      >
        {label}
        <ChevronIcon />
      </Link>
    ) : (
    <button
      type="button"
      ref={(el) => {
        triggers.current[id] = el;
      }}
      aria-expanded={menu === id}
      aria-controls={`menu-${id}`}
      onClick={() => setMenu((m) => (m === id ? null : id))}
      className={`relative flex items-center gap-[6px] ${LINK} ${isActive(key) ? "font-semibold" : "font-normal"}`}
    >
      {label}
      <ChevronIcon />
    </button>
    );

  const plain = (href: string, label: string, key: string) => (
    <Link
      href={href}
      onFocus={() => setMenu(null)}
      className={`relative flex items-center ${LINK} ${isActive(key) ? "font-semibold" : "font-normal"}`}
    >
      {label}
      {isActive(key) && (
        <Image src="/assets/nav/active-dot.svg" alt="" width={3} height={3} unoptimized className="absolute -right-[5px] top-[1px]" />
      )}
    </Link>
  );

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setMenu(null)}
      className="sticky top-0 z-30 flex h-[100px] w-full items-center justify-between border-b border-black/20 bg-cream px-6 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-12 lg:px-[100px]"
    >
      {/* Logo */}
      <Link href="/" aria-label="Webixus home" className="relative block h-[100px] w-[188px] shrink-0">
        {LOGO_PARTS.map((p) => (
          <Image
            key={p.src}
            src={`/assets/nav/${p.src}.svg`}
            alt=""
            width={Math.round(p.w * 100) / 100}
            height={Math.round(p.h * 100) / 100}
            unoptimized
            loading="eager"
            className="absolute max-w-none"
            style={{ left: p.l, top: p.t, width: p.w, height: p.h }}
          />
        ))}
        <span aria-hidden className="absolute left-[31px] top-[25px] font-didot text-[44px] font-medium leading-[40px] tracking-[0.01em] text-black">EBIXUS</span>
      </Link>

      {/* Primary links */}
      <nav aria-label="Primary" className="hidden items-center justify-self-center gap-10 lg:flex">
        <div className="flex h-[100px] items-center" onPointerEnter={() => setMenu(null)}>
          {plain("/", "Home", "Home")}
        </div>
        <div className="flex h-[100px] items-center" onPointerEnter={hoverOpen("services")}>
          {trigger("services", "Services", "Services", "/services")}
        </div>
        <div className="relative flex h-[100px] items-center" onPointerEnter={hoverOpen("work")}>
          {trigger("work", "Work", "Work", "/portfolio")}
          {menu === "work" && (
            <ul
              id="menu-work"
              className="nav-fade absolute left-1/2 top-full min-w-[200px] -translate-x-1/2 border border-black/20 bg-cream px-6 py-4"
            >
              {WORK_LINKS.map((w) => (
                <li key={w.label}>
                  <Link href={w.href} onClick={closeAll} className={SUB_LINK}>
                    {w.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex h-[100px] items-center" onPointerEnter={() => setMenu(null)}>
          {plain("/about", "About", "About")}
        </div>
        <div className="relative flex h-[100px] items-center" onPointerEnter={hoverOpen("resources")}>
          {trigger("resources", "Resources", "Resources")}
          {menu === "resources" && (
            <ul
              id="menu-resources"
              className="nav-fade absolute left-1/2 top-full min-w-[200px] -translate-x-1/2 border border-black/20 bg-cream px-6 py-4"
            >
              {RESOURCE_LINKS.map((r) => (
                <li key={r.label}>
                  <Link href={r.href} onClick={closeAll} className={SUB_LINK}>
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>

      {/* Services panel: the five services side by side, each with its short line */}
      {menu === "services" && (
        <div
          id="menu-services"
          className="nav-fade absolute inset-x-0 top-full hidden border-b border-black/20 bg-cream px-[100px] py-10 lg:block"
        >
          <ul className="grid grid-cols-5 gap-10">
            {SERVICE_PAGES.map((svc) => (
              <li key={svc.slug}>
                <ServiceMenuLink svc={svc} onClick={closeAll} />
              </li>
            ))}
          </ul>
          {/* Secondary for now: the older service areas, four columns with their sub items
          <div className="grid grid-cols-4 gap-10">
            {SERVICES.map((svc) => (
              <div key={svc.slug}>
                <Link href={serviceHref(svc)} onClick={closeAll} className="block font-display text-[26px] leading-[1.15] transition-opacity duration-150 hover:opacity-60">
                  {svc.title}
                </Link>
                <ul className="mt-3">
                  {svc.subs.map((sub) => (
                    <li key={sub.label}>
                      <Link href={subHref(svc, sub)} onClick={closeAll} className={SUB_LINK}>
                        {sub.label}
                        {sub.note && <span className="block text-[12px] leading-4 opacity-60">{sub.note}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          */}
        </div>
      )}

      {/* Right side: two quiet text controls and one clear button, so the header keeps its calm */}
      <div className="flex items-center justify-self-end gap-3 sm:gap-6">
        {/* Talk to Webi: a live voice call with our AI voice guide (src/components/VoiceAgent.tsx). While the voice is off
            it says Chat with Webi and opens the text chat (src/components/WebiChat.tsx) */}
        <span className="voice-only">
          <button
            type="button"
            onClick={() => openVoice()}
            aria-label={WEBI_LABEL}
            title={WEBI_LABEL}
            className="hidden items-center justify-center gap-2 text-[16px] tracking-[0.16px] transition-opacity duration-150 hover:opacity-60 lg:flex"
          >
            {VOICE_READY ? <MicIcon /> : <ChatIcon />}
            <span className="hidden whitespace-nowrap xl:inline">{WEBI_LABEL}</span>
          </button>
        </span>
        {/* Auto Walkthrough: a short guided tour for visitors with little time */}
        <button
          type="button"
          onClick={openWalkthrough}
          aria-label="Auto Walkthrough"
          title="Auto Walkthrough"
          className="flex size-[46px] items-center justify-center gap-2 rounded-full border border-black/20 text-[16px] tracking-[0.16px] transition-opacity duration-150 hover:opacity-60 lg:size-auto lg:rounded-none lg:border-0"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
            <circle cx="9" cy="9" r="8.2" />
            <path d="M7.3 5.9v6.2L12.2 9 7.3 5.9Z" strokeLinejoin="round" />
          </svg>
          <span className="hidden whitespace-nowrap lg:inline">Walkthrough</span>
        </button>
        <span aria-hidden className="hidden h-5 w-px bg-black/20 sm:block" />
        <div role="group" aria-label="Language" className="hidden items-center gap-2 text-[16px] tracking-[0.16px] sm:flex">
          {(["EN", "SV"] as const).map((l, i) => (
            <span key={l} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="text-black/25">/</span>}
              <button
                type="button"
                aria-pressed={lang === l}
                onClick={() => chooseLang(l)}
                className={`transition-opacity duration-150 ${lang === l ? "font-semibold" : "opacity-40 hover:opacity-100"}`}
              >
                {l}
              </button>
            </span>
          ))}
        </div>
        <Link
          href={CTA_HREF}
          data-growth-check
          className="btn-hover hidden h-[46px] items-center justify-center whitespace-nowrap rounded-[80px] bg-lime px-6 text-[16px] font-semibold capitalize tracking-[0.16px] sm:flex"
        >
          Book a Free Growth Check
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="relative flex size-[46px] items-center justify-center rounded-full border border-black/20 lg:hidden"
        >
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="#000" strokeWidth="2" aria-hidden>
            {mobileOpen ? <path d="M2 2l14 10M16 2L2 12" /> : <path d="M0 2h18M0 7h18M0 12h18" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="nav-fade absolute left-0 right-0 top-full z-40 max-h-[calc(100vh-100px)] overflow-y-auto border-b border-black/20 bg-cream px-6 pb-8 pt-2 lg:hidden"
        >
          <ul>
            <li className="border-b border-black/10">
              <Link href="/" onClick={closeAll} className={`block py-4 text-[18px] uppercase tracking-[0.17px] ${isActive("Home") ? "font-semibold" : ""}`}>
                Home
              </Link>
            </li>
            <li className="border-b border-black/10">
              <div className="flex items-center justify-between">
                <Link href="/services" onClick={closeAll} className={`flex-1 py-4 text-left text-[18px] uppercase tracking-[0.17px] ${isActive("Services") ? "font-semibold" : ""}`}>
                  Services
                </Link>
                <button
                  type="button"
                  aria-expanded={mobileSection === "services"}
                  aria-controls="m-services"
                  aria-label="Show the service sections"
                  onClick={() => setMobileSection((m) => (m === "services" ? null : "services"))}
                  className="flex size-12 items-center justify-center"
                >
                  <ChevronIcon />
                </button>
              </div>
              {mobileSection === "services" && (
                <ul id="m-services" className="pb-4">
                  {SERVICE_PAGES.map((svc) => (
                    <li key={svc.slug} className="mb-3">
                      <ServiceMenuLink svc={svc} onClick={closeAll} mobile />
                    </li>
                  ))}
                </ul>
              )}
              {/* Secondary for now: the older service areas with their sub items
              {mobileSection === "services" && (
                <div id="m-services" className="pb-4">
                  {SERVICES.map((svc) => (
                    <div key={svc.slug} className="mb-4">
                      <Link href={serviceHref(svc)} onClick={closeAll} className="block py-1 font-display text-[22px]">
                        {svc.title}
                      </Link>
                      <ul>
                        {svc.subs.map((sub) => (
                          <li key={sub.label}>
                            <Link href={subHref(svc, sub)} onClick={closeAll} className={SUB_LINK}>
                              {sub.label}
                        {sub.note && <span className="block text-[12px] leading-4 opacity-60">{sub.note}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              */}
            </li>
            <li className="border-b border-black/10">
              <div className="flex items-center justify-between">
                <Link href="/portfolio" onClick={closeAll} className={`flex-1 py-4 text-left text-[18px] uppercase tracking-[0.17px] ${isActive("Work") ? "font-semibold" : ""}`}>
                  Work
                </Link>
                <button
                  type="button"
                  aria-expanded={mobileSection === "work"}
                  aria-controls="m-work"
                  aria-label="Show Case Studies and Client Voices"
                  onClick={() => setMobileSection((m) => (m === "work" ? null : "work"))}
                  className="flex size-12 items-center justify-center"
                >
                  <ChevronIcon />
                </button>
              </div>
              {mobileSection === "work" && (
                <ul id="m-work" className="pb-3">
                  {WORK_LINKS.map((w) => (
                    <li key={w.label}>
                      <Link href={w.href} onClick={closeAll} className={SUB_LINK}>
                        {w.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li className="border-b border-black/10">
              <Link href="/about" onClick={closeAll} className={`block py-4 text-[18px] uppercase tracking-[0.17px] ${isActive("About") ? "font-semibold" : ""}`}>
                About
              </Link>
            </li>
            <li className="border-b border-black/10">
              <button
                type="button"
                aria-expanded={mobileSection === "resources"}
                aria-controls="m-resources"
                onClick={() => setMobileSection((m) => (m === "resources" ? null : "resources"))}
                className={`flex w-full items-center justify-between py-4 text-left text-[18px] uppercase tracking-[0.17px] ${isActive("Resources") ? "font-semibold" : ""}`}
              >
                Resources
                <ChevronIcon />
              </button>
              {mobileSection === "resources" && (
                <ul id="m-resources" className="pb-4">
                  {RESOURCE_LINKS.map((r) => (
                    <li key={r.label}>
                      <Link href={r.href} onClick={closeAll} className={SUB_LINK}>
                        {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
          <div className="mt-6 flex items-center gap-3">
            <div role="group" aria-label="Language" className="flex h-[46px] items-center rounded-[80px] border border-black/20 p-[3px] text-[16px] font-semibold">
              {(["EN", "SV"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={lang === l}
                  onClick={() => chooseLang(l)}
                  className={`h-full rounded-[80px] px-4 ${lang === l ? "bg-black text-white" : ""}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <Link
              href={CTA_HREF}
              data-growth-check
              onClick={closeAll}
              className="btn-hover flex h-[46px] flex-1 items-center justify-center rounded-[80px] bg-lime px-4 text-center text-[16px] font-semibold capitalize tracking-[0.16px]"
            >
              Book a Free Growth Check
            </Link>
          </div>
          <span className="voice-only">
            <button
              type="button"
              onClick={() => {
                closeAll();
                openVoice();
              }}
              className="mt-3 flex h-[46px] w-full items-center justify-center gap-2 rounded-[80px] border border-black/20 text-[16px] font-semibold tracking-[0.16px]"
            >
              {VOICE_READY ? <MicIcon /> : <ChatIcon />}
              {VOICE_READY ? "Talk to Webi our AI guide" : "Chat with Webi our AI guide"}
            </button>
          </span>
        </nav>
      )}
    </header>
  );
}
