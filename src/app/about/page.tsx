import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import AboutSlider from "@/components/AboutSlider";
import TeamSection from "@/components/TeamSection";
import AboutHeroRobot from "@/components/AboutHeroRobot";
import CoreValue from "@/components/CoreValue";
import WhyChooseCrowd from "@/components/WhyChooseCrowd";
import PortfolioGrid from "@/components/PortfolioGrid";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import MeshDriftBg from "@/components/ui/mesh-drift-bg";

export const metadata: Metadata = {
  title: "About | Webixus",
  description:
    "Webixus delivers websites and digital systems for businesses across 10+ countries with clear communication and on time delivery.",
};

export default function AboutPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="About" />
      <section className="relative h-[1060px] w-full lg:h-[800px] overflow-hidden text-white">
        <MeshDriftBg />
        <AboutHeroRobot />
        <div className="absolute left-6 top-[146px] w-[calc(100%-48px)] max-w-[754px] lg:left-[150px] lg:max-w-[1000px] lg:top-[246px]">
          <h1 data-reveal className="font-display text-[clamp(50px,4.2vw,80px)] lg:text-[80px] leading-[1.156] tracking-[0.0002em]">
            Building What Is Next With AI
          </h1>
          <p data-reveal data-reveal-delay="150" className="mt-[20px] max-w-[736px] text-[17px] leading-[25px]">
            WEBIXUS is an AI Company and AI Production Studio bringing together intelligent technology and creative thinking and digital innovation to help businesses turn ideas into meaningful solutions.
          </p>
          <div data-reveal data-reveal-delay="300" className="mt-[20px] flex flex-wrap gap-5">
            <Link href="#story" className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-white text-[16px] font-semibold capitalize tracking-[0.16px] text-black">
              Discover Our Story
            </Link>
            <Link href="/portfolio" className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black">
              Explore Our Work
            </Link>
          </div>
        </div>
      </section>
      <AboutSlider />
      <CoreValue />
      <TeamSection />
      <WhyChooseCrowd extra={87} />
      <PortfolioGrid variant="about" />
      <Faq />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
