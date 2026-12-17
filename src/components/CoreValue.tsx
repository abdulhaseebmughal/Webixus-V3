import Image from "next/image";
import { PhotoDeck, type DeckPhoto } from "@/components/ui/photo-deck";
import SectionPill from "@/components/about/SectionPill";

/**
 * How We Work: the real four steps every client goes through, each said in one clear line, as a deck of photos
 * (public/assets/About Work). The same steps as the service pages: Free Growth Check, first call, build, your yes.
 */
const STEPS: DeckPhoto[] = [
  { src: "/assets/About Work/Strategy.png", title: "Your Growth Plan", place: "Start with the Free Growth Check. In about 3 minutes you see where you want to go and what is in the way." },
  { src: "/assets/About Work/Discover.png", title: "First Call", place: "You talk to our founder Abdul Haseeb. There is no sales team. Together you choose what fits you." },
  { src: "/assets/About Work/Design.png", title: "We Build", place: "We build the AI that gets you found and answers in your voice and books the right clients." },
  { src: "/assets/About Work/Laucnch.png", title: "You Approve", place: "Nothing goes live without your yes. Then it works for you while you take the calls." },
];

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
    text: "We learn your goals and your audience and what is holding you back.",
    textY: 312.37,
    right: 68.92,
    titleY: 139.74,
  },
  {
    title: "Strategize",
    icon: "strategize",
    text: "We map the one system that will bring you the most qualified leads.",
    textY: 312.37,
    right: 50.88,
    titleY: 139.74,
  },
  {
    title: "Design & Develop",
    icon: "growth",
    text: "We build your AI and website and content around your voice and brand.",
    textY: 306.85,
    right: 32.7,
    titleY: 140.74,
    highlight: true,
  },
  {
    title: "Launch & Scale",
    icon: "launch",
    text: "We launch and measure and keep improving so results grow every month.",
    textY: 306.37,
    right: 50.54,
    titleY: 139.74,
  },
];

// Soft hover tints, one per card: light blue, yellow, pink, green.
const TINTS = [
  ["#eaf2fb"],
  ["#fdf6dc"],
  ["#fcebee"],
  ["#eaf6e0"],
] as const;

export default function CoreValue() {
  return (
    <section data-tour="process" id="how-we-work" className="relative w-full scroll-mt-[100px] px-6 py-16 md:px-10 lg:px-[200px] lg:py-[150px]">
      {/* The chapter pill, the heading under it, then the steps as a photo deck */}
      <div className="flex justify-center">
        <SectionPill>How we work</SectionPill>
      </div>

      <h2 data-reveal data-reveal-delay="100" className="mx-auto mt-8 max-w-[900px] text-balance text-center font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] lg:mt-[30px]">
        From Your First Question to Booked Calls in Four Steps
      </h2>

      {/* Photos on the left, the step and its line on the right. The reveal sits on this wrapper so it never
          moves the cards the deck animates */}
      <div data-reveal className="mt-12 lg:mt-[80px]">
        <PhotoDeck photos={STEPS} heading="How we work in four steps" reverse />
      </div>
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
          style={{ ["--tint" as string]: TINTS[i % 4][0], ["--ty" as string]: `${c.titleY}px`, ["--py" as string]: `${c.textY}px`, ["--pr" as string]: `${c.right}px` }}
          // Phones and tablets: the card grows with its text. Desktop: the fixed card from the design
          className={`tint-card relative w-full overflow-hidden rounded-[20px] px-[30px] pb-8 pt-[100px] lg:h-[374px] lg:w-[357px] lg:p-0 ${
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
            className={`relative font-serif lg:absolute lg:left-[30px] lg:top-[var(--ty)] lg:-translate-y-1/2 lg:whitespace-nowrap ${titleSize} font-medium leading-[50px] tracking-[-0.012em]`}
          >
            {c.title}
          </h3>
          <p
            className="relative mt-3 text-[16px] leading-6 lg:absolute lg:left-[30px] lg:right-[var(--pr)] lg:top-[var(--py)] lg:mt-0 lg:-translate-y-1/2"
          >
            {c.text}
          </p>
        </article>
      ))}
    </div>
  );
}
