import Image from "next/image";
import Link from "next/link";

type Item = {
  title: string;
  text: string;
  href: string;
  /** Card origin inside the 1200x804 popup. */
  x: number;
  y: number;
  titleDy: number;
  titleW: number;
  dark?: boolean;
};

const ITEMS: Item[] = [
  { title: "Brand identity & design", text: "Create a strong, consistent brand identity with strategic positioning, distinctive visuals, and professional brand assets.", href: "/services/brand-identity", x: 396, y: 38, titleDy: 20, titleW: 184 },
  { title: "SME & business website design", text: "Build modern, responsive business websites that showcase your brand, engage visitors, and support growth.", href: "/services", x: 664, y: 38, titleDy: 25, titleW: 184 },
  { title: "E-commerce development", text: "Create and optimize online stores with seamless shopping, secure payments, smooth migrations, and ongoing support.", href: "/services", x: 932, y: 38, titleDy: 25, titleW: 184 },
  { title: "AI Automation & Marketing", text: "Automate business workflows, customer support, lead management, and daily operations using AI-powered systems", href: "/services", x: 396, y: 291, titleDy: 20, titleW: 184 },
  { title: "Advanced Video Production", text: "Produce engaging videos, ads, animations, and social content with professional editing and AI-enhanced workflows.", href: "/services", x: 664, y: 291, titleDy: 25, titleW: 184 },
  { title: "AI & Search Visibility (SEO + AEO + GEO)", text: "Improve search rankings and AI visibility through SEO, content strategy, local optimization, and structured data.", href: "/services", x: 932, y: 291, titleDy: 25, titleW: 205 },
  { title: "Performance & Growth Marketing", text: "Drive business growth through targeted advertising, conversion optimization, marketing automation, and B2B outreach.", href: "/services", x: 128, y: 544, titleDy: 20, titleW: 184, dark: true },
  { title: "SaaS & Software Development", text: "Build custom software, SaaS products, web applications, dashboards, and integrated digital solutions.", href: "/services", x: 396, y: 544, titleDy: 25, titleW: 184 },
  { title: "AI-Based Business Solutions", text: "Solve business challenges with custom AI tools, intelligent assistants, predictive analytics, and voice agents.", href: "/services", x: 664, y: 544, titleDy: 25, titleW: 205 },
  { title: "Client Acquisition Systems", text: "Attract and convert customers through lead generation, marketing funnels, sales CRM, partnerships, and booking automation.", href: "/services", x: 932, y: 544, titleDy: 25, titleW: 205 },
];

export default function ServicesMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div
      role="menu"
      className="menu-in absolute left-1/2 top-[100px] z-40 hidden h-[804px] w-[1200px] max-w-[calc(100vw-32px)] -translate-x-1/2 overflow-hidden rounded-[20px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.18)] lg:block"
    >
      {/* soft green wash from the Figma popup */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] opacity-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/nav/menu-bg.png"
          alt=""
          className="absolute h-[492.71%] w-[247.64%] max-w-none"
          style={{ left: "106.71%", top: "-528.45%" }}
        />
      </div>

      <p className="absolute left-[30px] top-[43px] w-[315px] font-display text-[44px] leading-[52px] text-black">
        Our Services. Your Next Step.
      </p>
      <p className="absolute left-[30px] top-[167px] w-[289px] text-[16px] leading-6 text-black">
        Not sure what you need? Tell me your idea and I will figure out the rest.
      </p>
      <Link
        href="/contact"
        onClick={onNavigate}
        className="btn-hover absolute left-[30px] top-[334px] flex h-[46px] w-[180px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black"
      >
        Get In Touch
      </Link>

      {ITEMS.map((it) => (
        <Link
          key={it.title}
          href={it.href}
          role="menuitem"
          onClick={onNavigate}
          className={`group absolute h-[223px] w-[238px] overflow-hidden rounded-[10px] border border-[#8bc43d] transition-colors ${
            it.dark ? "text-white" : "bg-white/10 text-black hover:bg-[#8bc43d]/15"
          }`}
          style={{ left: it.x, top: it.y }}
        >
          {it.dark && (
            <Image src="/assets/nav/menu-card.png" alt="" fill sizes="238px" className="object-cover" />
          )}
          <span
            className="absolute left-[20px] font-[Gilroy,Urbanist,sans-serif] text-[22px] font-medium capitalize leading-[30px]"
            style={{ top: it.titleDy, width: it.titleW }}
          >
            {it.title}
          </span>
          <span className="absolute left-[20px] top-[123px] w-[199px] text-[12px] font-medium capitalize leading-5 tracking-[-0.12px]">
            {it.text}
          </span>
        </Link>
      ))}
    </div>
  );
}
