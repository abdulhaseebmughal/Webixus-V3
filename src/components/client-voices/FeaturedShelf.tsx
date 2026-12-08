"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { VoiceUpdate } from "@/data/client-voices";
import VoiceAvatar from "@/components/client-voices/VoiceAvatar";
import VoiceVideo from "@/components/client-voices/VoiceVideo";
import { bodyText, clean, subline, tagLabel } from "@/components/client-voices/text";

function Arrow({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous featured voices" : "Next featured voices"}
      className="flex size-11 items-center justify-center rounded-full border border-[#D6D6D0] bg-transparent text-[#141414] outline-none transition-colors duration-200 hover:border-[#141414] focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5] disabled:cursor-default disabled:opacity-35 disabled:hover:border-[#D6D6D0] lg:size-12"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {dir === "prev" ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
      </svg>
    </button>
  );
}

/** Matte pastel tones the cards take in turn */
const TONES = ["pink", "green", "blue"] as const;

/** What fills the stage of a card: the video, the photo, or the client's words */
function Stage({ v }: { v: VoiceUpdate }) {
  if (v.mediaType === "video" && v.mediaUrl) {
    return <VoiceVideo src={v.mediaUrl} poster={v.posterImage} title={`${clean(v.clientName)} video testimonial`} fit="fill" className="aspect-[4/5]" />;
  }
  if (v.mediaType === "image" && v.mediaUrl) {
    return (
      <div className="relative aspect-[4/5] w-full bg-[#F5F5F3]">
        <Image src={v.mediaUrl} alt={v.contentType === "partnership" ? "The signed declaration of partnership between Team Webixus and Stallyckan i Mark" : clean(v.clientName)} fill sizes="(min-width: 1024px) 480px, 85vw" className="object-contain p-6" />
      </div>
    );
  }
  return (
    <div className="voice-tone-area flex aspect-[4/5] w-full flex-col justify-center px-6 py-8 lg:px-8">
      <p className="line-clamp-[9] font-display text-[19px] leading-[1.45] text-[#141414] lg:text-[21px]">{bodyText(v)}</p>
    </div>
  );
}

/** The Featured shelf: three cards a view on large screens, swipe on small ones, arrows that scroll one view. */
export default function FeaturedShelf({ items }: { items: VoiceUpdate[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setAtStart(t.scrollLeft <= 4);
    setAtEnd(t.scrollLeft + t.clientWidth >= t.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    update();
    t.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      t.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  // a thumb press keeps its tone for a moment so it can be seen
  const release = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    window.setTimeout(() => delete el.dataset.pressed, 180);
  };

  const move = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const card = t.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const step = card ? Math.max(card.offsetWidth + gap, Math.floor((t.clientWidth + gap) / (card.offsetWidth + gap)) * (card.offsetWidth + gap)) : t.clientWidth;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * step, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h2 data-reveal className="font-display text-[36px] leading-[1.1] tracking-[-0.02em] text-[#141414] lg:text-[52px]">
          Featured
        </h2>
        <div data-reveal className="flex gap-3">
          <Arrow dir="prev" disabled={atStart} onClick={() => move(-1)} />
          <Arrow dir="next" disabled={atEnd} onClick={() => move(1)} />
        </div>
      </div>

      <div
        ref={track}
        className="-mx-6 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:mt-10 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((v, i) => (
          <article
            key={v.id}
            data-reveal
            data-reveal-delay={String(Math.min(i, 2) * 90)}
            aria-label={clean(v.clientName)}
            data-tone={TONES[i % TONES.length]}
            onPointerDown={(e) => {
              if (e.pointerType !== "mouse") e.currentTarget.dataset.pressed = "true";
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onPointerLeave={release}
            className={`voice-tone flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] ${v.mediaType === "video" || v.mediaType === "image" ? "voice-tone-area" : ""}`}
          >
            <div className="flex items-center gap-3 px-5 py-4">
              <VoiceAvatar v={v} size={40} />
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold leading-snug text-[#141414]">{clean(v.clientName)}</p>
                {subline(v) && <p className="truncate text-[13px] leading-snug text-[#6B6B66]">{subline(v)}</p>}
              </div>
            </div>
            <Stage v={v} />
            <div className="mt-auto flex items-center justify-between gap-3 px-5 py-4">
              <span className="rounded-full bg-white/70 px-3 py-1 text-[12px] font-medium text-[#55554F]">{tagLabel(v)}</span>
              <a href={`#${v.id}`} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#141414] underline decoration-[#141414]/25 underline-offset-4 transition-colors hover:decoration-[#141414]">
                Open in feed
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
