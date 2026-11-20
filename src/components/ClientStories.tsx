import Image from "next/image";

type Story = {
  quote: readonly string[];
  name: string;
  role: string;
  avatar: string;
  icon: string;
  iconSize: readonly [number, number];
  theme: {
    card: string;
    text: string;
    name: string;
    role: string;
    nameWeight: string;
  };
  bg?: string;
  /** Position and tilt of the card on the 1920px canvas (from Figma). */
  pos: { left: number; top: number; rotate: number };
};

const STORIES: Story[] = [
  {
    quote: [
      "Our previous campaigns felt like throwing spaghetti at",
      "the wall. The team at Webixus brought incredible",
      "discipline and data analysis to our budget. They",
      "reduced our Customer Acquisition Cost",
    ],
    name: "Alistair Finch",
    role: "Chief Operating Officer (COO)",
    avatar: "avatar-2.png",
    icon: "quote-dark-a.svg",
    iconSize: [59, 51],
    theme: {
      card: "bg-white drop-shadow-[0px_28px_32px_rgba(0,0,0,0.04)]",
      text: "text-[#080d0d]",
      name: "text-[#080d0d]",
      role: "text-[#6f7781]",
      nameWeight: "font-normal",
    },
    pos: { left: -418.1, top: 540, rotate: -2 },
  },
  {
    quote: [
      "They delivered a comprehensive strategy that",
      "immediately focused our entire team. The difference",
      "in our engagement metrics was noticeable within the",
      "first 60 days, giving us the confidence we to scale.",
    ],
    name: "Edward Hayes",
    role: "Chief Operating Officer (COO)",
    avatar: "avatar-1.png",
    icon: "quote-light.svg",
    iconSize: [59, 49],
    bg: "card1-bg.png",
    theme: {
      card: "",
      text: "text-white",
      name: "text-white",
      role: "text-[#6f7781]",
      nameWeight: "font-semibold",
    },
    pos: { left: 520.7, top: 494.2, rotate: 0 },
  },
  {
    quote: [
      "The creative concepts they developed for our new",
      "product launch were fresh, engaging, and perfectly on",
      "brand. They really understood our target audience",
      "better than we did!",
    ],
    name: "James O'Connell",
    role: "Founder & Head of Strategy",
    avatar: "avatar-3.png",
    icon: "quote-dark-b.svg",
    iconSize: [59, 51],
    theme: {
      card: "bg-[#f0f1fe]",
      text: "text-[#111616]",
      name: "text-[#111616]",
      role: "text-[#576739]",
      nameWeight: "font-semibold",
    },
    pos: { left: 1501.1, top: 524.5, rotate: 4 },
  },
];

// Each tilted desktop card drifts at a slightly different speed while scrolling.
const PARALLAX = [0.04, 0.07, 0.05];
// Cards appear one after another: centre first, then left, then right.
const REVEAL_ORDER = [1, 0, 2];

