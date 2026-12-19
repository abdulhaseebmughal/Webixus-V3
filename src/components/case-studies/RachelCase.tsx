import Image from "next/image";
import Link from "next/link";
import { Star } from "@/components/icons";
import CountUp from "@/components/CountUp";
import { CaseNav, LABEL, LinkedInMark, PAD } from "@/components/case-studies/CaseParts";
import { CaseStudyCTA, CaseStudyHero, FeatureGrid, ProjectSnapshot, QUOTE_TONE } from "@/components/case-studies/CaseSections";
import CaseStory from "@/components/case-studies/CaseStory";
import { CASE_STORIES, RACHEL } from "@/data/project-cases";
import EmbedFrame from "@/components/client-voices/EmbedFrame";

const IMG = "/Offers%20images/web%20solution";
const SITE = "https://sweet-haven-bakery-wine.vercel.app/";
const PROFILE = "https://www.linkedin.com/in/rachel-edionwele-401323347/";
const VIDEO = "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7478435192387428352?collapsed=1";
const VIDEO_ORIGINAL = "https://www.linkedin.com/feed/update/urn:li:ugcPost:7478435192387428352/";

const STORY = CASE_STORIES[RACHEL.slug];

/** Results & Testimonial Story: the challenge, what was built, and the client's own voice. */
export default function RachelCase() {
  return (
    <>
      {/* 1. Hero */}
      <CaseStudyHero
        crumb="Rachel Edionwele"
        tag="Client Story · Ghana"
        title="From Invisible to Found Online."
        text="A bakery founder with real products loyal customers and a name almost nobody outside her circle knew. We built Wholesome Bliss Bakery a complete online home so the right people could finally find her."
        primary={{ label: "Visit the website", href: SITE, external: true }}
        secondary={{ label: "Discuss a similar project", href: "/contact" }}
        image={`${IMG}/rech.jpeg`}
        imageAlt="The Wholesome Bliss Bakery website shown on a laptop"
      />

      {/* 2. Project snapshot */}
      <ProjectSnapshot
        rows={[
          ["Business", "Wholesome Bliss Bakery"],
          ["Founder", "Rachel Edionwele · Skills & Entrepreneurship Advocate"],
          ["Location", "Ghana"],
          ["Industry", "Bakery"],
          ["Services delivered", "Ecommerce website · Brand identity · SEO · Performance"],
          ["Ordering", "WhatsApp on every product page"],
        ]}
      />

      {/* 3. The beginning the challenge and our approach with her own fluffy guide */}
      <CaseStory
        slug={RACHEL.slug}
        name={RACHEL.name}
        role={RACHEL.role}
        short="Rachel"
        tag={RACHEL.tag}
        title={STORY.title}
        sub={STORY.sub}
        challenge={RACHEL.challenge}
        approach={RACHEL.approach}
        site={SITE}
        look={STORY.look}
        seed={5}
        more={{ href: "#experience", label: "Hear it from Rachel" }}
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
              Rachel wrote it about the lesson she learned after we built her website not about her baked goods. It measures reach not orders.
            </p>
          </div>
        </div>
      </section>

      {/* 5. What we built */}
      <FeatureGrid id="built" label="What we built" title={<>A complete online presence <span className="italic text-[#4b4f4a]">built to convert while she bakes.</span></>} items={RACHEL.delivered} />

      {/* 7. Client experience: her LinkedIn recommendation beside her video, and her own words below (one section) */}
      <section id="experience" data-tour="voice" className={`scroll-mt-[90px] py-12 lg:py-[80px] ${PAD}`}>
        <div className="max-w-[1000px]">
          <p data-reveal className={LABEL}>Client experience</p>
          <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">
            Do not just take our word for it. Hear it from Rachel.
          </h2>
        </div>

        <div className="mt-10 grid items-start gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-[40px]">
          {/* Her recommendation on LinkedIn */}
          <article data-reveal className="rounded-[24px] border border-border bg-white p-6 md:p-8 lg:p-10">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <Image src={`${IMG}/rach.jpg`} alt="Rachel Edionwele" width={64} height={64} className="size-14 rounded-full object-cover object-[50%_20%] lg:size-16" />
                <div>
                  <p className="text-[17px] font-semibold text-black lg:text-[19px]">Rachel Edionwele</p>
                  <p className="text-[14px] text-[#5f645e] lg:text-[15px]">Skills &amp; Entrepreneurship Advocate · Bakery Founder</p>
                  <p className="text-[13px] text-[#8a8f88]">April 2026 · Managed Abdul directly</p>
                </div>
              </div>
              <LinkedInMark className="size-6 shrink-0" />
            </div>
            <div className="mt-5 flex items-center gap-2" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-black text-black" />
              ))}
              <span className="ml-1 text-[14px] text-[#5f645e]">5.0 / 5</span>
            </div>
            <div className="mt-5 flex flex-col gap-4 text-[15px] leading-[25px] text-[#2b2e2a] lg:text-[16px] lg:leading-[27px]">
              <p>I had the pleasure of working with Abdul Haseeb who designed my business website and I can confidently say the experience exceeded my expectations.</p>
              <p>
                From the very beginning Abdul Haseeb demonstrated a clear understanding of my vision and translated it into a clean professional and user friendly
                website. His attention to detail creativity and ability to communicate effectively made the entire process smooth and stress free.
              </p>
              <p className="font-semibold text-black">If you are looking for someone reliable skilled and easy to work with for your website I highly recommend Abdul Haseeb.</p>
            </div>
            <a href={PROFILE} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-black underline decoration-black/25 underline-offset-4 hover:decoration-black">
              <LinkedInMark className="size-4" />
              View on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </article>

          {/* Her video in the light cream frame */}
          <div data-reveal data-reveal-delay="120">
            <div data-video-frame className="overflow-hidden rounded-[22px] border-[6px] border-[#f1e7d3] bg-[#f1e7d3]">
              <EmbedFrame kind="video" src={VIDEO} height={875} title="Rachel Edionwele video testimonial" poster={`${IMG}/rach.jpg`} posterAlt="Rachel Edionwele" />
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-semibold">
              <a href={VIDEO_ORIGINAL} target="_blank" rel="noopener noreferrer" className="underline decoration-black/25 underline-offset-4 hover:decoration-black">
                View the original post on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <span aria-hidden className="h-4 w-px bg-black/20" />
              <Link href="/client-voices" className="underline decoration-black/25 underline-offset-4 hover:decoration-black">
                More client voices
              </Link>
            </p>
          </div>
        </div>

        {/* Her words and what she wrote about, in one light green card */}
        <div data-reveal className={`mt-6 grid gap-8 rounded-[28px] p-7 md:p-10 lg:mt-[40px] lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] lg:gap-[56px] lg:p-14 ${QUOTE_TONE}`}>
          <figure>
            <blockquote className="font-display text-[24px] italic leading-[1.3] text-black md:text-[28px] lg:text-[34px]">
              From the very beginning Abdul Haseeb demonstrated a clear understanding of my vision and translated it into a clean professional and user friendly website.
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <Image src={`${IMG}/rach.jpg`} alt="" width={56} height={56} className="size-14 rounded-full object-cover object-[50%_20%]" />
              <span>
                <span className="block text-[17px] font-semibold text-black">Rachel Edionwele</span>
                <span className="block text-[14px] text-[#4b4f4a]">Founder · Wholesome Bliss Bakery</span>
              </span>
            </figcaption>
          </figure>
          <span aria-hidden className="hidden bg-black/15 lg:block" />
          <div className="border-t border-black/10 pt-8 lg:border-t-0 lg:pt-0">
            <h3 className="font-display text-[30px] leading-[1.15] text-black lg:text-[40px]">In her own words</h3>
            <p className="mt-4 font-display text-[20px] italic leading-[1.4] text-[#2b2e2a] lg:text-[24px]">She did not write about her baked goods. She wrote about what finally changed.</p>
            <p className="mt-6 text-[14px] text-[#4b4f4a]">Rachel Edionwele</p>
          </div>
        </div>
      </section>

      {/* 8. CTA and navigation */}
      <CaseStudyCTA headline="Ready to give your business a stronger digital presence?" text="If the story of Rachel felt familiar then you are exactly who we build for." />
      <CaseNav slug="rachel-edionwele" related={[{ label: "Our Services", href: "/services" }, { label: "Client Voices", href: "/client-voices" }]} />
    </>
  );
}
