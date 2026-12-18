import Image from "next/image";
import Link from "next/link";
import CardRail from "@/components/CardRail";
import { ArrowUpRight, Briefcase, Check, GraduationCap, Map as MapIcon, Search, ShoppingBag, type LucideIcon } from "lucide-react";

/**
 * Home: who Webixus is for, shown with real people instead of a list of job titles. Everyone here works for themselves
 * or runs their own small business. Each card is tied to what we actually did for them: the service they used, or what
 * the website does for them (an outcome, not the technology). Every line is a confirmed fact from their case study,
 * their own review, or the proof already on the service page (src/data/client-voices.ts, src/data/project-cases.ts,
 * src/data/service-pages.ts proofLine, src/data/stallyckan.ts).
 *
 * The six cards are one sliding row (CardRail): three show at once on desktop, with arrows under the row.
 * The whole card opens their story (a hand cursor anywhere on it). At rest the lower half is white inside a border in
 * the card's own colour; on hover it turns the soft beige and the arrow turns black.
 *
 * The cards use the box look of the service pages (ServiceEngine): a cloud card, a soft graph paper picture with a
 * small drawing of the work, a stepped pixel edge, then an icon chip with the service, the line and the person.
 * Visible copy follows the site rule: no commas, dashes or quotes.
 */

// One soft colour per person, so the six cards read as six different people
const TONES = {
  blue: { bg: "#d9e4ef", ink: "#6b8fb2", soft: "#cfdeec", deep: "#4f7396" },
  sage: { bg: "#d9e5cd", ink: "#7c9f63", soft: "#d2e3c3", deep: "#5d7f45" },
  butter: { bg: "#f1e7c6", ink: "#b99a48", soft: "#ebdeb4", deep: "#86692a" },
  lavender: { bg: "#e3def3", ink: "#8f84bd", soft: "#d9d2ee", deep: "#6459a0" },
  teal: { bg: "#d2e8e3", ink: "#5f9f94", soft: "#c5e0da", deep: "#3d786e" },
  peach: { bg: "#f6ddcc", ink: "#cc8d66", soft: "#f1d0ba", deep: "#a2603b" },
} as const;
type Tone = (typeof TONES)[keyof typeof TONES];
const CARD = "#ebe8e2";

type Kind = "visibility" | "blueprint" | "website";
type Label = { service: string; href?: string; icon: LucideIcon };
const KINDS: Record<Exclude<Kind, "website">, Label> = {
  visibility: { service: "Found Everywhere", href: "/services/ai-visibility", icon: Search },
  blueprint: { service: "The Growth Blueprint", href: "/services/growth-blueprint", icon: MapIcon },
};

/** label: for a website, what it is for that person (the outcome), never just the word website */
type Person = { kind: Kind; tone: Tone; role: string; name: string; business: string; line: string; story: string; image?: string; label?: Label };

const IMG = "/Offers%20images/web%20solution";

