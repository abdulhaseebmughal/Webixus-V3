
/**
 * Home, How It Works: Goal then Problem then Solution as three large colour blocks that stack over each other while
 * the page scrolls (desktop). Each tells one part of the same journey with its own picture: a path from where you are
 * to your goal, the same path blocked, and the path made whole by the system. The pictures are drawn here in SVG.
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks. No numbers.
 */

// One path from where you are (bottom left) to your goal (top right), used by all three pictures
const PATH = "M70 330 C 170 330 200 250 280 228 S 420 165 480 122 S 540 80 548 74";
const FIRST_HALF = "M70 330 C 170 330 200 250 280 228";
const SECOND_HALF = "M300 222 S 420 165 480 122 S 540 80 548 74";

import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

type Step = {
  /** An extra line under the text with a link */
  note?: { text: string; link: string; href: string };
  /** The word on the tag above the title */
  tag: string;
  title: string;
  lead: string;
  text: string;
  bg: string;
  panel: string;
  ink: string;
  picture: "goal" | "problem" | "solution";
};

const STEPS: Step[] = [
  {
    tag: "Step 1",
    title: "Goal.",
    lead: "Where you want to go.",
    text: "Where you want your business to go and who you want to serve. Every project starts here.",
    note: { text: "Not sure yet? That is where we start.", link: "See The Growth Blueprint", href: "/services/growth-blueprint" },
    bg: "#f4ecdd",
    panel: "#efe4d0",
    ink: "#8a6d43",
    picture: "goal",
  },
  {
    tag: "Step 2",
    title: "Problem.",
    lead: "What stands in the way.",
    text: "What stops the right clients from finding you and booking you. When you work alone it is often time. We find it with you before anything is built.",
    bg: "#f6e5e1",
    panel: "#f1d9d3",
    ink: "#a5584a",
    picture: "problem",
  },
  {
    tag: "Step 3",
    title: "Solution.",
    lead: "The system that fixes it.",
    text: "The AI system we build and run for you. Found on Google and ChatGPT. Answered in your voice. Booked into your calendar. Like a team behind you.",
    bg: "#eef6d9",
    panel: "#e2efbf",
    ink: "#4f7a1f",
    picture: "solution",
  },
];

function Flag({ ink }: { ink: string }) {
  return (
    <g>
      <line x1="548" y1="74" x2="548" y2="22" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M548 22 L586 34 L548 46 Z" fill={ink} />
    </g>
  );
}

function Tag({ x, y, text, ink, fill = "#ffffff" }: { x: number; y: number; text: string; ink: string; fill?: string }) {
  const w = text.length * 7.4 + 26;
  return (
    <g>
      <rect x={x - w / 2} y={y - 15} width={w} height={30} rx={15} fill={fill} />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="600" fill={ink}>
        {text}
      </text>
    </g>
  );
}

function Picture({ kind, ink }: { kind: Step["picture"]; ink: string }) {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden>
      {kind === "goal" && (
        <>
          <path d={PATH} fill="none" stroke={ink} strokeWidth="2.5" strokeDasharray="7 9" strokeLinecap="round" className="how-march" />
          <circle cx="70" cy="330" r="9" fill={ink} />
          <Flag ink={ink} />
          <Tag x={92} y={372} text="You today" ink={ink} />
          <Tag x={548} y={112} text="Your goal" ink={ink} />
        </>
      )}
      {kind === "problem" && (
        <>
          <path d={FIRST_HALF} fill="none" stroke={ink} strokeWidth="2.5" strokeDasharray="7 9" strokeLinecap="round" />
          <path d={SECOND_HALF} fill="none" stroke={ink} strokeWidth="2.5" strokeDasharray="7 9" strokeLinecap="round" opacity="0.25" />
          {/* The wall in the middle of the way */}
          <rect x="286" y="168" width="16" height="104" rx="5" fill={ink} />
          {/* Visitors who stop at the wall */}
          {[
            [262, 236],
            [244, 246],
            [252, 222],
            [228, 258],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill={ink} opacity="0.55" />
          ))}
          <circle cx="70" cy="330" r="9" fill={ink} />
          <g opacity="0.3">
            <Flag ink={ink} />
          </g>
          <Tag x={150} y={150} text="Not found" ink={ink} />
          <Tag x={420} y={262} text="No answer" ink={ink} />
          <Tag x={392} y={330} text="No follow up" ink={ink} />
        </>
      )}
      {kind === "solution" && (
        <>
          <path id="how-solution-path" d={PATH} fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <circle cx="70" cy="330" r="9" fill={ink} />
          <Flag ink={ink} />
          {/* Visitors travelling the whole way */}
          {[0, 1.3, 2.6].map((begin) => (
            <circle key={begin} r="7" fill="#bcea3e" stroke={ink} strokeWidth="2" className="how-dot">
              <animateMotion dur="3.9s" begin={`${begin}s`} repeatCount="indefinite" path={PATH} />
            </circle>
          ))}
          <Tag x={176} y={296} text="Found" ink="#0a0a0a" fill="#bcea3e" />
          <Tag x={318} y={190} text="Answered" ink="#0a0a0a" fill="#bcea3e" />
          <Tag x={452} y={100} text="Booked" ink="#0a0a0a" fill="#bcea3e" />
        </>
      )}
    </svg>
  );
}

