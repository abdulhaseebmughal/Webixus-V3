import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PortfolioGrid from "@/components/PortfolioGrid";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Portfolio | Webixus",
  description:
    "From business websites and e-commerce stores to personal brands and visual identities, explore digital work created around each client's unique goals.",
};

export default function PortfolioPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Portfolio" />
      <section className="relative h-[789px] w-full overflow-hidden text-white">
        <Image src="/assets/hero/hero-bg.png" alt="" fill priority sizes="1920px" className="hero-zoom object-cover object-top" />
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
            <Link href="/offers" className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black">
              Find Your System
            </Link>
          </div>
        </div>
      </section>
      <PortfolioGrid />
      <Faq />
      <Footer email="abdulhaseebmughal2006@gmail.com" logo="full" />
    </main>
  );
}