const PEOPLE: Person[] = [
  {
    kind: "visibility",
    tone: TONES.blue,
    role: "Business owner",
    name: "Jeanette Kobilsek",
    business: "Stallyckan i Mark",
    line: "Comes up first on ChatGPT and Google AI.",
    story: "/case-studies/stallyckan",
    image: `${IMG}/jenne.jpg`,
  },
  {
    kind: "blueprint",
    tone: TONES.sage,
    role: "Coach",
    name: "Lisa Sjöström",
    business: "Coach and author",
    line: "Says we know exactly how a business gets recommended by AI.",
    story: "/client-voices",
    image: "/clinet%20voice/lisa.jpg",
  },
  {
    kind: "blueprint",
    tone: TONES.butter,
    role: "Publisher",
    name: "Artem Solomakin",
    business: "SWAGG Consulting",
    line: "Paid for the blueprint without being asked.",
    story: "/client-voices",
    image: "/clinet%20voice/artem.jpg",
  },
  {
    kind: "website",
    tone: TONES.lavender,
    role: "Consultant",
    name: "Nneka Akwitti",
    business: "Beth Consulting",
    line: "Turns first interest into a booked consultation.",
    story: "/case-studies/nneka-akwitti",
    image: `${IMG}/neka.jpg`,
    label: { service: "Consulting System", icon: Briefcase },
  },
  {
    kind: "website",
    tone: TONES.teal,
    role: "Strategist",
    name: "Tabiri Augustus",
    business: "AI learning strategist",
    line: "A clear path from his method to a booked free session.",
    story: "/case-studies/tabiri-augustus",
    image: `${IMG}/tabiri.jpg`,
    label: { service: "AI Tutor Platform", icon: GraduationCap },
  },
  {
    kind: "website",
    tone: TONES.peach,
    role: "Founder",
    name: "Rachel Edionwele",
    business: "Wholesome Bliss Bakery",
    line: "Customers now order in one tap on WhatsApp.",
    story: "/case-studies/rachel-edionwele",
    image: `${IMG}/rach.jpg`,
    label: { service: "Business Website", icon: ShoppingBag },
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

// The stepped edge between the picture and the words, as on the service pages: 1 is a square in the card colour
const PIXELS = [
  [0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0],
  [1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1],
];

/** Their photo, or their initials when we have no photo. Sized in container units so it scales with the card. */
function Face({ p, size, tone }: { p: Person; size: number; tone: Tone }) {
  const box = { width: `${size}cqw`, height: `${size}cqw` };
  return p.image ? (
    <span className="relative block shrink-0 overflow-hidden rounded-full" style={box}>
      <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />
    </span>
  ) : (
    <span className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white" style={{ ...box, background: tone.deep, fontSize: `${size * 0.38}cqw` }}>
      {initials(p.name)}
    </span>
  );
}

const Bar = ({ w, mt = 0 }: { w: string; mt?: number }) => (
  <span className="block rounded-full bg-[#eceae6]" style={{ width: w, height: "1.3cqw", marginTop: `${mt}cqw` }} />
);

/** Found Everywhere: an AI answer with them as the first result */
function AnswerArt({ p, tone }: { p: Person; tone: Tone }) {
  return (
    <>
      <div className="flex items-center" style={{ gap: "1.6cqw" }}>
        <span className="rounded-[0.8cqw]" style={{ width: "2.2cqw", height: "2.2cqw", background: tone.ink }} />
        <span className="font-semibold text-[#1f2328]" style={{ fontSize: "2.9cqw" }}>ChatGPT</span>
      </div>
      <div className="ml-auto rounded-[2.4cqw] rounded-br-[0.8cqw] bg-[#f3f1ed]" style={{ width: "52%", padding: "2.4cqw 3cqw", marginTop: "3cqw" }}>
        <Bar w="100%" />
        <Bar w="62%" mt={1.6} />
      </div>
      <div className="flex items-center rounded-[2.4cqw]" style={{ gap: "2.4cqw", padding: "2.4cqw", marginTop: "3cqw", background: tone.soft }}>
        <span className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white" style={{ width: "5cqw", height: "5cqw", fontSize: "2.6cqw", background: tone.deep }}>1</span>
        <Face p={p} size={8} tone={tone} />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-[#1f2328]" style={{ fontSize: "3.1cqw" }}>{p.business}</span>
          <Bar w="70%" mt={1.2} />
        </span>
        <span className="shrink-0 rounded-full bg-lime font-semibold text-black" style={{ fontSize: "2.4cqw", padding: "1cqw 2.2cqw" }}>First answer</span>
      </div>
    </>
  );
}

/** The Growth Blueprint: their plan, from where they want to go to the solution */
function PlanArt({ p, tone }: { p: Person; tone: Tone }) {
  const rows: [string, string, string][] = [
    ["Vision", "#e3ecf5", "#3d5f80"],
    ["Friction", "#f6e5e1", "#a5584a"],
    ["Solution", "#bcea3e", "#0a0a0a"],
  ];
  return (
    <>
      <div className="flex items-center" style={{ gap: "2.4cqw" }}>
        <Face p={p} size={8} tone={tone} />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-[#1f2328]" style={{ fontSize: "3.1cqw" }}>{p.name}</span>
          <Bar w="46%" mt={1.2} />
        </span>
      </div>
      <ul style={{ marginTop: "3.4cqw" }}>
        {rows.map(([label, bg, ink], i) => (
          <li key={label} className="flex items-center rounded-[1.8cqw] bg-[#f7f5f1]" style={{ gap: "2.4cqw", padding: "1.8cqw 2.4cqw", marginTop: i ? "1.6cqw" : 0 }}>
            <span className="shrink-0 rounded-full font-semibold" style={{ fontSize: "2.4cqw", padding: "0.9cqw 2.2cqw", background: bg, color: ink }}>{label}</span>
            <Bar w={["58%", "44%", "50%"][i]} />
            {i === 2 && (
              <span className="ml-auto flex shrink-0 items-center justify-center rounded-full text-white" style={{ width: "4.4cqw", height: "4.4cqw", background: tone.deep }}>
                <Check style={{ width: "2.6cqw", height: "2.6cqw" }} strokeWidth={3} />
              </span>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

/** Website: a browser window with their site */
function SiteArt({ p, tone }: { p: Person; tone: Tone }) {
  return (
    <>
      <div className="flex items-center" style={{ gap: "1.2cqw" }}>
        {[0, 1, 2].map((d) => (
          <span key={d} className="rounded-full bg-[#e4e1db]" style={{ width: "1.8cqw", height: "1.8cqw" }} />
        ))}
        <span className="ml-[2cqw] flex-1 rounded-full bg-[#f3f1ed]" style={{ height: "3.6cqw" }} />
      </div>
      <div className="flex items-center rounded-[2cqw]" style={{ gap: "3.4cqw", marginTop: "3cqw", padding: "3.4cqw", background: tone.soft }}>
        <Face p={p} size={15} tone={tone} />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-[#1f2328]" style={{ fontSize: "3.6cqw", lineHeight: 1.15 }}>{p.business}</span>
          <Bar w="88%" mt={1.8} />
          <Bar w="64%" mt={1.2} />
          <span className="block rounded-full bg-black" style={{ width: "16cqw", height: "4.2cqw", marginTop: "2.4cqw" }} />
        </span>
      </div>
      <div className="flex" style={{ gap: "2cqw", marginTop: "2.4cqw" }}>
        {[0, 1, 2].map((d) => (
          <span key={d} className="flex-1 rounded-[1.4cqw] bg-[#f7f5f1]" style={{ height: "7cqw" }} />
        ))}
      </div>
    </>
  );
}

function Card({ p }: { p: Person }) {
  const k = p.label ?? KINDS[p.kind as Exclude<Kind, "website">];
  const Icon = k.icon;
  const tone = p.tone;
  const chip = (
    <>
      <span aria-hidden className="flex size-9 items-center justify-center rounded-[10px]" style={{ background: tone.bg, color: tone.deep }}>
        <Icon className="size-[18px]" strokeWidth={1.6} />
      </span>
      {k.service}
    </>
  );
  return (
    // The whole card opens the story: the story link stretches over the card (its ::after), the service link sits above it
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border-2 bg-white transition-colors duration-200 hover:bg-[var(--card)]"
      style={{ borderColor: tone.bg, ["--card" as string]: CARD }}
    >
      <div
        aria-hidden
        className="relative aspect-[572/420] overflow-hidden [container-type:inline-size]"
        style={{
          backgroundColor: tone.bg,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "16px 16px, 16px 16px, 96px 96px, 96px 96px",
        }}
      >
        {/* Who they are, as a small tag in the corner */}
        <span className="absolute rounded-full bg-white font-semibold uppercase text-[#1f2328]" style={{ left: "4.5cqw", top: "4.5cqw", fontSize: "2.3cqw", letterSpacing: "0.14em", padding: "1.1cqw 2.6cqw" }}>
          {p.role}
        </span>
        <div
          className="absolute rounded-[2.8cqw] bg-white"
          style={{ left: "9cqw", right: "9cqw", top: "14cqw", padding: "4cqw", boxShadow: "0 1px 2px rgba(31,35,40,0.06), 0 10px 30px -14px rgba(31,35,40,0.2)" }}
        >
          {p.kind === "visibility" && <AnswerArt p={p} tone={tone} />}
          {p.kind === "blueprint" && <PlanArt p={p} tone={tone} />}
          {p.kind === "website" && <SiteArt p={p} tone={tone} />}
        </div>
        {/* The stepped edge takes the colour of the words below: white at rest, beige on hover */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-20">
          {PIXELS.map((row, r) => (
            <div key={r} className="flex h-[4.2cqw]">
              {row.map((on, c) => (
                <span key={c} className={`size-[4.2cqw] shrink-0 transition-colors duration-200 ${on ? "bg-white group-hover:bg-[var(--card)]" : ""}`} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-7 pb-7 pt-6 lg:px-8">
        {/* The service behind the result: a link to its page when it is one of the five */}
        {k.href ? (
          <Link href={k.href} className="relative z-10 inline-flex items-center gap-2.5 self-start text-[15px] font-semibold text-[#1f2328] transition-opacity duration-200 hover:opacity-60">
            {chip}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2.5 self-start text-[15px] font-semibold text-[#1f2328]">{chip}</span>
        )}
        <h3 className="mt-4 text-[21px] leading-[28px] tracking-[-0.01em] text-[#1f2328] lg:text-[22px]">{p.line}</h3>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <p className="min-w-0 text-[15px] leading-[22px] text-[#5b5f63] lg:text-[16px]">
            <span className="block font-semibold text-[#1f2328]">{p.name}</span>
            {p.business}
          </p>
          <Link
            href={p.story}
            aria-label={`Read the story of ${p.name}`}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-black transition-colors duration-300 after:absolute after:inset-0 after:z-[5] after:rounded-[18px] after:content-[''] group-hover:border-black group-hover:bg-black group-hover:text-white"
          >
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function WhoWeWorkWith() {
  return (
    <section data-tour="who" className="relative w-full bg-[#fefefe] px-6 pb-20 pt-6 md:px-10 lg:px-[200px] lg:pb-[140px] lg:pt-0">
      {/* Header as on the other home sections: the button and the heading on the left, the line on the right, bottoms aligned */}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,760px)] lg:items-end lg:gap-[100px]">
        <div>
          <Link href="/case-studies" data-reveal className="btn-hover inline-flex h-16 items-center justify-center rounded-[40px] bg-lime px-8 text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]">
            Who We Work With
          </Link>
          <h2 data-reveal data-reveal-delay="100" className="mt-8 max-w-[860px] text-balance font-display text-[clamp(34px,2.9vw,56px)] leading-[1.107] tracking-[-0.036em] text-[#0a0a0a] lg:mt-10 lg:text-[55.68px]">
            Built for People Who Run Their Work Alone.
          </h2>
        </div>
        <p data-reveal data-reveal-delay="200" className="mt-4 text-[18px] leading-[28px] text-[#2b2b2b] md:text-[20px] md:leading-[30px] lg:mt-0 lg:text-[24px] lg:leading-[36px]">
          It does not matter what you do. If you work for yourself and want the right clients to find you and book you we have done this before. Here are a few of them.
        </p>
      </div>

      {/* One sliding row so six cards do not make a long block: one card on phones, two from md, three from lg, with arrows */}
      <CardRail
        aside={
          <Link href="/client-voices" className="inline-flex items-center gap-2 text-[17px] font-semibold text-[#0a0a0a] transition-opacity duration-200 hover:opacity-60">
            Read what all of them say
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        }
      >
        {PEOPLE.map((p) => (
          <li key={p.name} className="w-[84%] shrink-0 snap-start md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-64px)/3)]">
            <Card p={p} />
          </li>
        ))}
      </CardRail>
    </section>
  );
}
