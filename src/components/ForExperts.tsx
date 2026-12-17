import { ArrowUpRight, CalendarCheck, Handshake, Rocket, type LucideIcon } from "lucide-react";

/**
 * Home: who the AI Growth System is for, as one white panel with a beginning and an end. On top the statement and the
 * order we serve them in. Then one tile per audience, each with a small picture of what the system does for them.
 * At the end the next step for anyone not sure it fits. The pictures are illustrations, not real conversations.
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 */

const GRAPH = {
  backgroundImage: "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
};

/** Advisors: a client's question, answered in their voice */
function AdvisorPicture() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-7">
      <p className="expert-in ml-auto max-w-[80%] rounded-[14px] rounded-br-[4px] bg-white px-4 py-3 text-[14px] leading-[20px] text-[#1f2328] shadow-[0_1px_2px_rgba(20,25,20,0.05)]">
        Can you help me plan the sale of my company?
      </p>
      <p className="expert-in max-w-[86%] rounded-[14px] rounded-bl-[4px] bg-[#f3f9e2] px-4 py-3 text-[14px] leading-[20px] text-[#1f2328]" style={{ animationDelay: "0.5s" }}>
        Yes. Here is how I start with every owner. Want to talk it through on a short call?
      </p>
    </div>
  );
}

/** Founders: new leads arriving, one after another */
function FounderPicture() {
  const leads = [
    ["AL", "68%"],
    ["MB", "54%"],
    ["PK", "62%"],
  ];
  return (
    <ul className="flex h-full flex-col justify-center gap-2.5 px-7">
      {leads.map(([who, w], i) => (
        <li key={who} className="expert-in flex h-[46px] items-center gap-3 rounded-[12px] bg-white px-3.5 shadow-[0_1px_2px_rgba(20,25,20,0.05)]" style={{ animationDelay: `${i * 0.35}s` }}>
          <span className="flex size-7 items-center justify-center rounded-full bg-[#e3ecf5] text-[11px] font-semibold text-[#3d5f80]">{who}</span>
          <span className="h-[7px] rounded-full bg-[#eceae6]" style={{ width: w }} />
          <span className="ml-auto inline-flex h-[22px] shrink-0 whitespace-nowrap items-center rounded-full bg-lime px-2.5 text-[11px] font-semibold text-black">New lead</span>
        </li>
      ))}
    </ul>
  );
}

/** Coaches: a week with booked calls */
function CoachPicture() {
  const booked = new Set([1, 7, 12, 16]);
  return (
    <div className="flex h-full flex-col justify-center px-7">
      <div className="grid grid-cols-5 gap-1.5 text-center text-[11px] text-[#8a8f95]">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
          <span key={d}>{d}</span>
        ))}
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className={`h-[24px] rounded-[6px] ${booked.has(i) ? "expert-in bg-lime" : "bg-white"}`} style={booked.has(i) ? { animationDelay: `${[...booked].indexOf(i) * 0.3}s` } : undefined} />
        ))}
      </div>
      <p className="mt-3 text-[13px] font-medium text-[#4f7a1f]">Booked calls this week</p>
    </div>
  );
}

const AUDIENCES: { who: string; text: string; icon: LucideIcon; picture: () => React.JSX.Element; tint: string }[] = [
  { who: "Advisors", text: "Who win clients through trust.", icon: Handshake, picture: AdvisorPicture, tint: "#eef3e4" },
  { who: "Founders & Entrepreneurs", text: "Who want steady leads without a sales team.", icon: Rocket, picture: FounderPicture, tint: "#e9eff5" },
  { who: "Coaches", text: "Who want booked calls instead of more posting.", icon: CalendarCheck, picture: CoachPicture, tint: "#f4efe4" },
];

export default function ForExperts() {
  return (
    <div data-reveal="fade" className="mt-20 rounded-[28px] bg-white px-6 py-12 sm:px-10 lg:mt-[120px] lg:rounded-[36px] lg:px-[64px] lg:py-[80px]">
      {/* The beginning: the statement and the order we serve them in */}
      <div className="mx-auto max-w-[920px] text-center">
        <h3 className="text-balance font-display text-[clamp(34px,3.4vw,60px)] leading-[1.08] tracking-[-0.025em] text-[#0a0a0a] lg:text-[60px]">
          Built for experts whose knowledge is the product.
        </h3>
        <p className="mt-5 text-[18px] leading-[28px] text-[#4b4f4a] lg:mt-6 lg:text-[21px] lg:leading-[32px]">
          Advisors first. Then founders and entrepreneurs. Then coaches.
        </p>
      </div>

      {/* The middle: one tile per audience */}
      <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16 lg:gap-6">
        {AUDIENCES.map(({ who, text, icon: Icon, picture: Picture, tint }) => (
          <li key={who} className="overflow-hidden rounded-[22px] bg-cream">
            <div aria-hidden className="h-[200px] lg:h-[230px]" style={{ backgroundColor: tint, ...GRAPH }}>
              <Picture />
            </div>
            <div className="px-7 pb-8 pt-6">
              <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-white text-[#0a0a0a]">
                <Icon className="size-[18px]" strokeWidth={1.5} />
              </span>
              <p className="mt-5 font-display text-[28px] leading-[1.12] tracking-[-0.01em] text-[#0a0a0a] lg:text-[32px]">{who}</p>
              <p className="mt-2 text-[16px] leading-[25px] text-black/70 lg:text-[18px] lg:leading-[28px]">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* The end: the next step for anyone not sure it fits */}
      <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[22px] bg-cream px-7 py-6 text-center md:flex-row md:text-left lg:mt-12 lg:px-10 lg:py-7">
        <p className="text-[17px] leading-[26px] text-[#1f2328] lg:text-[20px] lg:leading-[30px]">
          Not sure it fits you? The Free Growth Check takes about 3 minutes.
        </p>
        <button
          type="button"
          data-growth-check
          className="btn-hover group inline-flex h-[54px] shrink-0 items-center gap-3 rounded-[80px] bg-black pl-7 pr-2 text-[16px] font-semibold text-white lg:text-[17px]"
        >
          Free Growth Check
          <span className="flex size-[40px] items-center justify-center rounded-full bg-lime text-black transition-colors duration-300 group-hover:bg-black group-hover:text-lime">
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </button>
      </div>
    </div>
  );
}
