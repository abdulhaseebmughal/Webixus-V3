import Image from "next/image";
import Link from "next/link";

export default function PricingHero() {
  return (
    <section className="relative px-3 pt-9 lg:h-[793px] lg:px-0">
      <div className="relative mx-auto h-[640px] w-full overflow-hidden rounded-[50px] text-white lg:absolute lg:left-[14px] lg:top-[36px] lg:h-[757px] lg:w-[1868px] lg:max-w-[calc(100%-28px)]">
        <Image
          src="/assets/pricing/hero-bg.png"
          alt=""
          fill
          priority
          sizes="1868px"
          className="hero-zoom object-cover object-top"
        />
        <div className="absolute left-6 top-[100px] max-w-[754px] lg:left-[136px] lg:top-[210px]">
          <h1 data-reveal className="font-display text-[clamp(44px,3.33vw,64px)] lg:text-[63.94px] leading-[1.156] tracking-[0.0002em]">
            The Right System for Your Next Stage of Growth.
          </h1>
          <p data-reveal data-reveal-delay="150" className="mt-[20px] max-w-[736px] text-[17px] leading-[25px]">
            Every business needs a different starting point. Whether you&apos;re building your
            online presence, establishing credibility, or strengthening your market position,
            choose a system designed around your goals.
          </p>
          <div data-reveal data-reveal-delay="300" className="mt-[20px] flex flex-wrap gap-5">
            <Link
              href="/contact"
              className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-white text-[16px] font-semibold capitalize tracking-[0.01em] text-black"
            >
              Start a Project
            </Link>
            <Link
              href="/pricing#packages"
              className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.01em] text-black"
            >
              Find Your System
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
