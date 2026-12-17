import { VOICES } from "@/data/client-voices";
import { FEATURED_CASE } from "@/data/about";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";
import QuoteSlider, { type Slide } from "@/components/about/QuoteSlider";

/**
 * About: has it worked for someone like me. One client quote at a time, large, with the client photo beside it
 * (QuoteSlider). A plain white section, so it never looks like the lime band that follows.
 *
 * Every quote is taken word for word from its approved entry in src/data/client-voices.ts: whole sentences, in their
 * order, never edited. The large part is the first sentence(s) and the small part the sentences right after them.
 * Only clients already shown on the site, never a client who asked not to be named.
 */

/** Whole sentences from..to (inclusive) of a client's quote, exactly as published */
function sentences(id: string, from: number, to: number) {
  const v = VOICES.find((x) => x.id === id && x.approvedForPublication);
  const all = v?.quote?.split(/(?<=\.)\s+/) ?? [];
  return all.slice(from, to + 1).join(" ");
}

const QUOTES = [
  {
    id: "stallyckan-written-review",
    big: [0, 0],
    rest: [1, 1],
    name: "Jeanette Kobilsek",
    role: "Founder of Stallyckan i Mark",
    photo: "/Offers%20images/web%20solution/jenne.jpg",
    initials: "JK",
    note: FEATURED_CASE.line,
  },
  {
    id: "artem-recommendation",
    big: [2, 2],
    rest: [3, 3],
    name: "Artem Solomakin",
    role: "Operational Controller of SWAGG Consulting",
    photo: "/clinet%20voice/artem.jpg",
    initials: "AS",
  },
  {
    id: "lisa-recommendation",
    big: [0, 0],
    rest: [1, 1],
    name: "Lisa Sjöström",
    role: "Coach and author",
    photo: "/clinet%20voice/lisa.jpg",
    initials: "LS",
  },
  {
    id: "tabiri-review",
    big: [0, 0],
    rest: [1, 2],
    name: "Tabiri Augustus",
    role: "AI Learning Strategist",
    photo: "/Offers%20images/web%20solution/tabiri.jpg",
    initials: "TA",
  },
] as const;

export default function AboutResults() {
  const slides: Slide[] = QUOTES.map((q) => ({
    id: q.id,
    big: sentences(q.id, q.big[0], q.big[1]),
    rest: sentences(q.id, q.rest[0], q.rest[1]),
    name: q.name,
    role: q.role,
    photo: "photo" in q ? q.photo : undefined,
    initials: q.initials,
    note: "note" in q ? q.note : undefined,
  })).filter((s) => s.big);

  return (
    <section data-tour="proof" id="results" className="w-full scroll-mt-24 bg-white px-6 py-16 lg:px-[200px] lg:py-[120px]">
      <Eyebrow>Results</Eyebrow>
      <h2 data-reveal data-reveal-delay="100" className={`mt-5 ${H2}`}>
        Results and What Clients Say
      </h2>
      <div data-reveal data-reveal-delay="200" className="mt-12 lg:mt-16">
        <QuoteSlider slides={slides} />
      </div>
    </section>
  );
}
