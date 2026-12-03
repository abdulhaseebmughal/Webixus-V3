import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { LABEL, PAD, TINT, CaseCta, ExternalButton, LinkedInMark } from "@/components/case-studies/CaseParts";

/* Building blocks shared by the four case studies. Each page composes the ones it needs, in its own order, so the
   pages look related without being copies of each other. */

type Action = { label: string; href: string; external?: boolean };

const btnWhite = "btn-hover flex h-[46px] items-center justify-center rounded-[80px] bg-white px-7 text-[16px] font-semibold capitalize tracking-[0.16px] text-black";
const btnLime = "btn-hover flex h-[46px] items-center justify-center rounded-[80px] bg-lime px-7 text-[16px] font-semibold capitalize tracking-[0.16px] text-black";

function ActionLink({ a, className }: { a: Action; className: string }) {
  return a.external ? (
    <a href={a.href} target="_blank" rel="noopener noreferrer" className={className}>
      {a.label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={a.href} className={className}>
      {a.label}
    </Link>
  );
}

/**
 * The top of every case study: breadcrumb, what the page is about, two actions and the project's own picture.
 * Short on purpose (the inner pages' hero background, without their full-screen height).
 */
export function CaseStudyHero({
  crumb,
  tag,
  title,
  text,
  primary,
  secondary,
  image,
  imageAlt,
}: {
  crumb: string;
  tag: string;
  title: string;
  text: string;
  primary: Action;
  secondary: Action;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white">
      <Image src="/assets/hero/inner-bg.png" alt="" fill priority sizes="1920px" className="object-cover" />
      <div className="absolute inset-0 bg-[#8bc43d] mix-blend-hue" />
      <div className={`relative pb-16 pt-14 lg:pb-[90px] lg:pt-[72px] ${PAD}`}>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[14px] text-white/70">
          <Link href="/portfolio" className="underline-offset-4 hover:text-white hover:underline">Work</Link>
          <span aria-hidden>/</span>
          <Link href="/case-studies" className="underline-offset-4 hover:text-white hover:underline">Case Studies</Link>
          <span aria-hidden>/</span>
          <span className="text-white">{crumb}</span>
        </nav>
        <div className="mt-8 grid items-center gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-[80px]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lime lg:text-[14px]">{tag}</p>
            <h1 data-reveal className="mt-4 font-display text-[clamp(40px,3.33vw,64px)] leading-[1.1] tracking-[-0.01em]">{title}</h1>
            <p data-reveal data-reveal-delay="100" className="mt-5 max-w-[620px] text-[17px] leading-[27px] text-white/85 lg:text-[19px] lg:leading-[30px]">{text}</p>
            <div data-reveal data-reveal-delay="200" className="mt-8 flex flex-wrap gap-3">
              <ActionLink a={primary} className={btnWhite} />
              <ActionLink a={secondary} className={btnLime} />
            </div>
          </div>
          <div data-reveal data-reveal-delay="150" className="rounded-[24px] bg-white/10 p-2 ring-1 ring-white/15 lg:p-3">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-[16px] bg-black/40 lg:rounded-[18px]">
              <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A compact fact sheet: who, where, what, with what. Pairs of label and value. */
export function ProjectSnapshot({ rows, id }: { rows: [string, string][]; id?: string }) {
  return (
    <section id={id} className={`py-12 lg:py-[70px] ${PAD}`}>
      <p data-reveal className={LABEL}>Project snapshot</p>
      <dl className="mt-6 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(([k, v]) => (
          <div key={k} data-reveal className="border-t border-black/15 py-4">
            <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5f645e] lg:text-[13px]">{k}</dt>
            <dd className="mt-1 text-[17px] leading-[26px] text-black lg:text-[20px] lg:leading-[30px]">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** A heading on the left and short paragraphs on the right: for the challenge, the approach and the like. */
export function Narrative({
  id,
  label,
  title,
  paragraphs,
  children,
}: {
  id?: string;
  label: string;
  title: ReactNode;
  paragraphs: string[];
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-[90px] py-12 lg:py-[80px] ${PAD}`}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[90px]">
        <div className="lg:sticky lg:top-[130px] lg:self-start">
          <p data-reveal className={LABEL}>{label}</p>
          <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">{title}</h2>
        </div>
        <div className="flex flex-col gap-5 lg:gap-6">
          {paragraphs.map((t) => (
            <p key={t} data-reveal className="text-[18px] leading-[30px] text-[#2b2e2a] lg:text-[22px] lg:leading-[36px]">{t}</p>
          ))}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Cards in a grid, each with a title and a line. An icon is optional; without one the card is numbered. */
export function FeatureGrid({
  label,
  title,
  items,
  columns = 3,
}: {
  label: string;
  title: ReactNode;
  items: { title: string; text: string; icon?: ReactNode }[];
  columns?: 2 | 3;
}) {
  return (
    <section className={`py-12 lg:py-[80px] ${PAD}`}>
      <div className="max-w-[1000px]">
        <p data-reveal className={LABEL}>{label}</p>
        <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">{title}</h2>
      </div>
      <div className={`mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
        {items.map((it, i) => (
          <div key={it.title} data-reveal data-reveal-delay={(i % 3) * 100} className="case-card rounded-[24px] border border-border bg-white/70 p-7 lg:p-9">
            {it.icon ? (
              <span className="flex size-12 items-center justify-center rounded-full bg-accent text-black">{it.icon}</span>
            ) : (
              <span className="text-[14px] font-semibold tracking-[0.1em] text-[#5f645e]">{String(i + 1).padStart(2, "0")}</span>
            )}
            <h3 className="mt-5 text-[18px] font-semibold text-black lg:text-[22px]">{it.title}</h3>
            <p className="mt-2 text-[15px] leading-[24px] text-[#4b4f4a] lg:text-[17px] lg:leading-[27px]">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The finished work in a frame: the real screenshot, with an optional line and link to the live site. */
export function ProjectShowcase({
  label,
  title,
  src,
  alt,
  caption,
  href,
  tint = TINT.sand,
}: {
  label: string;
  title: ReactNode;
  src: string;
  alt: string;
  caption?: string;
  href?: string;
  tint?: string;
}) {
  const shot = (
    <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] lg:rounded-[24px]">
      <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 1500px, 100vw" className="object-cover" />
    </span>
  );
  return (
    <section className={`py-12 lg:py-[80px] ${PAD}`}>
      <div className="max-w-[1000px]">
        <p data-reveal className={LABEL}>{label}</p>
        <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">{title}</h2>
      </div>
      <div data-reveal className={`mt-10 rounded-[28px] p-2 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.35)] lg:mt-14 lg:p-3 ${tint}`}>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${alt} (opens the live website in a new tab)`} className="block outline-none focus-visible:ring-2 focus-visible:ring-lime">
            {shot}
          </a>
        ) : (
          shot
        )}
      </div>
      {(caption || href) && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          {caption && <p className="max-w-[700px] text-[15px] leading-[24px] text-[#4b4f4a] lg:text-[17px]">{caption}</p>}
          {href && <ExternalButton href={href} dark>Visit the live website</ExternalButton>}
        </div>
      )}
    </section>
  );
}

/** A written statement from the client, attributed, with its source when there is one. */
export function ClientQuote({
  label,
  title,
  quote,
  name,
  role,
  photo,
  sourceHref,
  sourceLabel = "View on LinkedIn",
}: {
  label: string;
  title: ReactNode;
  quote: string;
  name: string;
  role: string;
  photo?: string;
  sourceHref?: string;
  sourceLabel?: string;
}) {
  return (
    <section className={`py-12 lg:py-[80px] ${PAD}`}>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[90px]">
        <div>
          <p data-reveal className={LABEL}>{label}</p>
          <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">{title}</h2>
        </div>
        <figure data-reveal data-reveal-delay="120" className={`rounded-[28px] p-7 lg:p-12 ${TINT.green}`}>
          <blockquote className="font-display text-[24px] italic leading-[1.3] text-black md:text-[28px] lg:text-[34px]">“{quote}”</blockquote>
          <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <span className="flex items-center gap-4">
              {photo && <Image src={photo} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />}
              <span>
                <span className="block text-[17px] font-semibold text-black">{name}</span>
                <span className="block text-[14px] text-[#4b4f4a]">{role}</span>
              </span>
            </span>
            {sourceHref && (
              <a href={sourceHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[15px] font-semibold underline underline-offset-4">
                <LinkedInMark className="size-4" />
                {sourceLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** The closing call to action, the same on every case study. Only the words change. */
export function CaseStudyCTA({ headline, text }: { headline: string; text: string }) {
  return (
    <div className="pt-8 lg:pt-[60px]">
      <CaseCta label="Next step" quote={headline} by={text}>
        <Link href="/contact" className="btn-hover inline-flex h-[56px] items-center justify-center rounded-[80px] bg-lime px-9 text-black lg:h-[64px]">
          <span className="text-[16px] font-semibold">Book a Free Growth Check</span>
        </Link>
      </CaseCta>
    </div>
  );
}
