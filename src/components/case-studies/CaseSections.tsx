import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import MeshDriftBg from "@/components/ui/mesh-drift-bg";
import EditorialSlider from "@/components/EditorialSlider";
import HoverRevealCards from "@/components/ui/cards";
import EmbedFrame from "@/components/client-voices/EmbedFrame";
import TestimonialVideo from "@/components/case-studies/TestimonialVideo";
import { LABEL, PAD, CaseCta } from "@/components/case-studies/CaseParts";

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
    <section data-tour="hero" className="relative w-full overflow-hidden bg-black text-white">
      <MeshDriftBg tone="forest" />
      {/* Deeper black where the words sit, so the moving forest light stays behind the text and never under it */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/20 lg:bg-gradient-to-r lg:from-black/85 lg:via-black/50 lg:to-black/10" />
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
            <h1 data-reveal className="mt-4 font-display text-[clamp(46px,4.2vw,80px)] leading-[1.08] lg:text-[80px] tracking-[-0.01em]">{title}</h1>
            <p data-reveal data-reveal-delay="100" className="mt-5 max-w-[620px] text-[17px] leading-[27px] text-white/85 lg:text-[19px] lg:leading-[30px]">{text}</p>
            <div data-reveal data-reveal-delay="200" className="mt-8 flex flex-wrap gap-3">
              <ActionLink a={primary} className={btnWhite} />
              <ActionLink a={secondary} className={btnLime} />
            </div>
          </div>
          {/* The project picture as a still object in space: no frame, a fixed turn in depth and a soft natural shadow */}
          <div className="hero-3d">
            <div className="hero-3d-body">
              <span aria-hidden className="hero-3d-back" />
              <span className="hero-3d-face relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-black/40 lg:rounded-[22px]">
                <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * A fact sheet (who, where, what, with what) as the About page slider: one fact per slide, named tabs below.
 * A row can carry a third text: the fuller story behind the fact, shown under it.
 */
export function ProjectSnapshot({ rows, id }: { rows: ([string, string] | [string, string, string])[]; id?: string }) {
  return (
    <section id={id} data-tour="snapshot" className={`relative py-12 lg:py-[80px] ${PAD}`}>
      <p data-reveal className={LABEL}>Project snapshot</p>
      <div data-reveal data-reveal-delay="100" className="mt-10 lg:mt-12">
        <EditorialSlider
          label="Project snapshot"
          slides={rows.map(([k, v, more]) => ({ title: k, lines: more ? [v, more] : [v] }))}
        />
      </div>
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
    <section id={id} className={`relative scroll-mt-[90px] py-12 lg:py-[80px] ${PAD}`}>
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

/** Soft minimalist tones for the reveal cards: pink, blue, green, purple, yellow and peach */
const PASTELS = ["bg-[#fbe6ee]", "bg-[#e4eefb]", "bg-[#e6f3e2]", "bg-[#eee8fb]", "bg-[#fbf3d9]", "bg-[#fcebe0]"];

/**
 * Numbered cards in a grid, each with a title and a line, on soft pastel tones. The hovered card comes forward while
 * the rest step back (the hover reveal from components/ui/cards).
 */
export function FeatureGrid({
  id,
  label,
  title,
  items,
  columns = 3,
}: {
  id?: string;
  label: string;
  title: ReactNode;
  items: { title: string; text: string }[];
  columns?: 2 | 3;
}) {
  return (
    <section id={id} data-tour="built" className={`relative scroll-mt-[90px] py-12 lg:py-[80px] ${PAD}`}>
      <div className="max-w-[1000px]">
        <p data-reveal className={LABEL}>{label}</p>
        <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">{title}</h2>
      </div>
      <div data-reveal className="mt-10 lg:mt-14">
        <HoverRevealCards
          className={`gap-5 md:grid-cols-2 lg:gap-6 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
          cardClassName="rounded-[24px] p-7 lg:p-9"
          items={items.map((it, i) => ({
            id: it.title,
            title: it.title,
            subtitle: "",
            text: it.text,
            tone: PASTELS[i % PASTELS.length],
          }))}
        />
      </div>
    </section>
  );
}

/** Light green for the written words of a client, as on the Stallyckan page */
export const QUOTE_TONE = "bg-[#e6f3e2]";
/** The light cream edge around every client experience video */
const VIDEO_BORDER = "border-[#f1e7d3]";

/**
 * The client in their own words: what they wrote on a light green card at the left and their video at the right,
 * with the original post and the other client voices linked under it. The same on every case study.
 * Without a written quote the card carries a plain line about the video instead (never words the client did not say).
 */
export function ClientExperience({
  id,
  title,
  quote,
  note,
  name,
  role,
  photo,
  poster,
  video,
  original,
}: {
  id?: string;
  title: ReactNode;
  quote?: string;
  note?: string;
  name: string;
  role: string;
  /** The client photo, when there is one */
  photo?: string;
  /** Picture behind the play button when there is no client photo */
  poster?: string;
  /** A LinkedIn embed, or a video file played right here */
  video: { kind: "linkedin"; src: string; height: number } | { kind: "file"; src: string };
  original?: { href: string; label: string };
}) {
  return (
    <section id={id} data-tour="voice" className={`relative scroll-mt-[90px] py-12 lg:py-[80px] ${PAD}`}>
      <div className="max-w-[1000px]">
        <p data-reveal className={LABEL}>Client experience</p>
        <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">{title}</h2>
      </div>
      <div className="mt-10 grid items-start gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-[60px]">
        <figure data-reveal className={`rounded-[28px] p-7 lg:p-12 ${QUOTE_TONE}`}>
          {quote ? (
            <blockquote className="font-display text-[24px] italic leading-[1.3] text-black md:text-[28px] lg:text-[34px]">{quote}</blockquote>
          ) : (
            <p className="text-[18px] leading-[30px] text-[#2b2e2a] lg:text-[22px] lg:leading-[36px]">{note}</p>
          )}
          <figcaption className="mt-8 flex items-center gap-4">
            {photo && <Image src={photo} alt="" width={56} height={56} className="size-14 rounded-full object-cover object-[50%_20%]" />}
            <span>
              <span className="block text-[17px] font-semibold text-black">{name}</span>
              <span className="block text-[14px] text-[#4b4f4a]">{role}</span>
            </span>
          </figcaption>
        </figure>
        <div data-reveal data-reveal-delay="120">
          {/* The video sits in a light cream border */}
          <div data-video-frame className={`overflow-hidden rounded-[22px] border-[6px] ${VIDEO_BORDER} bg-[#f1e7d3]`}>
            {video.kind === "linkedin" ? (
              <EmbedFrame kind="video" src={video.src} height={video.height} title={`${name} video testimonial`} poster={photo ?? poster} posterAlt={name} />
            ) : (
              <TestimonialVideo src={video.src} poster={photo ?? poster ?? ""} name={name} />
            )}
          </div>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
            {original && (
              <a href={original.href} target="_blank" rel="noopener noreferrer" className="underline decoration-black/25 underline-offset-4 hover:decoration-black">
                {original.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <Link href="/client-voices" className="underline decoration-black/25 underline-offset-4 hover:decoration-black">
              More client voices
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/** The closing call to action, the same on every case study. Only the words change. */
export function CaseStudyCTA({ headline, text }: { headline: string; text: string }) {
  return (
    <div data-tour="next" className="pt-8 lg:pt-[60px]">
      <CaseCta label="Next step" quote={headline} by={text}>
        <Link href="/contact" data-growth-check className="btn-hover inline-flex h-[56px] items-center justify-center rounded-[80px] bg-lime px-9 text-black lg:h-[64px]">
          <span className="text-[16px] font-semibold">Book a Free Growth Check</span>
        </Link>
      </CaseCta>
    </div>
  );
}
