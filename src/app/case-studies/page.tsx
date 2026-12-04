import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import { CASE_STUDIES } from "@/lib/case-studies";
import { REVEAL_GROUP, REVEAL_ITEM } from "@/components/ui/cards";

export const metadata: Metadata = {
  title: "Case Studies | Webixus",
  description: "A closer look at how strategy design and technology came together for the businesses we work with.",
};

export default function CaseStudiesPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Portfolio" />
      <InnerHero
        title="Real Stories Behind The Work."
        text="A closer look at how strategy design and technology came together for the businesses we work with and what changed for them."
        ctaHref="#stories"
        ctaLabel="Read The Stories"
      />

      <section id="stories" className="relative z-10 -mt-[55px] w-full scroll-mt-[100px] rounded-t-[100px] bg-white px-6 py-16 shadow-[0px_1px_75px_rgba(0,0,0,0.05)] lg:px-[100px] lg:pb-[140px] lg:pt-[160px]">
        <span data-reveal className="flex h-16 w-[225px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]">
          Case Studies
        </span>
        <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] lg:mt-10 lg:text-[55.68px]">
          How We Helped Clients Thrive
        </h2>
        <p data-reveal data-reveal-delay="200" className="mt-4 max-w-[819px] text-[20px] leading-[30px] tracking-[-0.006em] lg:text-[28px] lg:leading-[36px]">
          Each one starts with a business goal and ends with something people can find trust and act on.
        </p>

        <ul className={`${REVEAL_GROUP} mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:mt-[80px] lg:gap-x-8 lg:gap-y-[72px]`}>
          {CASE_STUDIES.map((c, i) => (
            <li key={c.slug} data-reveal data-reveal-delay={(i % 2) * 120}>
              <Link href={`/case-studies/${c.slug}`} aria-label={`Read the ${c.name} case study`} className={`${REVEAL_ITEM} group block outline-none focus-visible:ring-0`}>
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[5px] bg-[#111] group-focus-visible:ring-2 group-focus-visible:ring-lime group-focus-visible:ring-offset-4">
                  <Image src={c.cover} alt={`${c.name} website built by Webixus`} fill priority={i < 2} sizes="(min-width: 1280px) 860px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute left-[16px] top-[16px] flex h-[36px] items-center rounded-[100px] bg-white px-[14px] font-[Arial,Helvetica,sans-serif] text-[16px] leading-6 tracking-[-0.3px] text-black lg:left-[24px] lg:top-[24px] lg:h-[46px] lg:px-[20px] lg:text-[22px]">{c.name}</span>
                  <span className="absolute right-[16px] top-[16px] flex size-[36px] items-center justify-center rounded-full bg-white transition-colors duration-300 group-hover:bg-lime lg:right-[24px] lg:top-[24px] lg:size-[46px]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </span>
                  <span className="absolute bottom-[16px] left-[16px] flex h-[30px] items-center rounded-[100px] bg-white px-[12px] font-[Arial,Helvetica,sans-serif] text-[14px] leading-5 tracking-[-0.3px] text-black lg:bottom-[24px] lg:left-[24px] lg:h-[38px] lg:px-[16px] lg:text-[17px]">{c.kind}</span>
                </span>
                <span className="mt-6 block font-display text-[28px] leading-[1.15] tracking-[-0.02em] lg:text-[36px]">{c.hero.title}</span>
                <span className="mt-3 block max-w-[760px] text-[16px] leading-[26px] text-[#4b4f4a] lg:text-[18px] lg:leading-[29px]">{c.hero.text}</span>
                <span className="mt-5 inline-flex items-center gap-2 text-[17px] font-semibold underline decoration-black/25 underline-offset-4 transition-colors group-hover:decoration-black">
                  Read the case study
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex justify-center lg:mt-[100px]">
          <Link href="/portfolio" className="btn-hover inline-flex h-[56px] items-center gap-3 rounded-[80px] bg-black pl-8 pr-2 text-[17px] font-semibold text-white">
            View All Projects
            <span className="flex size-[42px] items-center justify-center rounded-full bg-lime text-black">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </Link>
        </div>
      </section>

      <Faq />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
