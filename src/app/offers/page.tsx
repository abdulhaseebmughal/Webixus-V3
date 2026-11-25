import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import OffersStack from "@/components/OffersStack";
import WhyChoose from "@/components/WhyChoose";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Offers | Webixus",
  description:
    "AI, Web, Brand, Content and Marketing Solutions: five ways Webixus helps businesses build, stand out and grow.",
};

export default function OffersPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Offers" />
      <InnerHero
        title="Offers Built Around Your Next Stage of Growth."
        text="From AI automation to websites, branding, content and marketing, choose the offer that fits where your business is today and where you want it to go."
        ctaHref="#offers"
        ctaLabel="Explore Offers"
      />

      <section
        id="offers"
        className="relative z-10 -mt-[50px] scroll-mt-[90px] rounded-t-[50px] bg-cream px-6 pb-20 pt-16 md:px-10 lg:px-[200px] lg:pb-[150px] lg:pt-[150px]"
      >
        <div className="lg:flex lg:items-start lg:justify-between">
          <Link href="#offer-cards" data-reveal className="flex h-16 w-[180px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] btn-hover">
            Our Offers
          </Link>
          <div className="mt-8 lg:mt-0 lg:w-[780px]">
            <h2 data-reveal data-reveal-delay="100" className="font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] lg:text-[55.68px]">
              Five Ways We Help Businesses Grow
            </h2>
            <p data-reveal data-reveal-delay="200" className="mt-4 text-[18px] leading-[28px] md:text-[20px] md:leading-[30px] lg:text-[24px] lg:leading-[34px]">
              Every offer is shaped around your goals. Pick a card to see what it includes, then
              talk to us about the right fit for your business.
            </p>
          </div>
        </div>

        <div id="offer-cards" className="mt-14 scroll-mt-[100px] lg:mt-[110px]">
          <OffersStack />
        </div>
      </section>

      <WhyChoose />
      <Faq />
      <Footer email="abdulhaseebmughal2006@gmail.com" logo="full" />
    </main>
  );
}
