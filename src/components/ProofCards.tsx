"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "@/components/icons";
import { TONE_CARD, graphPaper, toneCardStyle, type CardTone } from "@/components/ui/tone-card";
import { openWalkthrough } from "@/lib/walkthrough";

/**
 * The proof on a service page (right side of the Proof section): one small card per result, case study or client
 * voice, in the site card standard (src/components/ui/tone-card.tsx). The whole card opens the story. The tour card
 * starts the Walkthrough of this site instead, so the AI Website Tour can be tried on the spot.
 * Everything shown is resolved in ServicePage.tsx from confirmed data only.
 */

export type ProofItem = {
  /** Case study, Client voice or Try it now */
  label: string;
  /** The result or one whole sentence of the client's own words */
  line: string;
  name: string;
  sub?: string;
  image?: string;
  /** A person's photo: shown round on the graph paper instead of filling the picture */
  round?: boolean;
  badge?: string;
  href?: string;
  /** Starts the Walkthrough instead of opening a page */
  tour?: boolean;
  quote?: boolean;
};

const TONES: CardTone[] = [
  { bg: "#d9e4ef", ink: "#6b8fb2", soft: "#cfdeec", deep: "#4f7396" },
  { bg: "#d9e5cd", ink: "#7c9f63", soft: "#d2e3c3", deep: "#5d7f45" },
  { bg: "#f1e7c6", ink: "#b99a48", soft: "#ebdeb4", deep: "#86692a" },
];

// The stretched link or button: covers the whole card, so the hand shows everywhere on it
const STRETCH = "after:absolute after:inset-0 after:z-[5] after:rounded-[18px] after:content-['']";

function Picture({ item, tone }: { item: ProofItem; tone: CardTone }) {
  return (
    <div aria-hidden className="relative aspect-[16/9] shrink-0 overflow-hidden sm:aspect-auto sm:w-[200px] lg:w-[220px]" style={graphPaper(tone.bg)}>
      {item.tour ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-[64px] items-center justify-center rounded-full bg-black text-lime shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]">
            <Play className="ml-1 size-6" fill="currentColor" strokeWidth={0} />
          </span>
        </span>
      ) : item.image && item.round ? (
        <span className="absolute left-1/2 top-1/2 size-[92px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white shadow-[0_10px_30px_-14px_rgba(31,35,40,0.45)] lg:size-[104px]">
          <Image src={item.image} alt="" fill sizes="104px" className="object-cover object-[50%_20%]" />
        </span>
      ) : item.image ? (
        <span className="absolute inset-3 overflow-hidden rounded-[12px] shadow-[0_10px_30px_-16px_rgba(31,35,40,0.5)]">
          <Image src={item.image} alt="" fill sizes="(min-width: 640px) 220px, 92vw" className="object-cover" />
        </span>
      ) : null}
      {item.badge && (
        <span className="absolute bottom-3 left-3 z-10 inline-flex h-[28px] items-center rounded-full bg-lime px-3 text-[13px] font-semibold text-black">{item.badge}</span>
      )}
    </div>
  );
}

function Card({ item, tone }: { item: ProofItem; tone: CardTone }) {
  const arrow = (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-black transition-colors duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
      {item.tour ? <Play className="ml-0.5 size-3.5" fill="currentColor" strokeWidth={0} aria-hidden /> : <ArrowUpRight className="size-4" aria-hidden />}
    </span>
  );
  return (
    <article className={`${TONE_CARD} sm:flex-row`} style={toneCardStyle(tone)}>
      <Picture item={item} tone={tone} />
      <div className="flex flex-1 flex-col px-6 pb-6 pt-5 lg:px-7">
        <span className="text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color: tone.deep }}>
          {item.label}
        </span>
        <h3 className="mt-2 text-[18px] leading-[27px] tracking-[-0.01em] text-[#1f2328] lg:text-[20px] lg:leading-[29px]">{item.line}</h3>
        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <p className="min-w-0 text-[14px] leading-[20px] text-[#5b5f63] lg:text-[15px]">
            <span className="block font-semibold text-[#1f2328]">{item.name}</span>
            {item.sub}
          </p>
          {item.tour ? (
            <button type="button" onClick={() => openWalkthrough()} aria-label="Start the tour of this site" className={STRETCH}>
              {arrow}
            </button>
          ) : item.href ? (
            <Link href={item.href} aria-label={`${item.label}: ${item.name}`} className={STRETCH}>
              {arrow}
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function ProofCards({ items }: { items: ProofItem[] }) {
  return (
    <ul className="flex flex-col gap-4 lg:gap-5">
      {items.map((item, i) => (
        <li key={`${item.label}-${item.name}-${i}`}>
          <Card item={item} tone={TONES[i % TONES.length]} />
        </li>
      ))}
    </ul>
  );
}
