import Image from "next/image";
import NewsletterForm from "@/components/NewsletterForm";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";

// [label, centre-y relative to the footer top]
const COMPANY: [string, number][] = [
  ["About", 310.2],
  ["Case Studies", 336.9],
  ["Offers", 364.1],
  ["FAQ", 391.8],
  ["Privacy Policy", 419],
  ["Terms of Service", 446.2],
];
const SERVICES: [string, number][] = [
  ["Digital Marketing", 309.7],
  ["Visual Designing", 336.9],
  ["Platforms Development", 364.1],
  ["Software Development", 394.3],
  ["Video Production", 421.5],
  ["Client Acquisition Systems", 448.7],
  ["Intelligent Automation Systems", 475.8],
];
const SOCIAL: [string, number][] = [
  ["Twitter", 310.2],
  ["Behance", 337.4],
  ["Instagram", 364.6],
  ["Dribbble", 391.8],
];

const LOGO = [
  { f: "059e8", l: 142.85, w: 41.31, h: 86.67 },
  { f: "0da34", l: 124.99, w: 29.19, h: 44.7 },
  { f: "56605", l: 133.25, w: 35.85, h: 65.63 },
];

const FULL_LOGO = [
  { f: "4790f", l: 140.16, t: 91.55, w: 44.31, h: 70.17 },
  { f: "caf3e", l: 172.99, t: 91.55, w: 47.04, h: 70.17 },
  { f: "9d805", l: 210.62, t: 91.55, w: 29.76, h: 70.17 },
  { f: "47a0d", l: 227.14, t: 91.55, w: 52.17, h: 70.25 },
  { f: "9df89", l: 270.53, t: 91.55, w: 46.96, h: 70.82 },
  { f: "5f1e3", l: 307.78, t: 90.87, w: 43.28, h: 71.48 },
  { f: "9a3e5", l: 114.05, t: 91.55, w: 34.83, h: 86.67 },
  { f: "cfe13", l: 99.07, t: 91.55, w: 24.61, h: 44.7 },
  { f: "a994d", l: 105.98, t: 91.55, w: 30.23, h: 65.63 },
];

// Where each footer label points. Labels without an entry (legal pages, social
// profiles) have no destination yet and render as plain text until a URL is added here.
const HREFS: Record<string, string> = {
  About: "/about",
  "Case Studies": "/portfolio",
  Offers: "/offers",
  FAQ: "#faq",
  "Digital Marketing": "/services#solutions",
  "Visual Designing": "/services/brand-identity",
  "Platforms Development": "/services#solutions",
  "Software Development": "/services#solutions",
  "Video Production": "/services#solutions",
  "Client Acquisition Systems": "/services#solutions",
  "Intelligent Automation Systems": "/services#solutions",
};

const LINK_HOVER = "transition-opacity duration-200 hover:opacity-60";

function Column({ items, left }: { items: [string, number][]; left: number }) {
  return (
    <>
      {items.map(([label, y]) => (
        <a
          key={label}
          href={HREFS[label]}
          className={`absolute hidden -translate-y-1/2 whitespace-nowrap text-[18px] leading-[25.2px] tracking-[-0.04em] text-white lg:block ${HREFS[label] ? LINK_HOVER : ""}`}
          style={{ left, top: y }}
        >
          {label}
        </a>
      ))}
    </>
  );
}

