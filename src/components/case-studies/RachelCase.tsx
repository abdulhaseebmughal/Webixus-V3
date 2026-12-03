import Image from "next/image";
import Link from "next/link";
import { MessageCircle, PenLine, Search, ShoppingBag, Smartphone, Star, Zap } from "lucide-react";
import CountUp from "@/components/CountUp";
import { CaseNav, LABEL, LinkedInMark, PAD, TINT } from "@/components/case-studies/CaseParts";
import { CaseStudyCTA, CaseStudyHero, FeatureGrid, Narrative, ProjectShowcase, ProjectSnapshot } from "@/components/case-studies/CaseSections";
import EmbedFrame from "@/components/client-voices/EmbedFrame";

const IMG = "/Offers%20images/web%20solution";
const SITE = "https://sweet-haven-bakery-wine.vercel.app/";
const PROFILE = "https://www.linkedin.com/in/rachel-edionwele-401323347/";
const VIDEO = "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7478435192387428352?collapsed=1";
const VIDEO_ORIGINAL = "https://www.linkedin.com/feed/update/urn:li:ugcPost:7478435192387428352/";
const POST = "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7462401355882782721?collapsed=1";
const POST_ORIGINAL = "https://www.linkedin.com/feed/update/urn:li:ugcPost:7462401355882782721/";

const icon = "size-5";
const BUILT = [
  { icon: <ShoppingBag className={icon} />, title: "E-Commerce Store", text: "Full catalog, clean checkout, smooth order flow. A visitor who wants to buy should never have to ask how." },
  { icon: <Smartphone className={icon} />, title: "Mobile First Design", text: "70% of food buyers browse on phones. Every detail was designed for mobile before anything else." },
  { icon: <PenLine className={icon} />, title: "Warm Brand Identity", text: "Visuals that feel like the bakery itself, wholesome and inviting before a single word is read." },
  { icon: <Search className={icon} />, title: "SEO Foundation", text: "Structured pages and metadata so search engines can find, understand, and rank the bakery." },
  { icon: <Zap className={icon} />, title: "Fast Performance", text: "Optimised images and modern architecture. Fast sites keep visitors; slow ones lose them." },
  { icon: <MessageCircle className={icon} />, title: "WhatsApp Integration", text: "A direct order link on every product page. In Ghana, customers order via WhatsApp, now in one tap." },
];

