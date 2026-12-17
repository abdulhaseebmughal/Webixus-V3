import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VOICES } from "@/data/client-voices";
import ChapterPill from "@/components/about/ChapterPill";

/**
 * About chapter 06: proof in one grid, two confirmed results and four clients in their own words.
 *
 * Every quote is taken word for word from its approved entry in src/data/client-voices.ts: whole sentences, in their
 * order, never edited. Only clients already shown on the site, never a client who asked not to be named.
 */

/** Whole sentences from..to (inclusive) of a client's quote, exactly as published */
function sentences(id: string, from: number, to: number) {
  const v = VOICES.find((x) => x.id === id && x.approvedForPublication);
  const all = v?.quote?.split(/(?<=\.)\s+/) ?? [];
  return all.slice(from, to + 1).join(" ");
}

type Quote = {
  id: string;
  from: number;
  to: number;
  name: string;
  role: string;
  photo?: string;
  initials: string;
  tint: string;
  link: { label: string; href: string };
  wide?: boolean;
};

const QUOTES: Record<string, Quote> = {
  jeanette: {
    id: "stallyckan-written-review",
    from: 0,
    to: 1,
    name: "Jeanette Kobilsek",
    role: "Founder of Stallyckan i Mark",
    photo: "/Offers%20images/web%20solution/jenne.jpg",
    initials: "JK",
    tint: "#e7efdd",
    link: { label: "Read her story", href: "/case-studies/stallyckan" },
    wide: true,
  },
  artem: {
    id: "artem-recommendation",
    from: 2,
    to: 3,
    name: "Artem Solomakin",
    role: "Operational Controller of SWAGG Consulting",
    initials: "AS",
    tint: "#e3eaf2",
    link: { label: "More client voices", href: "/client-voices" },
    wide: true,
  },
  lisa: {
    id: "lisa-recommendation",
    from: 0,
    to: 1,
    name: "Lisa Sjöström",
    role: "Coach and author",
    photo: "/clinet%20voice/lisa.jpg",
    initials: "LS",
    tint: "#ebe7f6",
    link: { label: "More client voices", href: "/client-voices" },
  },
  tabiri: {
    id: "tabiri-review",
    from: 0,
    to: 2,
    name: "Tabiri Augustus",
    role: "AI Learning Strategist",
    initials: "TA",
    tint: "#e2efeb",
    link: { label: "Read his story", href: "/case-studies/tabiri-augustus" },
  },
};

const STATS = [
  {
    big: "1st",
    label: "On ChatGPT and Google AI",
    text: "Stallyckan i Mark comes up first on ChatGPT and Google AI.",
    who: "Stallyckan i Mark",
    href: "/case-studies/stallyckan",
  },
  {
    big: "2025",
    label: "Official Digital Partner",
    text: "Since July 2025. A long term technical partnership and not a one time project.",
    who: "Stallyckan i Mark",
    href: "/case-studies/stallyckan",
  },
] as const;

function QuoteMark() {
  return (
    <svg viewBox="0 0 32 24" aria-hidden className="h-6 w-8 text-lime">
      <path fill="currentColor" d="M0 24V14.4C0 6.4 4.3 1.6 12.2 0l1.4 3.3C9.4 4.6 7.3 7.3 7 11h6.4v13H0Zm18.4 0V14.4C18.4 6.4 22.7 1.6 30.6 0L32 3.3c-4.2 1.3-6.3 4-6.6 7.7h6.4v13H18.4Z" />
    </svg>
  );
}

