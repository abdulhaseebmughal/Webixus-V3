import Image from "next/image";

type Plan = {
  name: string;
  price: string;
  blurb: string;
  items: string[];
  tag: string;
  popular?: boolean;
  left: string;
};

const PLANS: Plan[] = [
  {
    name: "Basic Package",
    tag: "STARTER",
    price: "$1,500",
    blurb: "For coaches and trainers looking to get found on Google and book clients directly.",
    items: [
      "Professional Landing Page",
      "Google Business Profile",
      "SEO Setup",
      "Inquiry Capture System",
      "Free Domain & Hosting for 1 Year",
      "1 Revision Round",
    ],
    left: "lg:left-[201px]",
  },
  {
    name: "Standard Plan",
    tag: "GROWTH",
    price: "$2,500",
    blurb:
      "For founders and startups ready to establish credibility and convert visitors into clients.",
    items: [
      "Everything in Basic, Plus",
      "3-page website",
      "Full SEO keywords and on-page optimization",
      "Trustpilot integration",
      "Google Analytics",
      "2 full revision rounds",
    ],
    popular: true,
    left: "lg:left-[717px]",
  },
  {
    name: "Premium Plan",
    tag: "SCALE",
    price: "$5,000",
    blurb:
      "For agencies and businesses ready to strengthen their online presence and stand out in their market.",
    items: [
      "5-Page Website & Portfolio",
      "Google Business Profile",
      "Advanced SEO and keyword research",
      "Trustpilot and review growth system",
      "Inquiry capture system",
      "Domain and hosting — 1 year free",
      "3 full revision rounds",
    ],
    left: "lg:left-[1233px]",
  },
];

export default function Packages() {
  return (
    <section
      id="packages"
      className="relative w-full px-6 py-16 lg:h-[1170px] lg:p-0"
    >
      <span data-reveal className="flex h-16 w-[214px] items-center justify-center rounded-[40px] border border-black text-[20px] leading-5 text-[#0a0a0a] lg:absolute lg:left-[201px] lg:top-[150px]">
        Our Packages
      </span>
      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] lg:absolute lg:left-[722px] lg:top-[168px] lg:mt-0 lg:w-[956px]">
        The Right System for Your Next Stage.
      </h2>
      <p data-reveal data-reveal-delay="200" className="mt-4 text-[20px] leading-[1.5] tracking-[-0.03em] opacity-50 lg:absolute lg:left-[722px] lg:top-[250px] lg:mt-0 lg:w-[996px] lg:text-[24px] lg:leading-[36px] lg:tracking-[-0.08em]">
        Whether you&apos;re building your online presence, establishing credibility, or
        strengthening your market position, choose a system designed around your business goals.
      </p>

      <div className="mt-14 flex flex-col items-center gap-14 lg:mt-0 lg:block">
        {PLANS.map((p, i) => (
          <article
            key={p.name}
            data-reveal
            data-reveal-delay={i * 120}
            className={`lift relative h-[600px] w-[486px] max-w-full rounded-[16px] bg-[#f8f8f8] text-[#2a2b2f] lg:absolute lg:top-[420px] ${p.left}`}
          >
            <span className="absolute right-[20px] top-[-12px] flex h-[26px] w-[155px] items-center justify-center rounded-[50px] bg-[#8bc43d] text-[12px] font-medium leading-[18px] tracking-[-0.05em] text-black">
              {p.tag}
            </span>
            {p.popular && (
              <span className="absolute left-[32px] top-[-12px] flex h-[26px] w-[130px] items-center justify-center rounded-[50px] bg-black text-[12px] font-medium uppercase leading-[18px] tracking-[-0.05em] text-lime">
                Most Popular
              </span>
            )}
            <h3 className="absolute left-[32px] top-[61px] text-[22px] leading-[28.6px] tracking-[-0.05em]">
              {p.name}
            </h3>
            <p className="absolute left-[32px] top-[114px] text-[56px] font-semibold leading-[42px]">
              {p.price}
            </p>
            <p className="absolute left-[32px] right-[52px] top-[171px] text-[16px] leading-6 tracking-[-0.05em] text-[rgba(42,43,47,0.7)]">
              {p.blurb}
            </p>
            <a
              href="/contact"
              className="btn-hover absolute left-[32px] right-[32px] top-[240px] flex h-[44px] items-center justify-center rounded-[50px] bg-[#8bc43d] text-[16px] leading-6 tracking-[-0.05em] text-black backdrop-blur-[6px]"
            >
              Discuss This Package
            </a>
            <p className="absolute left-[32px] top-[295px] text-[14px] leading-[21px] tracking-[-0.05em] text-[rgba(42,43,47,0.7)]">
              What&apos;s included:
            </p>
            <ul className="absolute left-[33px] right-[20px] top-[336px]">
              {p.items.map((it) => (
                <li
                  key={it}
                  className="flex h-[34px] items-center gap-[7px] text-[14px] leading-[21px] tracking-[-0.05em]"
                >
                  <Image src="/assets/pricing/check.svg" alt="" width={16} height={16} unoptimized />
                  <span className="whitespace-nowrap">{it}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
