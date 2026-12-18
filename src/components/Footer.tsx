import Image from "next/image";
// Secondary for now: the older service areas (src/data/services.ts)
// import { SERVICES as SERVICE_DATA, serviceHref } from "@/data/services";
import { SERVICE_PAGES as SERVICE_DATA, servicePageHref } from "@/data/service-pages";
import NewsletterForm from "@/components/NewsletterForm";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";

// [label, centre-y relative to the footer top]
const COMPANY: [string, number][] = [
  ["About", 310.2],
  ["Case Studies", 336.9],
  ["Services", 364.1],
  ["FAQ", 391.8],
  ["Privacy Policy", 419],
  ["Terms of Service", 446.2],
];
// One line per service, the same 27.2px apart as the other columns
const SERVICE_Y = [309.7, 336.9, 364.1, 391.3, 418.5];
const SERVICES: [string, number][] = SERVICE_DATA.map((s, i) => [s.name, SERVICE_Y[i]]);
const SOCIAL: [string, number][] = [
  ["LinkedIn", 310.2],
  ["Twitter", 337.4],
  ["Behance", 364.6],
  ["Instagram", 391.8],
  ["Dribbble", 419],
];

const LOGO = [
  { f: "059e8", l: 142.85, w: 41.31, h: 86.67 },
  { f: "0da34", l: 124.99, w: 29.19, h: 44.7 },
  { f: "56605", l: 133.25, w: 35.85, h: 65.63 },
];

// The green W mark of the full logo (px values derived from the Figma frame). EBIXUS is set as text in Didot.
const FULL_LOGO = [
  { f: "9a3e5", l: 114.05, t: 91.55, w: 34.83, h: 86.67 },
  { f: "cfe13", l: 99.07, t: 91.55, w: 24.61, h: 44.7 },
  { f: "a994d", l: 105.98, t: 91.55, w: 30.23, h: 65.63 },
];

// Where each footer label points. Labels without an entry (legal pages, social
// profiles) have no destination yet and render as plain text until a URL is added here.
const HREFS: Record<string, string> = {
  About: "/about",
  "Case Studies": "/portfolio",
  Services: "/services",
  // The full FAQ lives on Resources (not every page has one)
  FAQ: "/resources#faq",
  "Privacy Policy": "/privacy-policy",
  "Terms of Service": "/terms-of-service",
  LinkedIn: "https://www.linkedin.com/company/webixus",
  ...Object.fromEntries(SERVICE_DATA.map((s) => [s.name, servicePageHref(s)])),
};

// External links open in a new tab.
const external = (href?: string) =>
  href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

const LINK_HOVER = "transition-opacity duration-200 hover:opacity-60";

function Column({ items, left }: { items: [string, number][]; left: number }) {
  return (
    <>
      {items.map(([label, y]) => (
        <a
          key={label}
          href={HREFS[label]}
          {...external(HREFS[label])}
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
          <a href={HREFS[label]} {...external(HREFS[label])} className={HREFS[label] ? LINK_HOVER : ""}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer({
  email = "haseeb@webixus.com",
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
        <div className="relative h-[90px] lg:absolute lg:left-[99px] lg:top-[90.9px] lg:h-[87px] lg:w-[330px]">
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
          <span aria-hidden className="absolute left-[54px] top-[0.65px] font-didot text-[64px] font-medium leading-[70px] tracking-[0.01em] text-white sm:text-[76px]">EBIXUS</span>
        </div>
      )}

      <h2 data-reveal className="mt-6 text-[clamp(32px,2.4vw,46px)] lg:text-[46px] leading-[1.1] tracking-[-0.022em] lg:absolute lg:left-[99px] lg:top-[298px] lg:mt-0">
        Stay connected
      </h2>
      <p className="mt-3 max-w-[544px] text-[16px] leading-[20.8px] tracking-[-0.04em] opacity-60 lg:absolute lg:left-[99px] lg:top-[379px] lg:mt-0">
        One practical AI growth idea a week. No spam.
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
        href={`mailto:${email}`}
        className="mt-8 block font-[Inter,sans-serif] text-[clamp(22px,1.7vw,32px)] lg:text-[32px] leading-[55px] tracking-[-0.06em] lg:absolute lg:right-[139px] lg:top-[120px] lg:mt-0 lg:text-right"
      >
        {email}
      </a>

      <div className="mt-8 h-px bg-white/20 lg:absolute lg:left-[100px] lg:top-[224px] lg:mt-0 lg:w-[1719px]" />

      {/* Copyright in the middle and the two partner logos (public/Footer) in the right corner, on the same line.
          Get has dark lettering, so it sits on a light chip. On phones they simply follow each other. */}
      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 lg:contents">
        <p className="text-[16px] tracking-[-0.03em] lg:absolute lg:left-[756px] lg:top-[602px] lg:text-[20px]">Copyright © 2026 Webixus. All rights reserved.</p>
        <span className="flex items-center gap-3 lg:absolute lg:right-[100px] lg:top-[598px]">
          <span className="flex h-[36px] items-center rounded-[8px] bg-white px-2.5">
            <Image src="/Footer/Get.webp" alt="Get Digital Marketing Service" width={520} height={146} className="h-[24px] w-auto" />
          </span>
          <Image src="/Footer/Flowmic.png" alt="Flowamic" width={230} height={66} className="h-[36px] w-auto rounded-[8px]" />
        </span>
      </div>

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
