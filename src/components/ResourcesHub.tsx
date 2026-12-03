import Link from "next/link";
import { ScrollText } from "@/components/ScrollWords";

const PILL =
  "flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]";

const RESOURCES = [
  {
    title: "Blog & Insights",
    text: "Practical articles on branding, web design, AI and digital marketing to help your business grow.",
    href: "/blog",
    cta: "Read the blog",
    cls: "bg-cream",
  },
  {
    title: "Our Services",
    text: "Explore AI, Content, Web, and Brand & Marketing Solutions and find the right starting point for your business.",
    href: "/services#offers",
    cta: "View services",
    cls: "bg-white border border-black/10",
  },
  {
    title: "Services Overview",
    text: "Explore every Webixus capability, from marketing and design to software, video and automation.",
    href: "/services",
    cta: "Explore services",
    cls: "bg-[#f0f1fe]",
  },
  {
    title: "Brand Identity Guide",
    text: "See how we build brand identities that communicate your value and help your business stand out.",
    href: "/services/brand-identity",
    cta: "Learn more",
    cls: "bg-[#f0f1fe]",
  },
  {
    title: "Case Studies",
    text: "Real projects and distinctive digital experiences created around each client's unique goals.",
    href: "/portfolio",
    cta: "View our work",
    cls: "bg-cream",
  },
  {
    title: "Frequently Asked Questions",
    text: "Answers about costs, timelines, revisions and how we work, all before you start a project.",
    href: "#faq",
    cta: "Read the FAQs",
    cls: "bg-white border border-black/10",
  },
];

// Soft colour each card turns on hover: green, blue, yellow, pink.
const HOVER_TINTS = [
  ["#eaf6e0", "#d3ebbf"],
  ["#eaf2fb", "#d3e3f5"],
  ["#fdf6dc", "#f4e6b0"],
  ["#fcebee", "#f5d3da"],
  ["#eaf2fb", "#d3e3f5"],
  ["#eaf6e0", "#d3ebbf"],
] as const;

export default function ResourcesHub() {
  return (
    <section className="relative z-10 -mt-[66px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-24 pt-[60px] lg:px-[197px] lg:pb-[150px] lg:pt-[151px]">
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-0">
        <Link href="/blog" data-reveal className={`${PILL} shrink-0 btn-hover`}>
          Resources
        </Link>
        <ScrollText
          data-reveal
          data-reveal-delay="100"
          className="text-[clamp(24px,2.3vw,44px)] lg:text-[44px] leading-[1.364] tracking-[-0.045em] text-black lg:ml-auto lg:w-[1019px]" text="Everything you need to plan your next digital project, from guides and pricing to real work and honest answers, all in one place." />
      </div>

      <div className="mt-16 grid gap-[30px] md:grid-cols-2 lg:mt-[100px] lg:grid-cols-3">
        {RESOURCES.map((r, i) => (
          <Link
            key={r.title}
            href={r.href}
            data-reveal
            data-reveal-delay={(i % 3) * 120}
            className={`lift tint-card group relative flex min-h-[300px] flex-col rounded-[20px] p-[30px] ${r.cls}`}
            style={{ ["--tint" as string]: HOVER_TINTS[i % HOVER_TINTS.length][0], ["--tint-line" as string]: HOVER_TINTS[i % HOVER_TINTS.length][1] }}
          >
            <span className="font-serif text-[32px] font-medium leading-[40px] tracking-[-0.012em] text-black">
              {r.title}
            </span>
            <span className="mt-4 text-[16px] leading-6 text-[#191a16]">{r.text}</span>
            <span className="mt-auto flex items-center gap-3 pt-8 text-[16px] font-semibold text-black">
              {r.cta}
              <span
                aria-hidden
                className="flex size-[38px] items-center justify-center rounded-full bg-lime transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
