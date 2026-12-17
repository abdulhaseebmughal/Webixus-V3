import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VOICES } from "@/data/client-voices";
import { FEATURED_CASE } from "@/data/about";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";

/**
 * About: has it worked for someone like me. One featured case on the left (Stallyckan i Mark with Jeanette's words)
 * and three short quotes on the right. One link only.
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

const FEATURED = {
  id: "stallyckan-written-review",
  from: 0,
  to: 1,
  name: "Jeanette Kobilsek",
  role: "Founder of Stallyckan i Mark",
  photo: "/Offers%20images/web%20solution/jenne.jpg",
};

const SIDE = [
  { id: "artem-recommendation", from: 2, to: 3, name: "Artem Solomakin", role: "Operational Controller of SWAGG Consulting" },
  { id: "lisa-recommendation", from: 0, to: 1, name: "Lisa Sjöström", role: "Coach and author" },
  { id: "tabiri-review", from: 0, to: 2, name: "Tabiri Augustus", role: "AI Learning Strategist" },
];

export default function AboutResults() {
  const featured = sentences(FEATURED.id, FEATURED.from, FEATURED.to);
  return (
    <section data-tour="proof" id="results" className="w-full scroll-mt-24 bg-white px-6 py-16 lg:px-[200px] lg:py-[120px]">
      <Eyebrow>Results</Eyebrow>
      <h2 data-reveal data-reveal-delay="100" className={`mt-5 ${H2}`}>
        Results and What Clients Say
      </h2>

      <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-[80px]">
        {/* The featured case */}
        <article data-reveal className="flex flex-col rounded-[28px] bg-cream p-7 lg:p-12">
          <p className="font-serif text-[30px] font-medium leading-[36px] tracking-[-0.012em] lg:text-[40px] lg:leading-[48px]">{FEATURED_CASE.client}</p>
          <p className="mt-3 max-w-[60ch] text-[17px] leading-[27px] text-black/70 lg:text-[18px] lg:leading-[29px]">{FEATURED_CASE.line}</p>
          {FEATURED_CASE.result && <p className="mt-3 text-[17px] font-semibold leading-[27px] lg:text-[18px]">{FEATURED_CASE.result}</p>}
          {featured && (
            <figure className="mt-auto pt-10">
              <blockquote className="text-[20px] leading-[32px] text-[#191a16] lg:text-[24px] lg:leading-[38px]">{featured}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3.5">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-full">
                  <Image src={FEATURED.photo} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span>
                  <span className="block text-[16px] font-semibold leading-5">{FEATURED.name}</span>
                  <span className="mt-1 block text-[14px] leading-5 text-black/55">{FEATURED.role}</span>
                </span>
              </figcaption>
            </figure>
          )}
        </article>

        {/* Three short quotes in the same plain style */}
        <ul className="flex flex-col gap-10 lg:gap-12 lg:py-4">
          {SIDE.map((q, i) => {
            const text = sentences(q.id, q.from, q.to);
            if (!text) return null;
            return (
              <li key={q.id} data-reveal data-reveal-delay={i * 100}>
                <figure>
                  <blockquote className="max-w-[60ch] text-[17px] leading-[28px] text-[#191a16] lg:text-[18px] lg:leading-[30px]">{text}</blockquote>
                  <figcaption className="mt-3">
                    <span className="block text-[16px] font-semibold leading-6">{q.name}</span>
                    <span className="block text-[14px] leading-5 text-black/55">{q.role}</span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>

      <Link
        href="/case-studies"
        data-reveal
        className="mt-12 inline-flex items-center gap-1.5 text-[17px] font-semibold text-black underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-black"
      >
        Read the case studies
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}
