import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import OfferSolutions from "@/components/OfferSolutions";
import Footer from "@/components/Footer";
import { OFFER_PAGES, getOfferPage } from "@/lib/offers";
import Link from "next/link";
import ServicePage from "@/components/ServicePage";
import { SERVICE_PAGES, getServicePage } from "@/data/service-pages";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...SERVICE_PAGES, ...OFFER_PAGES].map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (service?.offer) {
    // The main offer page: one name everywhere, a share card for LinkedIn, and a canonical link
    const title = "The Chosen System AI Client Acquisition | Webixus";
    const description = `${service.offer.heroText} ${service.offer.problemText}`;
    const path = `/services/${service.slug}`;
    return {
      metadataBase: new URL(SITE_URL),
      title,
      description,
      alternates: { canonical: path },
      robots: { index: true, follow: true },
      openGraph: {
        type: "website",
        url: path,
        siteName: "Webixus",
        title,
        description,
        images: [{ url: `/og/${service.slug}`, width: 1200, height: 630, alt: "The Chosen System by Webixus. Found. Trusted. Booked." }],
      },
      twitter: { card: "summary_large_image", title, description, images: [`/og/${service.slug}`] },
    };
  }
  if (service) return { title: `${service.card.title} | Webixus`, description: `${service.card.subline} ${service.card.smallLine}` };
  const offer = getOfferPage(slug);
  if (!offer) return {};
  return { title: `${offer.name} | Webixus`, description: offer.hero.text };
}

export default async function OfferDetailPage({ params }: Props) {
  const { slug } = await params;

  // The five services (src/data/service-pages.ts) share one template
  const service = getServicePage(slug);
  if (service) {
    return (
      <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
        <Navbar active="Services" />
        <ServicePage service={service} />
        <Footer email="haseeb@webixus.com" logo="full" />
      </main>
    );
  }

  const offer = getOfferPage(slug);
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
