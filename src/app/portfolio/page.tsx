import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PortfolioGrid from "@/components/PortfolioGrid";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import WorkReel from "@/components/WorkReel";
import BrandBooks from "@/components/BrandBooks";

export const metadata: Metadata = {
  title: "Portfolio | Webixus",
  description:
    "From business websites and ecommerce stores to personal brands and visual identities explore digital work created around the unique goals of each client.",
};

export default function PortfolioPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Portfolio" />
      <section data-tour="hero" className="relative h-[789px] w-full overflow-hidden text-white">
        <div className="absolute inset-0 bg-black" />
        <WorkReel />
        <div className="absolute left-6 top-[146px] w-[calc(100%-48px)] max-w-[754px] lg:left-[150px] lg:top-[246px]">
          <h1 data-reveal className="font-display text-[clamp(50px,4.2vw,80px)] lg:text-[80px] leading-[1.156] tracking-[0.0002em]">
            Real Work for Real Businesses.
          </h1>
          <p data-reveal data-reveal-delay="150" className="mt-[20px] max-w-[736px] text-[17px] leading-[25px]">
            Websites. AI assistants. Brands. Videos. All built for founders and experts across 10+
            countries. See the work and what it changed for them.
          </p>
          <div data-reveal data-reveal-delay="300" className="mt-[20px] flex gap-5">
            <Link href="/contact" data-growth-check className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-white text-[16px] font-semibold capitalize tracking-[0.16px] text-black">
              Free Growth Check
            </Link>
            <Link href="/services" className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black">
              Find Your System
            </Link>
          </div>
        </div>
      </section>
      <PortfolioGrid />
      <BrandBooks />
      <Faq />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
