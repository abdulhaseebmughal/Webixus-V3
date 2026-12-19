import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import ScrollWords from "@/components/ScrollWords";
import { CASE_STUDIES } from "@/lib/case-studies";
import { REVEAL_GROUP, REVEAL_ITEM } from "@/components/ui/cards";

/* Shared building blocks for the case study pages. Text that should fill from
   light to dark while scrolling uses ScrollText (the same effect as the home page). */

export const PAD = "px-6 md:px-10 lg:px-[200px]";
export const LABEL = "text-[12px] font-semibold uppercase tracking-[0.14em] text-black lg:text-[14px]";

/** Panels on the case studies share one quiet look (the previous and next case study cards): off white with a soft neutral edge. */
const QUIET = "border border-border bg-white/70";
export const TINT = {
  green: QUIET,
  blue: QUIET,
  sand: QUIET,
  rose: QUIET,
};

/** A paragraph whose words fill from light to dark (or grey to white) as it scrolls into view. */
export function ScrollText({
  text,
  className = "",
  dark = false,
  as = "p",
}: {
  text: string;
  className?: string;
  dark?: boolean;
  as?: "p" | "blockquote" | "h3";
}) {
  const Tag = as;
  return (
    <Tag
      data-scroll-progress
      className={className}
      style={{ ["--sw-from" as string]: dark ? "#5f5f5f" : "#c4c4c4", ["--sw-to" as string]: dark ? "#ffffff" : "#111111" }}
    >
      <ScrollWords text={text} />
    </Tag>
  );
}

export function SectionHead({
  label,
  title,
  center = false,
  dark = false,
  className = "",
}: {
  label: string;
  title: ReactNode;
  center?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      <p data-reveal className={`${LABEL} ${dark ? "!text-lime" : ""}`}>
        {label}
      </p>
      <h2
        data-reveal
        data-reveal-delay="100"
        className={`mt-4 font-display text-[36px] leading-[1.1] tracking-[-0.02em] md:text-[44px] lg:mt-6 lg:text-[64px] ${
          dark ? "text-white" : "text-black"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

/** Lime pill with an arrow, for links that leave the site. */
export function ExternalButton({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-hover inline-flex h-[52px] items-center gap-3 rounded-[80px] pl-7 pr-2 text-[16px] font-semibold lg:h-[56px] ${
        dark ? "bg-black text-white" : "bg-lime text-black"
      }`}
    >
      {children}
      <span
        className={`flex size-[38px] items-center justify-center rounded-full lg:size-[42px] ${dark ? "bg-lime text-black" : "bg-black text-lime"}`}
      >
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  );
}

export function OutlineButton({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  const cls = `btn-hover inline-flex h-[52px] items-center rounded-[80px] border px-7 text-[16px] font-semibold lg:h-[56px] ${
    light ? "border-white/70 text-white" : "border-black/80 text-black"
  }`;
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

export function LinkedInMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <rect width="24" height="24" rx="4" fill="#0a66c2" />
      <path
        fill="#fff"
        d="M7.1 9.4h2.3v7.5H7.1V9.4Zm1.15-3.7a1.33 1.33 0 1 1 0 2.66 1.33 1.33 0 0 1 0-2.66Zm2.6 3.7h2.2v1h.03c.31-.58 1.06-1.2 2.18-1.2 2.33 0 2.76 1.53 2.76 3.53v4.17h-2.3v-3.7c0-.88-.02-2.02-1.23-2.02-1.23 0-1.42.96-1.42 1.96v3.76h-2.3V9.4Z"
      />
    </svg>
  );
}

type IntroCard = {
  logo?: { src: string; alt: string; width: number; height: number };
  photo: string;
  name: string;
  role: string;
  location?: string;
  rows: [string, string][];
};