/** Phone/tablet version: fluid width, content in normal flow, quote lines re-wrap. */
function MobileStoryCard({ s }: { s: Story }) {
  return (
    <figure
      className={`relative w-[85%] max-w-[560px] shrink-0 snap-start overflow-hidden rounded-[20px] p-7 sm:p-10 ${s.theme.card}`}
    >
      {s.bg && (
        <Image src={`/assets/stories/${s.bg}`} alt="" fill sizes="560px" className="object-cover" />
      )}
      <div className="relative">
        <Image
          src={`/assets/stories/${s.icon}`}
          alt=""
          width={Math.round(s.iconSize[0])}
          height={Math.round(s.iconSize[1])}
          unoptimized
          className="h-[36px] w-auto sm:h-[44px]"
          style={{ width: "auto" }}
        />
        <blockquote className={`mt-6 text-[18px] leading-[28px] sm:text-[22px] sm:leading-[34px] ${s.theme.text}`}>
          <p>{s.quote.join(" ")}</p>
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-4">
          <Image
            src={`/assets/stories/${s.avatar}`}
            alt=""
            width={56}
            height={56}
            className="size-[56px] shrink-0 rounded-full object-cover"
          />
          <span className="flex flex-col">
            <span className={`text-[20px] leading-[26px] ${s.theme.name} ${s.theme.nameWeight}`}>{s.name}</span>
            <span className={`text-[15px] leading-[22px] ${s.theme.role}`}>{s.role}</span>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

function StoryCard({ s, desktop, index = 0 }: { s: Story; desktop: boolean; index?: number }) {
  if (!desktop) return <MobileStoryCard s={s} />;
  const place = desktop
    ? {
        left: s.pos.left,
        top: s.pos.top,
        transform: `rotate(${s.pos.rotate}deg)`,
        // After growing in, the cards gently rise one after another in a loop.
        ["--loop-delay" as string]: `${1.6 + REVEAL_ORDER[index] * 3}s`,
      }
    : undefined;
  return (
    <figure
      data-parallax={desktop ? PARALLAX[index] : undefined}
      data-reveal="pop"
      data-reveal-delay={REVEAL_ORDER[index] * 280}
      className={`story-loop ${desktop ? "absolute" : "relative snap-start"} h-[475px] w-[864px] shrink-0 rounded-[25.78px] ${s.theme.card}`}
      style={place}
    >
      {s.bg && (
        <Image
          src={`/assets/stories/${s.bg}`}
          alt=""
          fill
          sizes="864px"
          className="rounded-[25.78px] object-cover"
        />
      )}
      <Image
        src={`/assets/stories/${s.icon}`}
        alt=""
        // Whole-pixel attributes (the inline style keeps the exact size) so Next's size check stays quiet.
        width={Math.round(s.iconSize[0])}
        height={Math.round(s.iconSize[1])}
        unoptimized
        className="absolute left-[51.56px] top-[51.56px] max-w-none"
        style={{ width: s.iconSize[0], height: s.iconSize[1] }}
      />
      <blockquote
        className={`absolute left-[51.56px] top-[139.7px] text-[29.26px] leading-[43.314px] ${s.theme.text}`}
      >
        {s.quote.map((line) => (
          <p key={line} className="whitespace-nowrap">
            {line}
          </p>
        ))}
      </blockquote>
      <Image
        src={`/assets/stories/${s.avatar}`}
        alt=""
        width={72}
        height={72}
        className="absolute left-[51.56px] top-[351.5px] size-[72px] rounded-full object-cover"
      />
      <figcaption>
        <span
          className={`absolute left-[139.2px] top-[355.8px] whitespace-nowrap text-[25.5px] leading-[28.876px] ${s.theme.name} ${s.theme.nameWeight}`}
        >
          {s.name}
        </span>
        <span
          className={`absolute left-[139.2px] top-[389.9px] whitespace-nowrap text-[20px] leading-[28.876px] ${s.theme.role}`}
        >
          {s.role}
        </span>
      </figcaption>
    </figure>
  );
}

export default function ClientStories() {
  return (
    <section className="relative w-full overflow-hidden px-6 py-16 lg:h-[1120px] lg:p-0">
      <span data-reveal className="flex h-16 w-[200px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] lg:absolute lg:left-[203px] lg:top-[150px]">
        Client Stories
      </span>

      <h2 data-reveal data-reveal-delay="100" className="mt-8 whitespace-normal font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] lg:absolute lg:left-[902px] lg:top-[150px] lg:mt-0 lg:w-[749px] lg:whitespace-nowrap">
        How We&apos;ve Helped Clients Thrive
      </h2>
      <p data-reveal data-reveal-delay="200" className="mt-4 text-[20px] leading-[30px] lg:absolute lg:left-[902px] lg:top-[232px] lg:mt-0 lg:w-[818px] lg:text-[28px] lg:leading-[36px] lg:tracking-[-0.006em]">
        Feedback from clients who have worked with Webixus, sharing their experiences with project
        delivery, communication and final results.
      </p>

      {/* Small screens: horizontally scrollable row. */}
      <div data-reveal className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:hidden">
        {[STORIES[1], STORIES[0], STORIES[2]].map((s, i) => (
          <StoryCard key={s.name} s={s} desktop={false} index={i} />
        ))}
      </div>

      {/* Desktop: tilted cards positioned on the 1920px canvas, centred in the viewport. */}
      <div className="absolute left-1/2 top-0 hidden h-full w-[1920px] -translate-x-1/2 lg:block">
        {STORIES.map((s, i) => (
          <StoryCard key={s.name} s={s} desktop index={i} />
        ))}
      </div>
    </section>
  );
}
