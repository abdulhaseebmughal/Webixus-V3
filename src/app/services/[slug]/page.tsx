import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import OfferSolutions from "@/components/OfferSolutions";
import Footer from "@/components/Footer";
import { OFFER_PAGES, getOfferPage } from "@/lib/offers";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return OFFER_PAGES.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const offer = getOfferPage((await params).slug);
  if (!offer) return {};
  return { title: `${offer.name} | Webixus`, description: offer.hero.text };
}

export default async function OfferDetailPage({ params }: Props) {
  const offer = getOfferPage((await params).slug);
  if (!offer) notFound();

  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Services" />
      <InnerHero title={offer.hero.title} bot={offer.slug} text={offer.hero.text} ctaHref="#solutions" ctaLabel="Explore Solutions" />

      <section data-tour="offers"
        id="solutions"
        className="relative z-10 -mt-[50px] scroll-mt-[90px] rounded-t-[50px] bg-cream px-6 pb-20 pt-16 md:px-10 lg:px-[200px] lg:pb-[150px] lg:pt-[150px]"
      >
        <div className="lg:flex lg:items-start lg:justify-between">
          <Link href="/services" data-reveal className="flex h-16 min-w-[180px] items-center justify-center rounded-[40px] bg-lime px-8 text-[20px] leading-5 text-[#0a0a0a] btn-hover">
            {offer.name}
          </Link>
          <div className="mt-8 lg:mt-0 lg:w-[780px]">
            <h2 data-reveal data-reveal-delay="100" className="font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] lg:text-[55.68px]">
              {offer.heading}
            </h2>
            <p data-reveal data-reveal-delay="200" className="mt-4 text-[18px] leading-[28px] md:text-[20px] md:leading-[30px] lg:text-[24px] lg:leading-[34px]">
              {offer.intro}
            </p>
          </div>
        </div>

        <div className="mt-12 lg:mt-[100px]">
          <OfferSolutions solutions={offer.solutions} />
        </div>
      </section>

      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