/** Results & Testimonial Story: the challenge, what was built, and the client's own voice. */
export default function RachelCase() {
  return (
    <>
      {/* 1. Hero */}
      <CaseStudyHero
        crumb="Rachel Edionwele"
        tag="Client Story · Ghana"
        title="From Invisible to Found Online."
        text="A bakery founder with real products, loyal customers and a name almost nobody outside her circle knew. We built Wholesome Bliss Bakery a complete online home so the right people could finally find her."
        primary={{ label: "Visit the website", href: SITE, external: true }}
        secondary={{ label: "Discuss a similar project", href: "/contact" }}
        image={`${IMG}/rech.jpeg`}
        imageAlt="The Wholesome Bliss Bakery website shown on a laptop"
      />

      {/* 2. Project snapshot */}
      <ProjectSnapshot
        rows={[
          ["Business", "Wholesome Bliss Bakery"],
          ["Founder", "Rachel Edionwele, Skills & Entrepreneurship Advocate"],
          ["Location", "Ghana"],
          ["Industry", "Bakery"],
          ["Services delivered", "E-commerce website, brand identity, SEO, performance"],
          ["Ordering", "WhatsApp, on every product page"],
        ]}
      />

      {/* 3. The challenge */}
      <Narrative
        label="The challenge"
        title={
          <>
            Talented. Passionate. <span className="italic text-[#4b4f4a]">Invisible.</span>
          </>
        }
        paragraphs={[
          "Rachel baked every morning before the city woke up. Her products were real, her customers loved what she made. But her business only existed inside a circle of people who already knew her name.",
          "If a stranger searches for what you make and your name does not appear, for them you simply do not exist. Talent is not the issue. Visibility is.",
          "Rachel was not invisible because her work was not good enough. She was invisible because nobody knew where to look.",
        ]}
      />

      {/* 4. Evidence */}
      <section className={`py-12 lg:py-[80px] ${PAD}`}>
        <p data-reveal className={LABEL}>Evidence</p>
        <div data-reveal className="mt-6 flex flex-col gap-4 rounded-[28px] bg-black p-8 text-white sm:flex-row sm:items-center sm:gap-10 lg:p-12">
          <p className="font-display text-[72px] leading-none lg:text-[110px] [font-variant-numeric:lining-nums]">
            <CountUp value="136" />
          </p>
          <div>
            <p className="text-[18px] font-semibold lg:text-[22px]">reactions on a single LinkedIn post.</p>
            <p className="mt-2 text-[15px] leading-[24px] text-white/65 lg:text-[17px]">
              Rachel wrote it about the lesson she learned after we built her website, not about her baked goods. It measures reach, not orders.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Our approach */}
      <Narrative
        label="Our approach"
        title="Built around how her customers actually buy."
        paragraphs={[
          "In Ghana, customers order via WhatsApp. So every product page carries a direct order link, and ordering takes one tap.",
          "A visitor who wants to buy should never have to ask how: a full catalog, a clean checkout and a smooth order flow, designed for phones before anything else.",
          "Warm visuals that feel like the bakery itself, with structured pages so search engines can find, understand and rank it.",
        ]}
      />

      {/* 6. What we built */}
      <FeatureGrid label="What we built" title={<>A complete online presence, <span className="italic text-[#4b4f4a]">built to convert while she bakes.</span></>} items={BUILT} />

      {/* 7. The finished website */}
      <ProjectShowcase
        label="The finished website"
        title="From a circle of people who knew her to a site anyone can find."
        src={`${IMG}/rech.jpeg`}
        alt="The Wholesome Bliss Bakery website"
        caption="Wholesome Bliss Bakery's online store, as delivered."
        href={SITE}
        tint={TINT.sand}
      />

      {/* 8. Client testimonial */}
      <section className={`py-12 lg:py-[80px] ${PAD}`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-[70px]">
          <div data-reveal className={`rounded-[28px] p-7 lg:sticky lg:top-[130px] lg:p-12 ${TINT.green}`}>
            <p className={LABEL}>Client testimonial</p>
            <h2 className="mt-4 font-display text-[34px] leading-[1.1] text-black lg:mt-6 lg:text-[52px]">Hear it from Rachel herself.</h2>
            <p className="mt-4 text-[17px] leading-[28px] text-[#4b4f4a] lg:text-[20px]">Unsolicited. Unscripted. Her words.</p>
            <div className="mt-8 flex items-center gap-4">
              <Image src={`${IMG}/rach.jpg`} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
              <div>
                <p className="text-[17px] font-semibold text-black">Rachel Edionwele</p>
                <p className="text-[14px] text-[#4b4f4a]">Founder, Wholesome Bliss Bakery</p>
              </div>
            </div>
          </div>
          <div data-reveal data-reveal-delay="120">
            <EmbedFrame kind="video" src={VIDEO} height={875} title="Rachel Edionwele video testimonial" poster={`${IMG}/rach.jpg`} posterAlt="Rachel Edionwele" />
            <p className="mt-4 text-[15px] font-semibold">
              <a href={VIDEO_ORIGINAL} target="_blank" rel="noopener noreferrer" className="underline decoration-black/25 underline-offset-4 hover:decoration-black">
                View the original post on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 9. In her own words */}
      <section className={`py-12 lg:py-[80px] ${PAD}`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-[70px]">
          <div className="lg:sticky lg:top-[130px]">
            <p data-reveal className={LABEL}>In her own words</p>
            <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black lg:mt-6 lg:text-[52px]">
              She did not write about her baked goods. She wrote about <span className="italic text-[#4b4f4a]">what finally changed.</span>
            </h2>
            <blockquote data-reveal className="mt-8 font-display text-[22px] italic leading-[1.35] text-black lg:text-[28px]">
              “Your business should communicate its value clearly even when you are not physically present to explain it yourself.”
            </blockquote>
          </div>
          <div data-reveal data-reveal-delay="120" className="rounded-[28px] border border-border bg-white p-6 lg:p-10">
            <p className="text-[15px] text-[#4b4f4a]">Rachel&apos;s LinkedIn post</p>
            <div className="mt-4">
              <EmbedFrame kind="post" src={POST} height={628} title="Rachel Edionwele LinkedIn post" />
            </div>
            <p className="mt-5 text-[15px] font-semibold">
              <a href={POST_ORIGINAL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline decoration-black/25 underline-offset-4 hover:decoration-black">
                <LinkedInMark className="size-4" />
                View original post<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 10. Recommendation: the whole card opens Rachel's LinkedIn profile */}
      <section className={`py-12 lg:py-[80px] ${PAD}`}>
        <p data-reveal className={LABEL}>Recommendation</p>
        <h2 data-reveal data-reveal-delay="100" className="mt-4 max-w-[1000px] font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black lg:mt-6 lg:text-[52px]">
          She did not have to write this. <span className="italic text-[#4b4f4a]">She chose to.</span>
        </h2>
        <Link
          href={PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          className="case-card mt-10 block max-w-[1000px] overflow-hidden rounded-[28px] border border-border bg-white lg:mt-14"
        >
          <div className="p-7 lg:p-12">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <Image src={`${IMG}/rach.jpg`} alt="Rachel Edionwele" width={64} height={64} className="size-14 rounded-full object-cover lg:size-16" />
                <div>
                  <p className="text-[17px] font-semibold text-black lg:text-[19px]">Rachel Edionwele</p>
                  <p className="text-[14px] text-[#5f645e] lg:text-[15px]">Skills &amp; Entrepreneurship Advocate · Bakery Founder</p>
                  <p className="text-[13px] text-[#8a8f88]">April 2026 · Managed Abdul directly</p>
                </div>
              </div>
              <LinkedInMark className="size-6 shrink-0" />
            </div>
            <div className="mt-6 flex items-center gap-2" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-black text-black" />
              ))}
              <span className="ml-1 text-[14px] text-[#5f645e]">5.0 / 5</span>
            </div>
            <div className="mt-6 flex flex-col gap-5 text-[17px] leading-[28px] text-[#2b2e2a] lg:text-[19px] lg:leading-[32px]">
              <p>
                “I had the pleasure of working with Abdul Haseeb, who designed my business website, and I can confidently say the
                experience exceeded my expectations.
              </p>
              <p>
                From the very beginning, Abdul Haseeb demonstrated a clear understanding of my vision and translated it into a clean,
                professional, and user-friendly website. His attention to detail, creativity, and ability to communicate effectively
                made the entire process smooth and stress-free.
              </p>
              <p className="font-semibold text-black">
                If you are looking for someone reliable, skilled, and easy to work with for your website, I highly recommend Abdul
                Haseeb.”
              </p>
            </div>
            <p className="mt-6 flex items-center gap-2 text-[15px] font-semibold text-black underline underline-offset-4">
              <LinkedInMark className="size-4" />
              View on LinkedIn
            </p>
          </div>
        </Link>
      </section>

      {/* 11. CTA and navigation */}
      <CaseStudyCTA headline="Ready to give your business a stronger digital presence?" text="If Rachel's story felt familiar, you are exactly who we build for." />
      <CaseNav slug="rachel-edionwele" related={[{ label: "Web Solutions", href: "/services/web-solutions" }, { label: "Client Voices", href: "/client-voices" }]} />
    </>
  );
}
