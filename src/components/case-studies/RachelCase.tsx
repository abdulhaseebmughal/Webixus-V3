import Image from "next/image";
import Link from "next/link";
import { MessageCircle, PenLine, Search, ShoppingBag, Smartphone, Star, Zap } from "lucide-react";
import CountUp from "@/components/CountUp";
import {
  CaseCta,
  CaseIntro,
  CaseNav,
  LABEL,
  LinkedInEmbed,
  LinkedInMark,
  PAD,
  ScrollText,
  SectionHead,
  TINT,
} from "@/components/case-studies/CaseParts";

const IMG = "/Offers%20images/web%20solution";
const SITE = "https://sweet-haven-bakery-wine.vercel.app/";
const PROFILE = "https://www.linkedin.com/in/rachel-edionwele-401323347/";

const BUILT = [
  {
    icon: ShoppingBag,
    title: "E-Commerce Store",
    text: "Full catalog, clean checkout, smooth order flow. A visitor who wants to buy should never have to ask how.",
  },
  {
    icon: Smartphone,
    title: "Mobile First Design",
    text: "70% of food buyers browse on phones. Every detail was designed for mobile before anything else.",
  },
  {
    icon: PenLine,
    title: "Warm Brand Identity",
    text: "Visuals that feel like the bakery itself, wholesome and inviting before a single word is read.",
  },
  {
    icon: Search,
    title: "SEO Foundation",
    text: "Structured pages and metadata so search engines can find, understand, and rank the bakery.",
  },
  {
    icon: Zap,
    title: "Fast Performance",
    text: "Optimised images and modern architecture. Fast sites keep visitors; slow ones lose them.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Integration",
    text: "A direct order link on every product page. In Ghana, customers order via WhatsApp, now in one tap.",
  },
];

