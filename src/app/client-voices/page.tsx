import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CaseCta, PAD, LABEL, TINT } from "@/components/case-studies/CaseParts";
import { publishedVoices } from "@/data/client-voices";
import VoicesFeed from "@/components/client-voices/VoicesFeed";
import EmbedFrame from "@/components/client-voices/EmbedFrame";
import { VoiceByline, VoiceLinks } from "@/components/client-voices/VoiceCard";

const TITLE = "Client Voices | Webixus";
const DESCRIPTION = "Real words, recommendations and experiences shared by the people and businesses we work with. Every one links to its original source.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
};

export default function ClientVoicesPage() {
  const all = publishedVoices();
  const featured = all.find((v) => v.featured) ?? null;
  // The featured client's written words sit inside the featured block, so they are not repeated in the feed.
  const featuredWords = featured ? all.find((v) => v.id !== featured.id && v.clientName === featured.clientName && v.quote && v.contentType === "review") : undefined;
  const feed = all.filter((v) => v.id !== featured?.id && v.id !== featuredWords?.id);

  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Work" />

      {/* Hero: same background as the other inner pages, but short, so the content starts in the first screen */}
      <section className="relative w-full overflow-hidden bg-black text-white">
        <Image src="/assets/hero/inner-bg.png" alt="" fill priority sizes="1920px" className="object-cover" />
        <div className="absolute inset-0 bg-[#8bc43d] mix-blend-hue" />
        <div className={`relative pb-14 pt-20 lg:pb-[72px] lg:pt-[110px] ${PAD}`}>
          <p data-reveal className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lime lg:text-[14px]">
            Client Voices
          </p>
          <h1 data-reveal data-reveal-delay="100" className="mt-4 max-w-[900px] font-display text-[clamp(40px,3.33vw,64px)] leading-[1.1] tracking-[-0.01em]">
            Good work deserves to be heard.
          </h1>
          <p data-reveal data-reveal-delay="200" className="mt-5 max-w-[640px] text-[17px] leading-[27px] text-white/85 lg:text-[19px] lg:leading-[30px]">
            Real words, recommendations and experiences shared by the people and businesses we work with.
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

      {/* Featured client experience */}
      {featured && (
        <section id="voices" className={`scroll-mt-[100px] pb-14 pt-12 lg:pb-[80px] lg:pt-[80px] ${PAD}`}>
          <p className={LABEL}>Featured client experience</p>
          <div className="mt-6 grid items-start gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-[60px]">
            <div className={`rounded-[28px] p-7 lg:p-12 ${TINT.green}`} data-reveal>
              <VoiceByline v={featured} size="lg" />
              <h2 className="mt-8 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black lg:text-[48px]">Don&apos;t just take our word for it. Hear Jeanette&apos;s.</h2>
              {featuredWords?.quote && (
                <blockquote className="mt-6 text-[17px] italic leading-[28px] text-[#2b2e2a] lg:text-[20px] lg:leading-[32px]">“{featuredWords.quote}”</blockquote>
              )}
              <div className="mt-8">
                <VoiceLinks v={featured} />
              </div>
            </div>
            <div data-reveal data-reveal-delay="120">
              {featured.mediaUrl && (
                <EmbedFrame kind="video" src={featured.mediaUrl} height={featured.embedHeight ?? 675} title={`${featured.clientName} video review`} poster={featured.profileImage} posterAlt={featured.clientName} />
              )}
              <p className="mt-3 text-[13px] text-[#5f645e]">Plays from LinkedIn when you press play. If it does not load, use the original link.</p>
            </div>
          </div>
        </section>
      )}

      {/* Latest updates */}
      <section id={featured ? undefined : "voices"} className={`pb-16 lg:pb-[120px] ${PAD}`}>
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
          <h2 data-reveal className="font-display text-[34px] leading-[1.1] tracking-[-0.02em] lg:text-[52px]">Latest client updates</h2>
          <p data-reveal className="max-w-[420px] text-[15px] leading-[24px] text-[#5f645e]">
            Newest first. Each one is published with the client&apos;s permission and links back to where it first appeared.
          </p>
        </div>
        <VoicesFeed items={feed} />
      </section>

      <CaseCta label="Next step" quote="Let's create something worth talking about." by="Your next project could be the next success story. Let's explore what we can build together.">
        <Link href="/contact" className="btn-hover inline-flex h-[56px] items-center justify-center rounded-[80px] bg-lime px-9 text-[16px] font-semibold text-black lg:h-[64px]">
          Book a Free Growth Check
        </Link>
      </CaseCta>

      <div className="h-16 lg:h-[100px]" />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
