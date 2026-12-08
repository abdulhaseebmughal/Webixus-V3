"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { BRAND_BOOKS, MORE_BOOKS, bookHref } from "@/data/brand-books";
import { BOOK_PAGES } from "@/data/brand-pages";

type Doc = { slug: string; name: string; kind: string; file: string; size: string; cover?: string };
const DOCS: Doc[] = [...BRAND_BOOKS, ...MORE_BOOKS];

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={dir === "l" ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"} />
  </svg>
);

/** One document on a small Mac-style window: its pages side by side to drag through, or step with the arrows. */
function Board({ doc }: { doc: Doc }) {
  const data = BOOK_PAGES[doc.slug];
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (el) setEdge({ start: el.scrollLeft < 6, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 6 });
  }, []);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [measure]);

  const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * Math.max(280, (track.current?.clientWidth ?? 800) * 0.6), behavior: "smooth" });
  // Dragging with the mouse (touch scrolls natively); a real drag must not count as a click on the page under it
  const down = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    drag.current = { on: true, x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.on || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) d.moved = true;
    if (d.moved) track.current.scrollLeft = d.left - dx;
  };
  const up = () => {
    drag.current.on = false;
    window.setTimeout(() => (drag.current.moved = false), 0);
  };

  const href = bookHref(doc.file);
  return (
    <div className="overflow-hidden rounded-[16px] border border-white/15 bg-[#0e0e0e] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-4 border-b border-white/10 bg-[#171717] px-4 py-3">
        <span className="flex gap-2" aria-hidden>
          <i className="size-3 rounded-full bg-[#ff5f57]" />
          <i className="size-3 rounded-full bg-[#febc2e]" />
          <i className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto hidden h-8 w-[min(460px,52%)] items-center justify-center truncate rounded-full bg-black/60 px-4 text-[13px] text-white/55 sm:flex">
          {doc.name} · {doc.kind}
        </span>
        <span className="ml-auto flex gap-2 sm:ml-0">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous pages" className="flex size-8 items-center justify-center rounded-full border border-white/25 text-white outline-none transition-colors hover:bg-white hover:text-black focus-visible:ring-2 focus-visible:ring-lime disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white">
            <Arrow dir="l" />
          </button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next pages" className="flex size-8 items-center justify-center rounded-full bg-lime text-black outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-30">
            <Arrow dir="r" />
          </button>
        </span>
      </div>

      <div
        ref={track}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        role="list"
        aria-label={`${doc.name}: pages`}
        className="flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain p-4 [-ms-overflow-style:none] [scrollbar-width:none] active:cursor-grabbing lg:p-5 [&::-webkit-scrollbar]:hidden"
      >
        {data.pages.map((p) => (
          <div key={p.src} role="listitem" className="shrink-0 snap-start">
            <a
              href={`${href}#page=${p.page}`}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              onClick={(e) => drag.current.moved && e.preventDefault()}
              aria-label={`${doc.name} page ${p.page} (opens the PDF in a new tab)`}
              className="group block rounded-[8px] outline-none focus-visible:ring-2 focus-visible:ring-lime"
            >
              <span className="relative block h-[260px] overflow-hidden rounded-[8px] bg-white lg:h-[380px]" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
                <Image src={p.src} alt="" fill sizes="(min-width: 1280px) 600px, 400px" draggable={false} className="select-none object-contain" />
              </span>
              <span className="mt-2 block text-[13px] text-white/55 transition-colors group-hover:text-white">Page {p.page}</span>
            </a>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3">
        <span className="text-[13px] text-white/55">
          Showing {data.pages.length} of {data.total} pages
        </span>
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn-hover inline-flex h-10 items-center gap-2 rounded-full bg-lime px-5 text-[15px] font-semibold text-black" aria-label={`Open the full ${doc.name} PDF in a new tab (${doc.size})`}>
          Open the full PDF · {doc.size}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
    </div>
  );
}

/**
 * Brand portfolios on the Portfolio page: secondary work, as an accordion like the FAQ. Each row is one document;
 * opening it shows its pages on a small Mac-style window to drag through. Pages only load for rows that have been
 * opened, and the PDFs themselves only when someone chooses to open one.
 */
export default function BrandBooks() {
  const base = useId();
  const [open, setOpen] = useState<string | null>(DOCS[0].slug);
  const [seen, setSeen] = useState<Set<string>>(() => new Set([DOCS[0].slug]));

  const toggle = (slug: string) => {
    setOpen((o) => (o === slug ? null : slug));
    setSeen((s) => (s.has(slug) ? s : new Set(s).add(slug)));
  };

  return (
    <section data-tour="books" id="brand-portfolios" aria-labelledby="brand-books-title" className="relative w-full scroll-mt-[100px] rounded-[50px] bg-[#0a0a0a] px-6 py-16 text-white lg:px-[100px] lg:py-[110px]">
      <Link href="/case-studies" data-reveal style={{ ["--sweep" as string]: "#bcea3e", ["--sweep-text" as string]: "#0a0a0a" }} className="inline-flex h-12 items-center rounded-[40px] border border-white/25 px-6 text-[17px] text-white/85 btn-hover">
        More work
      </Link>
      <h2 id="brand-books-title" data-reveal data-reveal-delay="100" className="mt-6 font-display text-[clamp(34px,2.9vw,56px)] leading-[1.1] tracking-[-0.03em] lg:text-[55.68px]">
        Brand Portfolios
      </h2>
      <p data-reveal data-reveal-delay="200" className="mt-4 max-w-[680px] text-[18px] leading-[28px] text-white/70 lg:text-[22px] lg:leading-[32px]">
        Brand books style guides and profiles we have designed for clients. Open one to flip through its pages.
      </p>

      <ul className="mt-10 divide-y divide-white/12 border-y border-white/12 lg:mt-14">
        {DOCS.map((d) => {
          const isOpen = open === d.slug;
          const id = `${base}-${d.slug}`;
          const preview = d.cover ?? BOOK_PAGES[d.slug].pages[0].src;
          return (
            <li key={d.slug}>
              <h3>
                <button
                  type="button"
                  onClick={() => toggle(d.slug)}
                  aria-expanded={isOpen}
                  aria-controls={id}
                  className="group flex w-full items-center gap-4 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-lime lg:gap-7 lg:py-6"
                >
                  <span className="relative block h-[72px] w-[58px] shrink-0 overflow-hidden rounded-[6px] bg-white/10 lg:h-[88px] lg:w-[70px]">
                    <Image src={preview} alt="" fill sizes="70px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-[26px] leading-[1.15] lg:text-[36px]">{d.name}</span>
                    <span className="mt-1 block text-[14px] text-white/55 lg:text-[16px]">
                      {d.kind} · {BOOK_PAGES[d.slug].total} pages
                    </span>
                  </span>
                  <span className="hidden text-[14px] text-white/55 sm:block">PDF · {d.size}</span>
                  <span className={`flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${isOpen ? "border-transparent bg-lime text-black" : "border-white/30 text-white group-hover:bg-white group-hover:text-black"}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div id={id} role="region" aria-label={`${d.name}: pages`} className="svc-acc" data-open={isOpen} inert={!isOpen}>
                <div className="min-h-0 overflow-hidden">
                  <div className="pb-8 lg:pb-10">{seen.has(d.slug) && <Board doc={d} />}</div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
