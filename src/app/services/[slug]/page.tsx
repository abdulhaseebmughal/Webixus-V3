import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicePage from "@/components/ServicePage";
import { SERVICE_PAGES, getServicePage } from "@/data/service-pages";
import { SITE_URL } from "@/lib/site";
// Secondary for now: the older service area pages (AI, Content, Web, Brand and Marketing). Their data stays in
// src/lib/offers.tsx; their addresses redirect to /services (next.config.ts). Bring them back by restoring this.
// import Link from "next/link";
// import InnerHero from "@/components/InnerHero";
// import OfferSolutions from "@/components/OfferSolutions";
// import { OFFER_PAGES, getOfferPage } from "@/lib/offers";

type Props = { params: Promise<{ slug: string }> };

/** Only the five services (src/data/service-pages.ts) */
export function generateStaticParams() {
  return SERVICE_PAGES.map((o) => ({ slug: o.slug }));
  // return [...SERVICE_PAGES, ...OFFER_PAGES].map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (service?.offer) {
    // An offer page: its own title, a share card for LinkedIn, and a canonical link
    const title = service.offer.seo.title;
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
        images: [{ url: `/og/${service.slug}`, width: 1200, height: 630, alt: service.offer.seo.ogAlt }],
      },
      twitter: { card: "summary_large_image", title, description, images: [`/og/${service.slug}`] },
    };
  }
  if (service) return { title: `${service.card.title} | Webixus`, description: `${service.card.subline} ${service.card.smallLine}` };
  return {};
  // const offer = getOfferPage(slug);
  // if (!offer) return {};
  // return { title: `${offer.name} | Webixus`, description: offer.hero.text };
}

export default async function OfferDetailPage({ params }: Props) {
  const { slug } = await params;

  // The five services share one template
  const service = getServicePage(slug);
  if (!service) notFound();
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Services" />
      <ServicePage service={service} />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );

  /* Secondary for now: an older service area page (src/lib/offers.tsx)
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
  */
}
