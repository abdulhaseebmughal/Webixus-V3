"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { LINKEDIN_LOGO, TEAM } from "@/data/about";

type Member = (typeof TEAM)[number];

/** The QR file for a LinkedIn address: its last part, as scripts/make-team-qr.mjs names it */
const qrName = (url: string) => url.replace(/\/$/, "").split("/").pop();

const FACE =
  "absolute inset-0 flex flex-col overflow-hidden rounded-[22px] bg-white text-black shadow-[0_10px_22px_-14px_rgba(0,0,0,0.35)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 217.28 377.904" fill="#8BC43D" aria-hidden className={className}>
      <path d="M83.0434 302.626L65.459 377.904H130.12L217.28 0.117188H169.559L99.9748 302.626H83.0434Z" />
      <path d="M45.5521 0H107.282L61.7298 194.832H0L45.5521 0Z" />
      <path d="M48.0839 210.911L30.5078 286.189H95.1684L162.274 0.126221H114.553L65.0236 210.911H48.0839Z" />
    </svg>
  );
}

function Badge({ m, i }: { m: Member; i: number }) {
  const [flipped, setFlipped] = useState(false);
  // Rail ends are rounded on the outer edges only, for 1, 2 and 4 columns
  const cap = [
    "rounded-full",
    i % 2 === 0 ? "md:rounded-l-full md:rounded-r-none" : "md:rounded-r-full md:rounded-l-none",
    i === 0 ? "xl:rounded-l-full xl:rounded-r-none" : i === TEAM.length - 1 ? "xl:rounded-r-full xl:rounded-l-none" : "xl:rounded-none",
  ].join(" ");

  return (
    <li className="relative flex w-full flex-col items-center">
      <span aria-hidden className={`absolute left-0 right-0 top-0 h-3 bg-[#2a312d] ${cap}`} />
      <div className="badge-swing flex flex-col items-center pt-3" data-flipped={flipped} style={{ ["--d" as string]: `${i * -1.1}s` }}>
        <span aria-hidden className="h-[62px] w-[14px] bg-[#1d2b24]" />
        <span aria-hidden className="-mt-1 h-5 w-9 rounded-b-[10px] rounded-t-[6px] bg-[#9aa39d]" />

        <div className="-mt-2 h-[372px] w-[262px] [perspective:1100px]">
          <div className="team-flipper relative size-full" data-flipped={flipped}>
            {/* Front: tap to turn */}
            <button
              type="button"
              onClick={() => setFlipped(true)}
              aria-label={`${m.name} ${m.role}. Tap to see how to connect`}
              aria-hidden={flipped}
              tabIndex={flipped ? -1 : 0}
              className={`${FACE} ${flipped ? "pointer-events-none" : ""} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2a312d]`}
            >
              <span className="block h-[88px] w-full shrink-0" style={{ background: m.band }} />
              <span className="relative -mt-[46px] flex flex-1 flex-col items-center px-5 pb-5">
                <span className="relative size-[92px] rounded-full bg-white p-[4px]">
                  <span className="relative block size-full overflow-hidden rounded-full">
                    <Image src={m.photo} alt={m.name} fill sizes="92px" className="object-cover object-[50%_20%]" />
                  </span>
                </span>
                <span className="mt-3 text-center font-display text-[24px] leading-[1.1]">{m.name}</span>
                <span className="mt-1 text-center text-[14px] text-black/60">{m.role}</span>
                {/* Scan to open their LinkedIn profile (made by scripts/make-team-qr.mjs) */}
                <span className="flex flex-1 items-center justify-center pt-3">
                  <Image
                    src={`/our%20team/qr/${qrName(m.linkedin)}.svg`}
                    alt={`QR code for the LinkedIn profile of ${m.name}`}
                    width={84}
                    height={84}
                    unoptimized
                    className="size-[84px]"
                  />
                </span>
                <span className="flex w-full flex-col items-center gap-3 pt-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/50">Webixus Team</span>
                </span>
              </span>
            </button>

            {/* Back: Webixus mark, a line of text and the LinkedIn profile */}
            <div
              aria-hidden={!flipped}
              onClick={(e) => !(e.target as HTMLElement).closest("a") && setFlipped(false)}
              className={`${FACE} [transform:rotateY(180deg)] cursor-pointer ${flipped ? "" : "pointer-events-none"}`}
            >
              <span className="block h-[88px] w-full shrink-0" style={{ background: m.band }} />
              <div className="flex flex-1 flex-col items-center px-6 pb-5 pt-7 text-center">
                <Mark className="h-9 w-auto" />
                <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-black/50">Webixus</p>
                <p className="mt-6 font-display text-[26px] leading-[1.1]">Way to connect</p>
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={flipped ? 0 : -1}
                  aria-label={`${m.name} on LinkedIn`}
                  className="mt-5 flex items-center gap-3 rounded-full bg-[#f1f3ee] py-3 pl-5 pr-4 transition-colors hover:bg-[#e4e9dd]"
                >
                  {/* The logo file has wide margins: crop to its artwork (346,718 to 2652,1280 of 3000x2000) */}
                  <span className="relative block h-[27px] w-[112px] overflow-hidden">
                    <Image
                      src={LINKEDIN_LOGO}
                      alt=""
                      width={3000}
                      height={2000}
                      sizes="164px"
                      className="absolute max-w-none"
                      style={{ width: "130.1%", height: "auto", left: "-15%", top: "-127.5%" }}
                    />
                  </span>
                  <ArrowUpRight aria-hidden className="size-4 text-black/70" />
                </a>
                <button
                  type="button"
                  onClick={() => setFlipped(false)}
                  tabIndex={flipped ? 0 : -1}
                  className="mt-auto flex items-center gap-1.5 text-[13px] text-black/55 hover:text-black"
                >
                  <RotateCcw aria-hidden className="size-3.5" />
                  Turn back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

/** Team badges hanging from a rail. They sway gently and a tap turns a card over. */
export default function TeamSection() {
  return (
    <section className="relative w-full overflow-x-clip px-6 pb-20 pt-10 lg:px-[100px] lg:pb-[130px] lg:pt-[60px]">
      <div className="mx-auto max-w-[900px] text-center">
        <p data-reveal className="mx-auto inline-flex h-12 items-center rounded-[40px] bg-lime px-7 text-[18px] text-[#0a0a0a]">
          Our Team
        </p>
        <h2 data-reveal data-reveal-delay="100" className="mt-6 font-display text-[clamp(36px,3.3vw,64px)] leading-[1.1] tracking-[-0.03em]">
          The People Behind WEBIXUS
        </h2>
        <p data-reveal data-reveal-delay="200" className="mx-auto mt-5 max-w-[640px] text-[18px] leading-[28px] text-black/70">
          A small and focused crew that designs and builds and ships. Tap a card to meet each person.
        </p>
      </div>

      <ul className="mx-auto mt-14 grid max-w-[1200px] grid-cols-1 justify-items-center gap-y-10 md:grid-cols-2 xl:grid-cols-4">
        {TEAM.map((m, i) => (
          <Badge key={m.name} m={m} i={i} />
        ))}
      </ul>
    </section>
  );
}
