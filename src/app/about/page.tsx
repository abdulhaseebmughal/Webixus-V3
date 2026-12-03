import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import AboutStory from "@/components/AboutStory";
import CoreValue from "@/components/CoreValue";
import WhyChooseCrowd from "@/components/WhyChooseCrowd";
import PortfolioGrid from "@/components/PortfolioGrid";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About | Webixus",
  description:
    "Webixus delivers websites and digital systems for businesses across 10+ countries, with clear communication and on-time delivery.",
};

export default function AboutPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="About" />
      <section className="relative h-[800px] w-full overflow-hidden text-white">
        <Image src="/assets/hero/hero-bg.jpg" alt="" fill priority sizes="1920px" className="hero-zoom object-cover object-top" />
        <div className="absolute left-6 top-[146px] w-[calc(100%-48px)] max-w-[754px] lg:left-[150px] lg:top-[246px]">
          <h1 data-reveal className="font-display text-[clamp(44px,3.33vw,64px)] lg:text-[63.94px] leading-[1.156] tracking-[0.0002em]">
            Real Projects. Distinctive Digital Experiences.
          </h1>
          <p data-reveal data-reveal-delay="150" className="mt-[20px] max-w-[736px] text-[17px] leading-[25px]">
            From business websites and e-commerce stores to personal brands and visual identities,
            explore digital work created around each client&apos;s unique goals.
          </p>
          <div data-reveal data-reveal-delay="300" className="mt-[20px] flex gap-5">
            <Link href="/contact" className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-white text-[16px] font-semibold capitalize tracking-[0.16px] text-black">
              Start a Project
            </Link>
            <Link href="/services" className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black">
              Find Your System
            </Link>
          </div>
        </div>
      </section>
      <AboutStory />
      <CoreValue />
      <WhyChooseCrowd />
      <PortfolioGrid variant="about" />
      <Faq />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