function MobileList({ items }: { items: [string, number][] }) {
  return (
    <ul className="space-y-2 text-[18px] text-white lg:hidden">
      {items.map(([label]) => (
        <li key={label}>
          <a href={HREFS[label]} className={HREFS[label] ? LINK_HOVER : ""}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer({
  email = "Haseeb@webixus.com",
  logo = "mark",
}: {
  email?: string;
  logo?: "mark" | "full";
}) {
  return (
    <footer className="relative w-full overflow-hidden rounded-t-[100px] border border-black bg-black px-6 pb-10 pt-20 text-white lg:h-[1040px] lg:p-0">
      {/* Logo: the home page uses the mark only, inner pages use the full wordmark. */}
      {logo === "mark" ? (
        <div className="relative h-[90px] lg:absolute lg:left-[125px] lg:top-[87.4px] lg:h-[87px] lg:w-[60px]">
          {LOGO.map((p) => (
            <Image
              key={p.f}
              src={`/assets/footer/${p.f}.svg`}
              alt=""
              width={p.w}
              height={p.h}
              unoptimized
              className="absolute top-0 max-w-none"
              style={{ left: p.l - 125, width: p.w, height: p.h }}
            />
          ))}
        </div>
      ) : (
        <div className="relative h-[90px] lg:absolute lg:left-[99px] lg:top-[90.9px] lg:h-[87px] lg:w-[260px]">
          {FULL_LOGO.map((p) => (
            <Image
              key={p.f}
              src={`/assets/footer-full/${p.f}.svg`}
              alt=""
              width={p.w}
              height={p.h}
              unoptimized
              className="absolute max-w-none"
              style={{ left: p.l - 99, top: p.t - 90.9, width: p.w, height: p.h }}
            />
          ))}
        </div>
      )}

      <h2 data-reveal className="mt-6 text-[clamp(32px,2.4vw,46px)] lg:text-[46px] leading-[1.1] tracking-[-0.022em] lg:absolute lg:left-[99px] lg:top-[298px] lg:mt-0">
        Stay connected
      </h2>
      <p className="mt-3 max-w-[544px] text-[16px] leading-[20.8px] tracking-[-0.04em] opacity-60 lg:absolute lg:left-[99px] lg:top-[379px] lg:mt-0">
        Join our newsletter and stay updated on the latest trends in digital design
      </p>

      <NewsletterForm to={email} />

      <div className="mt-10 grid grid-cols-2 gap-8 lg:hidden">
        <MobileList items={COMPANY} />
        <MobileList items={SERVICES} />
        <MobileList items={SOCIAL} />
      </div>
      <Column items={COMPANY} left={1163} />
      <Column items={SERVICES} left={1414} />
      <Column items={SOCIAL} left={1739} />

      <a
        href="tel:+923331355286"
        className="mt-8 block text-[18px] font-medium leading-[25px] tracking-[-0.04em] lg:absolute lg:left-[1655px] lg:top-[93px] lg:mt-0"
      >
        +92 (333) 1355286
      </a>
      <a
        href={`mailto:${email}`}
        className="mt-2 block font-[Inter,sans-serif] text-[clamp(22px,1.7vw,32px)] lg:text-[32px] leading-[55px] tracking-[-0.06em] lg:absolute lg:right-[139px] lg:top-[120px] lg:mt-0 lg:text-right"
      >
        {email}
      </a>

      <div className="mt-8 h-px bg-white/20 lg:absolute lg:left-[100px] lg:top-[224px] lg:mt-0 lg:w-[1719px]" />

      <p className="mt-8 text-[16px] tracking-[-0.03em] lg:absolute lg:left-[756px] lg:top-[602px] lg:mt-0 lg:text-[20px]">
        Copyright © 2026 Webixus. All rights reserved.
      </p>

      {/* Big wordmark printed in halftone dots: they part around the pointer and glow brand green */}
      <div data-reveal="fade" className="relative -mx-6 mt-10 h-[26vw] lg:absolute lg:left-0 lg:top-[640px] lg:mx-0 lg:mt-0 lg:h-[360px] lg:w-full">
        <HalftoneWordmarkFooter
          as="div"
          showTop={false}
          wordmark="WEBIXUS"
          preset="webixus"
          fontFamily="var(--font-display)"
          fontWeight={500}
          fit={0.92}
          padBottom={0.1}
          grain={0.35}
          height=""
          className="h-full"
        />
      </div>
    </footer>
  );
}
