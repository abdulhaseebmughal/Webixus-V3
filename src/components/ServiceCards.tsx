import Image from "next/image";
import Link from "next/link";
import { CARD_PILL, SERVICE_PAGES, servicePageHref } from "@/data/service-pages";

/**
 * The five services side by side, all in front: three in the first row and two wider ones below on desktop.
 * Each card keeps the look it had in the old card stack (src/components/OffersStack.tsx) and every line comes from
 * src/data/service-pages.ts: the badge, the headline, the two short lines, the chips and the link to its page.
 * Used on /services and on the home page.
 */

type Theme = {
  card: string; // background and text colour of the card
  muted: string; // secondary text
  chip: string; // chips and the badge
  cta: string; // the button
  bg?: string; // optional artwork from the existing site assets
  /** Hover fill of the button when the default one would vanish into the card: [fill, text] */
  sweep?: [string, string];
};

/** Card look per service, by slug */
export const SERVICE_LOOK: Record<string, Theme> = {
  "found-trusted-booked": {
    card: "bg-black text-white",
    muted: "text-white/70",
    chip: "bg-white/10 text-white",
    cta: "bg-lime text-black",
    bg: "/assets/stories/card1-bg.jpg",
    sweep: ["#ffffff", "#0a0a0a"],
  },
  "ai-visibility": {
    card: "bg-white text-black",
    muted: "text-[#6f7781]",
    chip: "bg-cream text-black",
    cta: "bg-lime text-black",
  },
  "booked-in-your-voice": {
    card: "bg-lime text-black",
    muted: "text-black/70",
    chip: "bg-black/10 text-black",
    cta: "bg-black text-white",
    sweep: ["#ffffff", "#0a0a0a"],
  },
  "growth-blueprint": {
    card: "bg-[#f0f1fe] text-[#111616]",
    muted: "text-[#111616]/70",
    chip: "bg-white text-[#111616]",
    cta: "bg-black text-white",
  },
  "ai-website-tour": {
    card: "bg-[#f8eaed] text-[#111616]",
    muted: "text-[#111616]/70",
    chip: "bg-white text-[#111616]",
    cta: "bg-black text-white",
  },
};

const FALLBACK: Theme = SERVICE_LOOK["ai-visibility"];

export default function ServiceCards() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
      {SERVICE_PAGES.map((s, i) => {
        const t = SERVICE_LOOK[s.slug] ?? FALLBACK;
        return (
          <li
            key={s.slug}
            data-reveal="fade"
            data-reveal-delay={i * 80}
            className={`${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === SERVICE_PAGES.length - 1 && i % 2 === 0 ? "md:col-span-2 lg:col-span-3" : ""}`}
          >
            <article
              aria-label={s.card.title}
              className={`relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[28px] p-6 md:p-7 lg:min-h-[440px] lg:rounded-[32px] lg:p-9 ${t.card}`}
            >
              {t.bg && (
                <Image
                  src={t.bg}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 760px, (min-width: 768px) 50vw, 100vw"
                  className="pointer-events-none object-cover"
                />
              )}
              <div className="relative flex h-full flex-col">
                {s.card.badge && (
                  <span className={`mb-6 w-fit rounded-[40px] px-3 py-[6px] text-[12px] font-semibold uppercase tracking-[0.12em] lg:mb-8 lg:px-4 lg:py-2 lg:text-[13px] ${t.chip}`}>
                    {s.card.badge}
                  </span>
                )}
                <h3 className="text-balance font-display text-[32px] leading-[1.1] tracking-[-0.02em] md:text-[34px] lg:text-[42px]">
                  {s.card.headline}
                </h3>
                <p className="mt-4 text-[17px] font-semibold leading-[25px] lg:mt-5 lg:text-[19px] lg:leading-[28px]">{s.card.subline}</p>
                <p className={`mt-1 text-[16px] leading-[24px] lg:text-[18px] lg:leading-[27px] ${t.muted}`}>{s.card.smallLine}</p>

                <ul className="mt-6 flex flex-wrap gap-2 lg:mt-7 lg:gap-[10px]">
                  {s.card.chips.map((chip) => (
                    <li key={chip} className={`rounded-[40px] px-3 py-[6px] text-[13px] md:text-[14px] lg:px-4 lg:py-2 lg:text-[15px] ${t.chip}`}>
                      {chip}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href={servicePageHref(s)}
                    style={t.sweep ? { ["--sweep" as string]: t.sweep[0], ["--sweep-text" as string]: t.sweep[1] } : undefined}
                    className={`btn-hover flex h-[46px] w-fit items-center justify-center rounded-[80px] px-6 text-[15px] font-semibold capitalize tracking-[0.01em] lg:h-[52px] lg:px-8 lg:text-[16px] ${t.cta}`}
                  >
                    {CARD_PILL}
                  </Link>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
