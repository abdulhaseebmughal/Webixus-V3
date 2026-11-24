import Image from "next/image";
import Link from "next/link";

type Insets = readonly [string, string, string, string]; // top right bottom left (Figma values)

const V = ["bdca1", "1e97f", "9a2cb", "501eb"] as const;

const CMD_ICON = {
  discover: {
    first: "62b81",
    insets: [
      ["calc(12.7% - 0.75px)", "calc(83.29% + 0.67px)", "calc(83.47% + 0.67px)", "calc(12.69% - 0.75px)"],
      ["calc(16.53% - 0.67px)", "calc(87.31% + 0.75px)", "calc(80.59% + 0.61px)", "calc(9.68% - 0.81px)"],
      ["calc(9.83% - 0.8px)", "calc(87.31% + 0.75px)", "calc(87.3% + 0.75px)", "calc(9.68% - 0.81px)"],
      ["calc(9.83% - 0.8px)", "calc(80.28% + 0.61px)", "calc(87.3% + 0.75px)", "calc(16.71% - 0.67px)"],
      ["calc(16.53% - 0.67px)", "calc(80.28% + 0.61px)", "calc(80.59% + 0.61px)", "calc(16.71% - 0.67px)"],
    ],
  },
  strategize: {
    first: "03b8c",
    insets: [
      ["14.57%", "83.47%", "81.59%", "12.52%"],
      ["18.41%", "87.48%", "78.72%", "9.51%"],
      ["11.7%", "87.48%", "85.43%", "9.51%"],
      ["11.7%", "80.45%", "85.43%", "16.53%"],
      ["18.41%", "80.45%", "78.72%", "16.53%"],
    ],
  },
  launch: {
    first: "62b81",
    insets: [
      ["calc(14.57% - 0.71px)", "calc(83.45% + 0.67px)", "calc(81.59% + 0.63px)", "calc(12.53% - 0.75px)"],
      ["calc(18.41% - 0.63px)", "calc(87.47% + 0.75px)", "calc(78.72% + 0.57px)", "calc(9.52% - 0.81px)"],
      ["calc(11.7% - 0.77px)", "calc(87.47% + 0.75px)", "calc(85.43% + 0.71px)", "calc(9.52% - 0.81px)"],
      ["calc(11.7% - 0.77px)", "calc(80.44% + 0.61px)", "calc(85.43% + 0.71px)", "calc(16.55% - 0.67px)"],
      ["calc(18.41% - 0.63px)", "calc(80.44% + 0.61px)", "calc(78.72% + 0.57px)", "calc(16.55% - 0.67px)"],
    ],
  },
} satisfies Record<string, { first: string; insets: readonly Insets[] }>;

export function CmdIcon({ variant }: { variant: keyof typeof CMD_ICON }) {
  const { first, insets } = CMD_ICON[variant];
  const files = [first, ...V];
  // The insets are percentages of the original 357x374 card, so they are resolved
  // against a fixed box of that size; the icon stays undistorted when the card is fluid.
  return (
    <div className="pointer-events-none absolute left-0 top-0 h-[374px] w-[357px]">
      {insets.map((ins, i) => (
        <div
          key={i}
          className="absolute"
          style={{ top: ins[0], right: ins[1], bottom: ins[2], left: ins[3] }}
        >
          <div className={`absolute ${i === 0 ? "inset-[-6.62%]" : "inset-[-8.82%]"}`}>
            <Image src={`/assets/core/cmd-${files[i]}.svg`} alt="" fill unoptimized className="max-w-none" />
          </div>
        </div>
      ))}
    </div>
  );
}

export type Card = {
  title: string;
  icon: keyof typeof CMD_ICON | "growth";
  text: string;
  textY: number;
  right: number;
  titleY: number;
  highlight?: boolean;
};

export const CARDS: Card[] = [
  {
    title: "Discover",
    icon: "discover",
    text: "Understand your goals, audience, challenges, and opportunities.",
    textY: 312.37,
    right: 68.92,
    titleY: 139.74,
  },
  {
    title: "Strategize",
    icon: "strategize",
    text: "Create a tailored digital strategy built around your business objectives.",
    textY: 312.37,
    right: 50.88,
    titleY: 139.74,
  },
  {
    title: "Design & Develop",
    icon: "growth",
    text: "Bring your vision to life through thoughtful design, technology, and development.",
    textY: 306.85,
    right: 32.7,
    titleY: 140.74,
    highlight: true,
  },
  {
    title: "Launch & Scale",
    icon: "launch",
    text: "Deploy, optimize, measure, and continuously improve for sustainable growth.",
    textY: 306.37,
    right: 50.54,
    titleY: 139.74,
  },
];

// Soft hover tints, one per card: light blue, yellow, pink, green.
const TINTS = [
  ["#eaf2fb", "#d3e3f5"],
  ["#fdf6dc", "#f4e6b0"],
  ["#fcebee", "#f5d3da"],
  ["#eaf6e0", "#d3ebbf"],
] as const;

export default function CoreValue() {
  return (
    <section className="relative w-full px-6 py-16 lg:h-[906px] lg:p-0">
      <Link href="/about" data-reveal className="flex h-16 w-[214px] items-center justify-center rounded-[40px] border border-black text-[20px] leading-5 text-[#0a0a0a] lg:absolute lg:left-[201px] lg:top-[150px] btn-hover">
        Our Core Value
      </Link>

      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] lg:absolute lg:left-[980px] lg:top-[150px] lg:mt-0 lg:w-[739px]">
        Built Around Your Business, Not a One Size Fits All Package
      </h2>

      <CoreCards className="mt-12 lg:absolute lg:left-[201px] lg:top-[381px] lg:mt-0" />
    </section>
  );
}

export function CoreCards({
  cards = CARDS,
  titleSize = "text-[36px]",
  className = "",
}: {
  cards?: Card[];
  titleSize?: string;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[30px] lg:grid-cols-[repeat(4,357px)] lg:justify-start ${className}`}
    >
      {cards.map((c, i) => (
        <article
          key={c.title}
          data-reveal
          data-reveal-delay={i * 120}
          style={{ ["--tint" as string]: TINTS[i % 4][0], ["--tint-line" as string]: TINTS[i % 4][1] }}
          className={`lift tint-card relative h-[374px] w-full overflow-hidden lg:w-[357px] rounded-[20px] ${
            c.highlight ? "border border-[#fbfef3] bg-[#fbfef3]" : "border border-[#fbfef3] bg-cream"
          }`}
        >
          {c.icon === "growth" ? (
            <div className="absolute left-[30px] top-[39.65px] size-[43px]">
              <Image src="/assets/core/growth-icon.svg" alt="" fill unoptimized className="max-w-none" />
            </div>
          ) : (
            <CmdIcon variant={c.icon} />
          )}
          <h3
            className={`absolute left-[30px] right-[30px] -translate-y-1/2 font-serif lg:right-auto lg:whitespace-nowrap ${titleSize} font-medium leading-[50px] tracking-[-0.012em]`}
            style={{ top: c.titleY }}
          >
            {c.title}
          </h3>
          <p
            className="absolute left-[30px] -translate-y-1/2 text-[16px] leading-6"
            style={{ top: c.textY, right: c.right }}
          >
            {c.text}
          </p>
        </article>
      ))}
    </div>
  );
}
