import Link from "next/link";
import ServiceStack from "@/components/ServiceStack";

type Chip = readonly [label: string, lime: boolean];

type Service = {
  title: string;
  text: string;
  chips: readonly Chip[];
  serif?: boolean; // title uses the heavier serif face in the design
  titleMaxWidth?: number;
};

const SERVICES: Service[] = [
  {
    title: "Design & Develop",
    text: "Marketing campaigns and organic growth strategies developed around business goals and target audiences.",
    chips: [
      ["Paid Marketing", true],
      ["SEO", false],
      ["AEO", true],
      ["Growth Strategy", false],
      ["Analytics", true],
    ],
  },
  {
    title: "Visual Designing",
    serif: true,
    text: "Branding and visual experiences that establish a consistent identity across digital platforms.",
    chips: [
      ["UI/UX Design", true],
      ["Mobile App Design", false],
      ["Website Design", false],
      ["Brand Strategy", true],
    ],
  },
  {
    title: "Video Production",
    text: "Video content designed to communicate products, engage audiences and strengthen brand visibility.",
    chips: [
      ["Short-Form Editing", true],
      ["Promotional Videos", false],
      ["Product Videos", false],
      ["Reels & TikToks", true],
    ],
  },
  {
    title: "Software Development",
    text: "Custom software for businesses that need functionality beyond standard tools and ready-made platforms.",
    chips: [
      ["Web Applications", true],
      ["Custom Solutions", false],
      ["SaaS Platforms", false],
      ["API Integrations", true],
    ],
  },
  {
    title: "Client Acquisition Systems",
    text: "Digital systems to identify prospects, generate leads and convert interest into business opportunities.",
    chips: [
      ["Lead Funnels", true],
      ["B2B Lead Generation", false],
      ["Prospect Research", false],
      ["Database Building", true],
    ],
  },
  {
    title: "Intelligent Automation Systems",
    titleMaxWidth: 337,
    text: "Automation and AI solutions that connect business tools and reduce manual work.",
    chips: [
      ["AI Agents", true],
      ["Marketing Automation", false],
      ["CRM Automation", false],
      ["AI Workflows", true],
    ],
  },
];

export default function Services() {
  return (
    <section className="relative w-full rounded-[50px] bg-black px-6 py-16 md:px-10 lg:px-[200px] lg:py-[150px]">
      <div className="lg:flex lg:items-start lg:justify-between">
        <Link href="/services" data-reveal className="flex h-16 w-[250px] shrink-0 items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] btn-hover">
          Webixus Solutions
        </Link>

        <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] text-white lg:mt-0 lg:w-[843px]">
          Digital solutions designed to help businesses{" "}
          <span className="text-[#cbcbcb]">turn online traffic into qualified leads, customers</span>
        </h2>
      </div>

      {/* Cards stack up one after another while scrolling */}
      <div className="mt-12 lg:mt-[90px]">
        <ServiceStack
          items={SERVICES.map((s) => ({ title: s.title, text: s.text, chips: s.chips.map(([label, lime]) => ({ label, lime })) }))}
        />
      </div>
    </section>
  );
}
