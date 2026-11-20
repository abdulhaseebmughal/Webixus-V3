import Image from "next/image";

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
    <section className="relative w-full rounded-[50px] bg-black px-6 py-16 lg:h-[1316px] lg:p-0">
      <span data-reveal className="flex h-16 w-[250px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] lg:absolute lg:left-[200px] lg:top-[151px]">
        Webixus Solutions
      </span>

      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] text-white lg:absolute lg:left-[893px] lg:top-[151px] lg:mt-0 lg:w-[843px]">
        Digital solutions designed to help businesses{" "}
        <span className="text-[#cbcbcb]">turn online traffic into qualified leads, customers</span>
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-[30px] lg:absolute lg:left-[200px] lg:top-[417px] lg:mt-0 lg:grid-cols-[repeat(3,486px)] lg:gap-x-[31px] lg:justify-start">
        {SERVICES.map((s, i) => (
          <article
            key={s.title}
            data-reveal
            data-reveal-delay={(i % 3) * 120}
            className="lift group relative w-full overflow-hidden rounded-[20px] bg-[#fbfef3] px-[30px] pb-[30px] pt-[96px] lg:h-[359px] lg:w-[486px] lg:p-0"
          >
            <div className="absolute right-[30px] top-[30px] size-[43px] transition-transform duration-500 ease-out group-hover:rotate-90">
              <Image src="/assets/core/growth-icon.svg" alt="" fill unoptimized className="max-w-none" />
            </div>

            <h3
              className={`text-[30px] leading-[40px] tracking-[-0.012em] lg:absolute lg:left-[31px] lg:-translate-y-1/2 lg:text-[36px] lg:leading-[50px] ${
                s.serif ? "font-serif font-medium" : "font-display"
              } ${s.titleMaxWidth ? "" : "lg:whitespace-nowrap"}`}
              style={{ top: s.titleMaxWidth ? 120 : 145, maxWidth: s.titleMaxWidth }}
            >
              {s.title}
            </h3>

            <p className="mt-4 text-[16px] leading-6 lg:absolute lg:left-[30px] lg:right-[30px] lg:top-[190px] lg:mt-0">{s.text}</p>

            <div className="mt-6 flex flex-wrap gap-[10px] lg:absolute lg:flex-col lg:flex-nowrap lg:left-[30px] lg:right-[30px] lg:top-[258px] lg:mt-0">
              {[s.chips.slice(0, s.chips.length === 5 ? 3 : 2), s.chips.slice(s.chips.length === 5 ? 3 : 2)].map((row, r) => (
                <ul key={r} className="contents lg:flex lg:gap-[11px]">
                  {row.map(([label, lime]) => (
                    <li
                      key={label}
                      className={`flex h-[30px] items-center whitespace-nowrap rounded-[40px] px-[14px] text-[16px] leading-5 text-[#0a0a0a] lg:px-[18px] lg:text-[20px] ${
                        lime ? "bg-[rgba(188,234,62,0.2)]" : "bg-[#f6f6f6]"
                      }`}
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