/** First section of a case study: tag, title, short story, buttons and the client card. */
export function CaseIntro({
  tag,
  title,
  text,
  primary,
  secondary,
  card,
}: {
  tag: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  card: IntroCard;
}) {
  return (
    <section id="case" className={`relative z-10 -mt-[50px] scroll-mt-[90px] rounded-t-[50px] bg-cream pb-16 pt-16 lg:pb-[120px] lg:pt-[150px] ${PAD}`}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-[100px]">
        <div>
          <span data-reveal className="inline-flex items-center gap-2 rounded-[40px] border border-black/15 bg-white/60 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-black lg:text-[13px]">
            <span className="size-[6px] rounded-full bg-[#8bc43d]" />
            {tag}
          </span>
          <h2 data-reveal data-reveal-delay="100" className="mt-6 font-display text-[44px] leading-[1.05] tracking-[-0.02em] text-black md:text-[56px] lg:mt-8 lg:text-[80px]">
            {title}
          </h2>
          <ScrollText text={text} className="mt-6 max-w-[720px] text-[18px] leading-[29px] lg:mt-8 lg:text-[24px] lg:leading-[38px]" />
          <div data-reveal data-reveal-delay="200" className="mt-8 flex flex-wrap gap-4 lg:mt-10">
            <ExternalButton href={primary.href}>{primary.label}</ExternalButton>
            <OutlineButton href={secondary.href}>{secondary.label}</OutlineButton>
          </div>
        </div>

        <div data-reveal data-reveal-delay="150" className="rounded-[28px] border border-border bg-white/70 p-7 lg:p-10">
          {card.logo && (
            <Image src={card.logo.src} alt={card.logo.alt} width={card.logo.width} height={card.logo.height} unoptimized className="mb-7 h-[26px] w-auto lg:mb-9 lg:h-[30px]" />
          )}
          <div className="flex items-center gap-4">
            <Image src={card.photo} alt={card.name} width={72} height={72} className="size-16 shrink-0 rounded-full object-cover object-[50%_20%] lg:size-[72px]" />
            <div>
              <p className="text-[18px] font-semibold text-black lg:text-[20px]">{card.name}</p>
              <p className="text-[14px] leading-[20px] text-[#5f645e] lg:text-[15px]">{card.role}</p>
              {card.location && <p className="text-[14px] text-[#5f645e] lg:text-[15px]">{card.location}</p>}
            </div>
          </div>
          <dl className="mt-8 grid gap-y-5 lg:mt-10 lg:gap-y-6">
            {card.rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 lg:grid-cols-[140px_minmax(0,1fr)]">
                <dt className="pt-[2px] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5f645e] lg:text-[13px]">{k}</dt>
                <dd className="text-[15px] leading-[22px] text-black lg:text-[17px] lg:leading-[25px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/** A LinkedIn post embedded in a soft coloured frame with a small label on top. */
export function LinkedInEmbed({
  src,
  height,
  title,
  label,
  tint = TINT.green,
  delay = 0,
}: {
  src: string;
  height: number;
  title: string;
  label?: string;
  tint?: string;
  delay?: number;
}) {
  return (
    <figure data-reveal data-reveal-delay={delay} className={`mx-auto w-full max-w-[540px] rounded-[24px] p-3 lg:p-4 ${tint}`}>
      {label && (
        <figcaption className="flex items-center gap-2 px-2 pb-3 pt-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-black lg:text-[13px]">
          <LinkedInMark className="size-4" />
          {label}
        </figcaption>
      )}
      <div className="overflow-hidden rounded-[16px] bg-white">
        <iframe src={src} title={title} height={height} loading="lazy" allowFullScreen className="block w-full border-0" />
      </div>
    </figure>
  );
}

/** Dark closing section in the site's colours (black, white, lime). */
export function CaseCta({
  label,
  quote,
  by,
  children,
}: {
  label: string;
  quote: string;
  by?: string;
  children: ReactNode;
}) {
  return (
    // Static on purpose: no scroll fill and no reveal. Only the buttons inside keep their hover motion.
    <section className={`relative mx-3 overflow-hidden rounded-[40px] bg-black py-20 text-center text-white lg:mx-[14px] lg:rounded-[50px] lg:py-[150px] ${PAD}`}>
      <p className={`${LABEL} !text-lime`}>{label}</p>
      <h2 className="mx-auto mt-6 max-w-[1100px] font-display text-[30px] italic leading-[1.25] text-white md:text-[40px] lg:mt-8 lg:text-[60px]">{quote}</h2>
      {by && <p className="mt-6 text-[15px] text-white/60 lg:text-[17px]">{by}</p>}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {children}
      </div>
    </section>
  );
}

/**
 * Previous / next case study, plus where to go next. With service, the service this story proves comes first as its
 * own card, so the case study and the service page point at each other.
 */
export function CaseNav({
  slug,
  related = [],
  service,
}: {
  slug: string;
  related?: { label: string; href: string }[];
  service?: { label: string; href: string; note: string };
}) {
  const i = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const prev = CASE_STUDIES[(i - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
  const card = `${REVEAL_ITEM} flex flex-col gap-2 rounded-[24px] border border-border bg-white/70 p-6 hover:bg-white lg:p-8`;
  return (
    <section className={`py-16 lg:py-[120px] ${PAD}`}>
      {service && (
        <Link
          href={service.href}
          className="group mb-4 flex flex-col gap-4 rounded-[24px] bg-[#e7f4c8] p-6 transition-colors duration-300 hover:bg-[#dcefb5] lg:mb-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-10"
        >
          <span className="flex flex-col gap-2">
            <span className="font-display text-[30px] leading-tight text-black lg:text-[44px]">{service.label}</span>
            <span className="text-[16px] leading-[26px] text-black/70 lg:text-[18px] lg:leading-[29px]">{service.note}</span>
          </span>
          <span className="flex w-fit shrink-0 items-center gap-3 rounded-[80px] bg-black py-2 pl-6 pr-2 text-[15px] font-semibold text-white lg:text-[16px]">
            See the service
            <span className="flex size-[38px] items-center justify-center rounded-full bg-lime text-black">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </span>
        </Link>
      )}
      <div className={`${REVEAL_GROUP} grid gap-4 md:grid-cols-2 lg:gap-6`}>
        <Link href={`/case-studies/${prev.slug}`} className={card}>
          <span className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5f645e]">
            <ArrowLeft className="size-4" /> Previous case study
          </span>
          <span className="font-display text-[28px] leading-tight text-black lg:text-[40px]">{prev.name}</span>
        </Link>
        <Link href={`/case-studies/${next.slug}`} className={`${card} md:items-end md:text-right`}>
          <span className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5f645e]">
            Next case study <ArrowRight className="size-4" />
          </span>
          <span className="font-display text-[28px] leading-tight text-black lg:text-[40px]">{next.name}</span>
        </Link>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[15px] font-semibold lg:text-[17px]">
        <Link href="/case-studies" className="inline-flex items-center gap-2 text-black transition-opacity duration-200 hover:opacity-60">
          Back to all case studies
        </Link>
        {related.map((r) => (
          <Link key={r.href} href={r.href} className="inline-flex items-center gap-2 text-black/70 transition-opacity duration-200 hover:opacity-60">
            {r.label}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        ))}
      </div>
    </section>
  );
}
