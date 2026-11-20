import Image from "next/image";

// [label, left, right, top, filled] — insets measured on the 486px-wide Figma card.
type Tag = [string, number, number, number, boolean];

const SERVICES: {
  title: string;
  text: string;
  col: number;
  row: number;
  titleTop: number;
  tags: Tag[];
}[] = [
  {
    title: "Digital Marketing",
    text: "Marketing campaigns and organic growth strategies developed around business goals and target audiences.",
    col: 0,
    row: 0,
    titleTop: 145,
    tags: [
      ["Paid Marketing", 30.04, 285.96, 258.43, true],
      ["SEO", 211.04, 195.96, 258.43, false],
      ["AEO", 301.04, 105.96, 258.43, true],
      ["Growth Strategy", 30.04, 265.96, 298.43, false],
      ["Analytics", 231.04, 132.96, 298.43, true],
    ],
  },
  {
    title: "Visual Designing",
    text: "Branding and visual experiences that establish a consistent identity across digital platforms.",
    col: 1,
    row: 0,
    titleTop: 145,
    tags: [
      ["UI/UX Design", 30, 305, 258, true],
      ["Mobile App Design", 191, 89, 258, false],
      ["Website Design", 30, 285, 298, false],
      ["Brand Strategy", 211, 111, 298, true],
    ],
  },
  {
    title: "Video Production",
    text: "Video content designed to communicate products, engage audiences and strengthen brand visibility.",
    col: 2,
    row: 0,
    titleTop: 145,
    tags: [
      ["Short-Form Editing", 30, 262, 258, true],
      ["Promotional Videos", 234, 52, 258, false],
      ["Product Videos", 30, 283, 298, false],
      ["Reels & TikToks", 213, 109, 298, true],
    ],
  },
  {
    title: "Software Development",
    text: "Custom software for businesses that need functionality beyond standard tools and ready-made platforms.",
    col: 0,
    row: 1,
    titleTop: 145,
    tags: [
      ["Web Applications", 30, 273, 258, true],
      ["Custom Solutions", 223, 82, 258, false],
      ["SaaS Platforms", 30, 292, 298, false],
      ["API Integrations", 204, 112, 298, true],
    ],
  },
  {
    title: "Client Acquisition Systems",
    text: "Digital systems to identify prospects, generate leads and convert interest into business opportunities.",
    col: 1,
    row: 1,
    titleTop: 145,
    tags: [
      ["Lead Funnels", 30, 305, 258, true],
      ["B2B Lead Generation", 191, 59, 258, false],
      ["Prospect Research", 30, 260, 298, false],
      ["Database Building", 236, 59, 298, true],
    ],
  },
  {
    title: "Intelligent Automation Systems",
    text: "Automation and AI solutions that connect business tools and reduce manual work.",
    col: 2,
    row: 1,
    titleTop: 120,
    tags: [
      ["AI Agents", 30, 338, 258, true],
      ["Marketing Automation", 158, 100, 258, false],
      ["CRM Automation", 30, 273, 298, false],
      ["AI Workflows", 223, 129, 298, true],
    ],
  },
];

const COL_LEFT = [200, 717, 1233];
const ROW_TOP = [417, 806];

export default function ServicesSolutions() {
  return (
    <section
      id="solutions"
      className="relative z-10 -mt-[111px] w-full rounded-t-[50px] bg-black px-6 pb-40 pt-[160px] lg:h-[1402px] lg:p-0"
    >
      <span data-reveal className="flex h-16 w-[250px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] lg:absolute lg:left-[200px] lg:top-[151px]">
        Webixus Solutions
      </span>
      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] text-white lg:absolute lg:left-[893px] lg:top-[213px] lg:mt-0 lg:w-[843px]">
        Digital solutions designed to help businesses{" "}
        <span className="text-[#cbcbcb]">turn online traffic into qualified leads, customers</span>
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-0 lg:block">
        {SERVICES.map((s) => (
          <article
            key={s.title}
            data-reveal
            data-reveal-delay={s.col * 120}
            className="lift group relative h-[359px] overflow-hidden rounded-[20px] bg-[#fbfef3] mx-auto w-[486px] max-w-full lg:absolute lg:left-[var(--l)] lg:top-[var(--t)] lg:mx-0"
            style={{
              ["--l" as string]: `${COL_LEFT[s.col]}px`,
              ["--t" as string]: `${ROW_TOP[s.row]}px`,
            }}
          >
            <Image
              src="/assets/core/growth-icon.svg"
              alt=""
              width={43}
              height={43}
              unoptimized
              className="absolute right-[30px] top-[30px] max-w-none transition-transform duration-500 ease-out group-hover:rotate-90"
            />
            <h3
              className="absolute left-[30.78px] right-[110px] -translate-y-1/2 font-display text-[36px] leading-[50px] tracking-[-0.012em] text-black"
              style={{ top: s.titleTop }}
            >
              {s.title}
            </h3>
            <p className="absolute left-[30px] right-[39px] top-[190px] text-[16px] leading-6 text-black">
              {s.text}
            </p>
            {s.tags.map(([label, left, right, top, filled]) => (
              <span
                key={label}
                className={`absolute flex h-[30px] items-center justify-center whitespace-nowrap rounded-[40px] text-[17px] leading-5 text-[#0a0a0a] ${
                  filled ? "bg-lime/20" : "bg-[#f6f6f6]"
                }`}
                style={{ left, width: 486 - left - right, top }}
              >
                {label}
              </span>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}