function QuoteCard({ q, delay = 0 }: { q: Quote; delay?: number }) {
  const text = sentences(q.id, q.from, q.to);
  if (!text) return null;
  return (
    <figure data-reveal data-reveal-delay={delay} className={`flex flex-col rounded-[24px] bg-white p-7 text-black lg:p-9 ${q.wide ? "lg:col-span-2" : ""}`}>
      <QuoteMark />
      <blockquote className={`mt-5 flex-1 text-[18px] leading-[29px] text-[#191a16] ${q.wide ? "lg:text-[22px] lg:leading-[34px]" : ""}`}>{text}</blockquote>
      <figcaption className="mt-7 flex items-center justify-between gap-4 border-t border-black/10 pt-5">
        <span className="flex items-center gap-3.5">
          <span className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full text-[15px] font-semibold" style={{ backgroundColor: q.tint }}>
            {q.photo ? <Image src={q.photo} alt="" fill sizes="48px" className="object-cover" /> : q.initials}
          </span>
          <span>
            <span className="block text-[16px] font-semibold leading-5">{q.name}</span>
            <span className="mt-1 block text-[14px] leading-5 text-black/55">{q.role}</span>
          </span>
        </span>
        <Link href={q.link.href} className="group inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-black/70 transition-colors hover:text-black">
          <span className="hidden sm:inline">{q.link.label}</span>
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-label={q.link.label} />
        </Link>
      </figcaption>
    </figure>
  );
}

function StatCard({ s, delay = 0 }: { s: (typeof STATS)[number]; delay?: number }) {
  return (
    <Link
      href={s.href}
      data-reveal
      data-reveal-delay={delay}
      className="group flex flex-col rounded-[24px] bg-cream p-7 text-black transition-transform duration-300 hover:-translate-y-1 lg:p-9"
    >
      <p className="font-display text-[72px] leading-none tracking-[-0.03em] lg:text-[88px]">{s.big}</p>
      <p className="mt-5 text-[14px] font-semibold uppercase tracking-[0.14em] text-[#5d7f45]">{s.label}</p>
      <p className="mt-3 flex-1 text-[17px] leading-[27px] text-[#191a16]">{s.text}</p>
      <span className="mt-7 flex items-center justify-between border-t border-black/10 pt-5 text-[15px] font-semibold">
        {s.who}
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

export default function AboutProof() {
  return (
    <section data-tour="proof" id="proof" className="relative w-full scroll-mt-24 rounded-[50px] bg-black px-6 py-20 text-white lg:px-[200px] lg:py-[140px]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div>
          <ChapterPill id="proof" />
          <h2 data-reveal data-reveal-delay="100" className="mt-8 max-w-[760px] font-display text-[clamp(34px,2.9vw,56px)] leading-[1.1] tracking-[-0.03em] lg:text-[56px]">
            Real People. Real Words.
          </h2>
        </div>
        <p data-reveal data-reveal-delay="200" className="max-w-[480px] text-[18px] leading-[30px] text-white/70">
          Two results we can show and four clients in their own words. Every quote is word for word.
        </p>
      </div>

      <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        <StatCard s={STATS[0]} />
        <QuoteCard q={QUOTES.jeanette} delay={100} />
        <QuoteCard q={QUOTES.artem} />
        <StatCard s={STATS[1]} delay={100} />
        <QuoteCard q={QUOTES.lisa} />
        <QuoteCard q={QUOTES.tabiri} delay={100} />

        {/* Where to read more */}
        <div data-reveal data-reveal-delay="200" className="flex flex-col rounded-[24px] bg-lime p-7 text-black lg:p-9">
          <p className="font-serif text-[30px] font-medium leading-[38px] tracking-[-0.012em]">Want the full stories?</p>
          <p className="mt-3 flex-1 text-[17px] leading-[27px] text-black/75">
            Read what each client wanted and what stood in the way and what we built. Or hear every client in their own words.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/case-studies" className="btn-hover inline-flex h-[46px] items-center rounded-[80px] bg-black px-6 text-[15px] font-semibold text-white">
              Case Studies
            </Link>
            <Link href="/client-voices" className="btn-hover inline-flex h-[46px] items-center rounded-[80px] bg-white px-6 text-[15px] font-semibold text-black">
              Client Voices
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
