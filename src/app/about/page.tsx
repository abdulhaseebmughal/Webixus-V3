import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import HeroRobot from "@/components/HeroRobot";
import { botLook } from "@/data/page-bots";
import AboutIntro from "@/components/about/AboutIntro";
import WhyChooseCrowd from "@/components/WhyChooseCrowd";
import AboutServices from "@/components/about/AboutServices";
import CoreValue from "@/components/CoreValue";
import TeamSection from "@/components/TeamSection";
import AboutProof from "@/components/about/AboutProof";
import AboutNextStep from "@/components/about/AboutNextStep";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import MeshDriftBg from "@/components/ui/mesh-drift-bg";

export const metadata: Metadata = {
  title: "About | Webixus",
  description:
    "Webixus is the AI company for people who work for themselves. Who we are and why we exist and how we work and the people behind it. And your clear next step.",
};

/**
 * About: the questions a visitor brings, answered one by one (src/data/about.ts CHAPTERS). Curiosity first (the
 * hero), then who we are and why we exist, then what we do and how, then the people and the proof, and last the one
 * next step that fits. The page AI in the hero knows all of it.
 */
export default function AboutPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="About" />
      <section data-tour="hero" className="relative h-[1060px] w-full overflow-hidden bg-black text-white lg:h-[800px]">
        {/* Phones: see InnerHero. The background keeps its normal height and fades into the black behind the robot */}
        <MeshDriftBg className="max-lg:!h-[800px] max-lg:[mask-image:linear-gradient(to_bottom,#000_72%,transparent)]" />
        <HeroRobot bot={botLook("about")} />
        <div className="absolute left-6 top-[146px] w-[calc(100%-48px)] max-w-[754px] lg:left-[150px] lg:max-w-[1000px] lg:top-[246px]">
          <p data-reveal className="text-[14px] font-semibold uppercase tracking-[0.2em] text-lime">
            About Webixus
          </p>
          <h1 data-reveal className="mt-4 font-display text-[clamp(50px,4.2vw,80px)] lg:text-[80px] leading-[1.156] tracking-[0.0002em]">
            We Are the Team
            <br />
            You Never Had
          </h1>
          <p data-reveal data-reveal-delay="150" className="mt-[20px] max-w-[736px] text-[17px] leading-[25px]">
            Webixus is the AI company for people who work for themselves. This page answers seven questions one by one. Who we are and why we exist and how we work and what your next step is.
          </p>
          <div data-reveal data-reveal-delay="300" className="mt-[24px] flex flex-wrap gap-5">
            <Link href="#who" className="btn-hover flex h-[46px] items-center justify-center rounded-[80px] bg-white px-7 text-[16px] font-semibold capitalize tracking-[0.16px] text-black">
              Read the Seven Answers
            </Link>
            <Link href="/contact" data-growth-check className="btn-hover flex h-[46px] items-center justify-center rounded-[80px] bg-lime px-7 text-[16px] font-semibold capitalize tracking-[0.16px] text-black">
              Free Growth Check
            </Link>
          </div>
        </div>
      </section>
      {/* 01 Who we are, with the seven questions on top */}
      <AboutIntro />
      {/* 02 Why we exist */}
      <WhyChooseCrowd about />
      {/* 03 What we do */}
      <AboutServices />
      {/* 04 How we work */}
      <CoreValue />
      {/* 05 The people */}
      <TeamSection />
      {/* 06 What clients say */}
      <AboutProof />
      {/* 07 Your next step */}
      <AboutNextStep />
      <Faq />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
