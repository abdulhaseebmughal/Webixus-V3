import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { VOICES } from "@/data/client-voices";
import ReviewMarquee from "@/components/ReviewMarquee";
import { ReviewCard, type Review } from "@/components/ClientStories";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";

/**
 * About: has it worked for someone like me. The same moving row of review cards as Client Stories on the home page,
 * with its own four clients (two of them not on the home page) and shorter words.
 *
 * Every quote is taken word for word from its approved entry in src/data/client-voices.ts: whole sentences, in their
 * order, never edited. Only clients already shown on the site, never a client who asked not to be named.
 * A video button only for the videos the home page already shows.
 */

/** Whole sentences from..to (inclusive) of a client's quote, exactly as published */
function sentences(id: string, from: number, to: number) {
  const v = VOICES.find((x) => x.id === id && x.approvedForPublication);
  const all = v?.quote?.split(/(?<=\.)\s+/) ?? [];
  return all.slice(from, to + 1).join(" ");
}

/** The client's own video from Client Voices, found by its entry id */
const videoOf = (id: string) => VOICES.find((v) => v.id === id && v.mediaType === "video" && v.approvedForPublication)?.mediaUrl;

const IMG = "/Offers%20images/web%20solution";

const REVIEWS: Review[] = [
  {
    quote: sentences("stallyckan-written-review", 0, 1),
    name: "Jeanette Kobilsek",
    role: "Founder · Stallyckan i Mark",
    avatar: `${IMG}/jenne.jpg`,
    video: videoOf("stallyckan-video-review"),
    theme: { card: "bg-black", text: "text-white", name: "text-white font-semibold", role: "text-white/60", icon: "quote-light.svg", bg: "card1-bg.jpg" },
  },
  {
    quote: sentences("artem-recommendation", 2, 3),
    name: "Artem Solomakin",
    role: "Operational Controller · SWAGG Consulting",
    avatar: "/clinet%20voice/artem.jpg",
    theme: { card: "bg-cream", text: "text-[#111616]", name: "text-[#111616] font-semibold", role: "text-[#576739]", icon: "quote-dark-a.svg" },
  },
  {
    quote: sentences("lisa-recommendation", 0, 3),
    name: "Lisa Sjöström",
    role: "Coach and author",
    avatar: "/clinet%20voice/lisa.jpg",
    theme: { card: "bg-[#f0f1fe]", text: "text-[#111616]", name: "text-[#111616] font-semibold", role: "text-[#576739]", icon: "quote-dark-b.svg" },
  },
  {
    quote: sentences("tabiri-review", 0, 2),
    name: "Tabiri Augustus",
    role: "AI Learning Strategist · UENR Ghana",
    avatar: `${IMG}/tabiri.jpg`,
    video: videoOf("tabiri-video"),
    rating: "5.0",
    theme: { card: "bg-[#f1f8de]", text: "text-[#080d0d]", name: "text-[#080d0d] font-semibold", role: "text-[#6f7781]", icon: "quote-dark-a.svg" },
  },
].filter((r) => r.quote);

export default function AboutResults() {
  return (
    <section data-tour="proof" id="results" className="relative w-full scroll-mt-24 overflow-hidden bg-white py-16 lg:pb-[118px] lg:pt-[120px]">
      {/* Header: eyebrow and heading on the left, the partnership line and the one link on the right, bottoms aligned */}
      <div className="px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,640px)] lg:items-end lg:gap-[100px] lg:px-[200px]">
        <div>
          <Eyebrow>Results</Eyebrow>
          <h2 data-reveal data-reveal-delay="100" className={`mt-5 ${H2}`}>
            Results and What Clients Say
          </h2>
        </div>
        <div data-reveal data-reveal-delay="200" className="mt-5 lg:mt-0">
          <p className="max-w-[60ch] text-[18px] leading-[30px] text-black/70">
            Official Digital Partner of Stallyckan i Mark since July 2025. A long term partnership and not a one time project.
          </p>
          <Link
            href="/case-studies"
            className="mt-4 inline-flex items-center gap-1.5 text-[17px] font-semibold text-black underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-black"
          >
            Read the case studies
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      {/* One review after another in a steady, endless row (the second copy makes the loop seamless) */}
      <div className="mt-8 lg:mt-[60px]">
        <ReviewMarquee>
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="review-copy flex shrink-0 gap-12 pr-12 lg:gap-[72px] lg:pr-[72px]">
              {REVIEWS.map((r) => (
                <ReviewCard key={r.name} r={r} copy={copy} />
              ))}
            </div>
          ))}
        </ReviewMarquee>
      </div>
    </section>
  );
}
