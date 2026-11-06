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
      <span className="flex h-16 w-[250px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] lg:absolute lg:left-[200px] lg:top-[151px]">
        Webixus Solutions
      </span>

      <h2 className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] text-white lg:absolute lg:left-[893px] lg:top-[151px] lg:mt-0 lg:w-[843px]">
        Digital solutions designed to help businesses{" "}
        <span className="text-[#cbcbcb]">turn online traffic into qualified leads, customers</span>
      </h2>

      <div className="mt-12 grid grid-cols-[repeat(auto-fit,486px)] justify-center gap-[30px] lg:absolute lg:left-[200px] lg:top-[417px] lg:mt-0 lg:grid-cols-[repeat(3,486px)] lg:gap-x-[31px] lg:justify-start">
        {SERVICES.map((s) => (
          <article key={s.title} className="relative h-[359px] w-[486px] max-w-full overflow-hidden rounded-[20px] bg-[#fbfef3]">
            <div className="absolute right-[30px] top-[30px] size-[43px]">
              <Image src="/assets/core/growth-icon.svg" alt="" fill unoptimized className="max-w-none" />
            </div>

            <h3
              className={`absolute left-[31px] -translate-y-1/2 text-[36px] leading-[50px] tracking-[-0.012em] ${
                s.serif ? "font-serif font-medium" : "font-display"
              } ${s.titleMaxWidth ? "" : "whitespace-nowrap"}`}
              style={{ top: s.titleMaxWidth ? 120 : 145, maxWidth: s.titleMaxWidth }}
            >
              {s.title}
            </h3>

            <p className="absolute left-[30px] right-[30px] top-[190px] text-[16px] leading-6">{s.text}</p>

            <div className="absolute left-[30px] right-[30px] top-[258px] flex flex-col gap-[10px]">
              {[s.chips.slice(0, s.chips.length === 5 ? 3 : 2), s.chips.slice(s.chips.length === 5 ? 3 : 2)].map((row, r) => (
                <ul key={r} className="flex gap-[11px] whitespace-nowrap">
                  {row.map(([label, lime]) => (
                    <li
                      key={label}
                      className={`flex h-[30px] items-center rounded-[40px] px-[18px] text-[20px] leading-5 text-[#0a0a0a] ${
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
