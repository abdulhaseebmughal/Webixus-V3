import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import { BrandIntro, BrandStrategy } from "@/components/BrandSections";
import WhyChooseCrowd from "@/components/WhyChooseCrowd";
import CoreValue from "@/components/CoreValue";
import ClientStories from "@/components/ClientStories";
import PortfolioGrid from "@/components/PortfolioGrid";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Brand Identity & Design | Webixus",
  description:
    "We create strategic brand identities that communicate your value, connect with your audience, and help your business stand out.",
};

export default function BrandIdentityPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Services" />
      <InnerHero
        title="Build a Brand That People Recognize and Trust."
        text="Your brand is more than a logo. It's the story, personality, and visual identity that make your business memorable. We create strategic brand identities that communicate your value, connect with your audience, and help your business stand out."
        textWidth={766}
        titleTop={221}
        textGap={8}
        btnGap={8}
      />
      <BrandIntro />
      <div className="relative z-10 lg:-mt-[80px]">
        <WhyChooseCrowd />
      </div>
      <CoreValue />
      <BrandStrategy />
      <ClientStories />
      <PortfolioGrid variant="about" overlap={-60} />
      <Faq />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