export default function HowSteps() {
  return (
    <ol className="mt-12 flex flex-col gap-6 lg:mt-[90px] lg:gap-10">
      {STEPS.map((s, i) => {
        return (
          <li
            key={s.title}
            className="lg:sticky"
            // Each block stops a little lower than the one before, so the stack shows its edges
            style={{ top: `${120 + i * 28}px` }}
          >
            <article className="grid overflow-hidden rounded-[28px] lg:min-h-[520px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:rounded-[36px]" style={{ background: s.bg }}>
              <div className="flex flex-col justify-center px-7 py-10 sm:px-10 lg:px-[64px] lg:py-[64px]">
                {/* The tag: a solid pill in the step colour with three soft circles stacked behind it */}
                <span className="how-tag inline-flex items-center self-start">
                  <span className="relative z-[4] inline-flex h-9 items-center rounded-full px-[18px] text-[13px] font-semibold uppercase tracking-[0.16em] text-white lg:h-10 lg:text-[14px]" style={{ background: s.ink }}>
                    {s.tag}
                  </span>
                  {[0.3, 0.2, 0.12].map((a, k) => (
                    <span
                      key={a}
                      aria-hidden
                      className="how-tag-dot -ml-[22px] size-9 rounded-full border lg:size-10"
                      style={{
                        zIndex: 3 - k,
                        background: `color-mix(in srgb, ${s.ink} ${a * 100}%, ${s.bg})`,
                        borderColor: `color-mix(in srgb, ${s.ink} ${a * 100 + 18}%, ${s.bg})`,
                        transitionDelay: `${k * 90}ms`,
                      }}
                    />
                  ))}
                </span>
                <h3 className="mt-8 font-display text-[clamp(40px,4vw,72px)] leading-[1.02] tracking-[-0.03em] text-[#0a0a0a] lg:text-[72px]">
                  {s.title}
                  <span className="block text-balance" style={{ color: s.ink }}>
                    {s.lead}
                  </span>
                </h3>
                <p className="mt-6 max-w-[520px] text-[18px] leading-[28px] text-black/70 lg:mt-8 lg:text-[21px] lg:leading-[32px]">{s.text}</p>
                {s.note && (
                  <p className="mt-5 text-[16px] leading-[26px] text-black/70 lg:mt-6 lg:text-[18px]">
                    {s.note.text}{" "}
                    <Link href={s.note.href} className="inline-flex items-center gap-1 font-semibold transition-opacity duration-200 hover:opacity-60" style={{ color: s.ink }}>
                      {s.note.link}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </p>
                )}
              </div>
              <div className="relative m-4 overflow-hidden rounded-[22px] lg:m-6 lg:rounded-[26px]" style={{ backgroundColor: s.panel }}>
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    backgroundImage: "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px)",
                    backgroundSize: "22px 22px",
                  }}
                />
                <div className="relative aspect-[640/400] w-full lg:absolute lg:inset-0 lg:aspect-auto lg:p-6">
                  <Picture kind={s.picture} ink={s.ink} />
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