export default function RachelCase() {
  return (
    <>
      {/* 1. Intro */}
      <CaseIntro
        tag="Client Story · Ghana"
        title="Rachel Edionwele"
        text="A bakery founder with real products, loyal customers and a name almost nobody outside her circle knew. We built Wholesome Bliss Bakery a complete online home so the right people could finally find her."
        primary={{ label: "Visit the website", href: SITE }}
        secondary={{ label: "Read her story", href: "#story" }}
        card={{
          photo: `${IMG}/rach.jpg`,
          name: "Rachel Edionwele",
          role: "Skills & Entrepreneurship Advocate · Bakery Founder",
          location: "Ghana",
          rows: [
            ["Business", "Wholesome Bliss Bakery"],
            ["Type", "Bakery + E-commerce Store"],
            ["Built", "Mobile-first e-commerce website"],
            ["Ordering", "WhatsApp on every product"],
            ["Reach", "136 reactions on one LinkedIn post"],
          ],
        }}
      />

      {/* 2. The story */}
      <section id="story" className={`scroll-mt-[90px] pb-16 lg:pb-[120px] ${PAD}`}>
        <div className="max-w-[1100px]">
          <SectionHead
            label="The story"
            title={
              <>
                Talented. Passionate. <span className="italic text-[#4b4f4a]">Invisible.</span>
              </>
            }
          />
          <div className="mt-8 flex flex-col gap-6 lg:mt-12 lg:gap-8">
            <ScrollText
              text="Rachel baked every morning before the city woke up. Her products were real, her customers loved what she made. But her business only existed inside a circle of people who already knew her name."
              className="text-[18px] leading-[30px] lg:text-[24px] lg:leading-[40px]"
            />
            <ScrollText
              text="If a stranger searches for what you make and your name does not appear, for them you simply do not exist. Talent is not the issue. Visibility is."
              className="text-[18px] leading-[30px] lg:text-[24px] lg:leading-[40px]"
            />
            <ScrollText
              text="Rachel was not invisible because her work was not good enough. She was invisible because nobody knew where to look."
              className="text-[18px] font-semibold leading-[30px] lg:text-[24px] lg:leading-[40px]"
            />
          </div>

          <div data-reveal className="mt-12 flex flex-col gap-4 rounded-[28px] bg-black p-8 text-white sm:flex-row sm:items-center sm:gap-10 lg:mt-16 lg:p-12">
            <p className="font-display text-[72px] leading-none lg:text-[110px] [font-variant-numeric:lining-nums]">
              <CountUp value="136" />
            </p>
            <div>
              <p className="text-[18px] font-semibold lg:text-[22px]">people reacted to a single LinkedIn post.</p>
              <p className="mt-2 text-[15px] leading-[24px] text-white/65 lg:text-[17px]">
                Not about her baked goods. About the lesson she learned after we built her website.
              </p>
            </div>
          </div>

          <div className="mt-12 lg:mt-16">
            <ScrollText
              as="blockquote"
              text="“Your business should communicate its value clearly even when you are not physically present to explain it yourself.”"
              className="font-display text-[26px] italic leading-[1.35] md:text-[32px] lg:text-[44px]"
            />
            <p data-reveal className={`mt-5 ${LABEL} !text-[#5f645e]`}>
              Rachel Edionwele
            </p>
          </div>
        </div>
      </section>

      {/* 3. Video testimonial */}
      <section className={`pb-16 lg:pb-[140px] ${PAD}`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_540px] lg:gap-[100px]">
          <div className={`rounded-[28px] p-8 lg:sticky lg:top-[140px] lg:p-12 ${TINT.green}`} data-reveal>
            <p className={LABEL}>Video testimonial</p>
            <h3 className="mt-4 font-display text-[34px] leading-[1.1] text-black lg:mt-6 lg:text-[56px]">Hear it from Rachel herself.</h3>
            <p className="mt-4 text-[17px] leading-[28px] text-[#4b4f4a] lg:text-[20px]">Unsolicited. Unscripted. Her words.</p>
          </div>
          <LinkedInEmbed
            src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7478435192387428352?collapsed=1"
            height={875}
            title="Rachel Edionwele video testimonial on LinkedIn"
            label="Video testimonial"
            tint={TINT.sand}
            delay={120}
          />
        </div>
      </section>

      {/* 4. What we built */}
      <section className={`pb-16 lg:pb-[140px] ${PAD}`}>
        <SectionHead
          label="What we built"
          title={
            <>
              A complete online presence, <span className="italic text-[#4b4f4a]">built to convert while she bakes.</span>
            </>
          }
          className="max-w-[1000px]"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {BUILT.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              data-reveal
              data-reveal-delay={(i % 3) * 120}
              className="case-card rounded-[24px] border border-border bg-white/70 p-7 lg:p-9"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-accent text-black">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-6 text-[18px] font-semibold text-black lg:text-[22px]">{title}</h3>
              <p className="mt-2 text-[15px] leading-[24px] text-[#4b4f4a] lg:text-[17px] lg:leading-[27px]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. In her own words */}
      <section className={`pb-16 lg:pb-[140px] ${PAD}`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_540px] lg:gap-[100px]">
          <SectionHead
            className="lg:sticky lg:top-[140px]"
            label="In her own words"
            title={
              <>
                She did not write about her baked goods. She wrote about <span className="italic text-[#4b4f4a]">what finally changed.</span>
              </>
            }
          />
          <LinkedInEmbed
            src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7462401355882782721?collapsed=1"
            height={628}
            title="Rachel Edionwele LinkedIn post"
            label="LinkedIn post"
            tint={TINT.blue}
            delay={120}
          />
        </div>
      </section>

      {/* 6. Recommendation: the whole card opens Rachel's LinkedIn profile */}
      <section className={`pb-16 lg:pb-[140px] ${PAD}`}>
        <SectionHead
          label="Recommendation"
          title={
            <>
              She did not have to write this. <span className="italic text-[#4b4f4a]">She chose to.</span>
            </>
          }
          className="max-w-[1000px]"
        />
        <Link
          href={PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          className="case-card mt-10 block max-w-[1000px] overflow-hidden rounded-[28px] border border-border bg-white lg:mt-16"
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
          <div className="flex items-center gap-3 bg-accent px-7 py-5 lg:px-12">
            <Image src={`${IMG}/rach.jpg`} alt="" width={36} height={36} className="size-8 rounded-full object-cover" />
            <p className="text-[14px] text-[#2b2e2a] lg:text-[15px]">
              <span className="font-semibold">Rachel Edionwele</span> · Author: He designed this website. Thank you Abdul Haseeb.
            </p>
          </div>
        </Link>
      </section>

      {/* 7. Closing in the site's colours */}
      <CaseCta label="Ready?" quote="Your customers are searching. Let's make sure they find you." by="If Rachel's story felt familiar, you are exactly who we build for.">
        <Link href="/contact" className="btn-hover inline-flex h-[56px] flex-col items-center justify-center rounded-[80px] bg-lime px-9 text-black lg:h-[64px]">
          <span className="text-[16px] font-semibold">Book a Free Call</span>
          <span className="text-[12px] text-black/70">15 min · No commitment</span>
        </Link>
      </CaseCta>

      <CaseNav slug="rachel-edionwele" />
    </>
  );
}
