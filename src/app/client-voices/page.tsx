import type { Metadata } from "next";
import MeshDriftBg from "@/components/ui/mesh-drift-bg";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PAD } from "@/components/case-studies/CaseParts";
import { publishedVoices } from "@/data/client-voices";
import FeaturedShelf from "@/components/client-voices/FeaturedShelf";
import VoicesFeed from "@/components/client-voices/VoicesFeed";

const TITLE = "Client Voices | Webixus";
const DESCRIPTION = "Real words recommendations and experiences shared by the people and businesses we work with. Every one links to its original source.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
};

export default function ClientVoicesPage() {
  const all = publishedVoices();
  // Videos lead the shelf, then the written words, each in feed order
  const featured = [...all.filter((v) => v.featured && v.contentType === "video"), ...all.filter((v) => v.featured && v.contentType !== "video")];

  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Work" />

      {/* Hero: same background as the other inner pages, but short, so the content starts in the first screen */}
      <section data-tour="hero" className="relative w-full overflow-hidden bg-black text-white">
        <MeshDriftBg />
        <div className={`relative pb-14 pt-20 lg:pb-[72px] lg:pt-[110px] ${PAD}`}>
          <p data-reveal className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lime lg:text-[14px]">
            Client Voices
          </p>
          <h1 data-reveal data-reveal-delay="100" className="mt-4 max-w-[900px] font-display lg:max-w-[1150px] text-[clamp(50px,4.2vw,80px)] leading-[1.1] lg:text-[80px] tracking-[-0.01em]">
            Good work deserves to be heard.
          </h1>
          <p data-reveal data-reveal-delay="200" className="mt-5 max-w-[640px] text-[17px] leading-[27px] text-white/85 lg:text-[19px] lg:leading-[30px]">
            Real words recommendations and experiences shared by the people and businesses we work with.
          </p>
          <div data-reveal data-reveal-delay="300" className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] text-white/70">
            <span>Real clients. Real experiences. Original sources.</span>
            <a href="#voices" className="inline-flex items-center gap-2 font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              Read what they said
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Everything between the hero and the footer: a calm, light page in the shape of a feed */}
      <div className="bg-[#F7F7F5] text-[#141414]">
        {featured.length > 0 && (
          <section data-tour="featured" id="voices" aria-label="Featured" className={`scroll-mt-[100px] pt-14 lg:pt-[96px] ${PAD}`}>
            <FeaturedShelf items={featured} />
          </section>
        )}

        <section data-tour="all" id={featured.length ? "feed" : "voices"} aria-label="All client voices" className={`relative scroll-mt-[100px] pb-20 pt-16 lg:pb-[120px] lg:pt-[104px] ${PAD}`}>
          <VoicesFeed items={all} />

          <div data-reveal className="mx-auto mt-16 flex max-w-[680px] flex-col items-start gap-5 rounded-[20px] border border-[#E5E5E0] bg-white p-7 sm:flex-row sm:items-center sm:justify-between lg:mt-20 lg:p-8">
            <div>
              <p className="font-display text-[24px] leading-[1.2] lg:text-[28px]">Your project could be the next story</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#6B6B66]">Tell us what you want to build and we will take it from there.</p>
            </div>
            <Link href="/contact" data-growth-check className="btn-hover bg-black inline-flex h-12 shrink-0 items-center rounded-full px-6 text-[15px] font-semibold text-white">
              Book a Free Growth Check
            </Link>
          </div>
        </section>
      </div>

      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
