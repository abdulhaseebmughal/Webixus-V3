"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Check, Flag, Map, Mail, MessageSquareText, Search, Sparkles, TrendingUp, type IconType } from "@/components/icons";

/**
 * The AI Growth System shown at work, so it is understood at a glance (home page). The steps (Plan, Get Found, Answer,
 * Book, We Run It) move on by themselves: one line under the heading says the step, the table lights its column, and
 * the two cards beside the table show that step up close. There is no row of step names (removed to keep the section
 * short); it pauses while the pointer or focus is on it. In the middle a live table of today's visitors: where they
 * found you, what they asked, if they fit, and what happened. The names and questions are an illustration, not real
 * people. Calm motion, only while it is on screen. Visible copy follows the site rule: no commas, dashes or exclamation marks.
 */

type TabId = "plan" | "found" | "answer" | "book" | "run";
const TABS: { id: TabId; chip: string; line: string; col: number }[] = [
  // First the plan, for people who do not know yet where they want to go
  { id: "plan", chip: "Plan", line: "Not sure where to start? We map where you want to go and who fits you best first.", col: 3 },
  { id: "found", chip: "Get Found", line: "Show up on Google and ChatGPT when your future clients search for help.", col: 1 },
  { id: "answer", chip: "Answer", line: "Your AI answers every visitor at any hour in your own voice.", col: 2 },
  { id: "book", chip: "Book", line: "The right people book a call straight into your calendar.", col: 4 },
  { id: "run", chip: "We Run It", line: "We set it up and train your team and improve it every month.", col: 3 },
];

const COLS = ["Visitor", "Found on", "Asked", "Fit", "Status"];
const ROWS = [
  { name: "Anna L.", found: "ChatGPT", asked: "Do you work with founders?", fit: "Good fit", status: "Booked" },
  { name: "Marcus B.", found: "Google", asked: "What does it cost?", fit: "Good fit", status: "Answered" },
  { name: "Priya K.", found: "LinkedIn", asked: "Can I see your work?", fit: "Good fit", status: "Booked" },
  { name: "Tom W.", found: "Perplexity", asked: "Is this right for coaches?", fit: "Later", status: "Follow up" },
  { name: "Sofia M.", found: "Google", asked: "How fast can we start?", fit: "Good fit", status: "Answered" },
  { name: "Leo D.", found: "Claude", asked: "Who is it for?", fit: "Later", status: "Follow up" },
];
const STATUS: Record<string, string> = { Booked: "bg-lime text-black", Answered: "bg-[#e3ecf5] text-[#3d5f80]", "Follow up": "bg-[#f3ead9] text-[#7a6232]" };
const AUTO_MS = 5600;

/* ---------- the small cards beside the table ---------- */

function Card({ icon: Icon, title, children, className = "" }: { icon: IconType; title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`demo-in rounded-[18px] bg-white p-5 shadow-[0_1px_2px_rgba(20,25,20,0.06),0_22px_50px_-26px_rgba(20,25,20,0.35)] ${className}`}>
      <p className="flex items-center gap-2 text-[14px] font-semibold text-[#1f2328]">
        <span className="flex size-7 items-center justify-center rounded-full bg-[#eef6d8] text-[#4f7a1f]">
          <Icon className="size-3.5" strokeWidth={2} aria-hidden />
        </span>
        {title}
      </p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

const Bar = ({ w, c = "bg-[#eceae6]" }: { w: string; c?: string }) => <span className={`block h-[7px] rounded-full ${c}`} style={{ width: w }} />;

function YourName() {
  return <span className="inline-flex h-[26px] items-center rounded-full bg-lime px-3 text-[14px] font-semibold text-black">Your name</span>;
}

function Results({ source, query }: { source: string; query: string }) {
  return (
    <>
      <div className="flex h-[36px] items-center gap-2 rounded-full bg-[#f4f2ee] px-3.5 text-[14px] text-[#5b5f63]">
        <Search className="size-3.5" strokeWidth={2} aria-hidden />
        {query}
      </div>
      <ul className="mt-3.5 flex flex-col gap-2.5">
        <li className="flex items-center gap-2.5 rounded-[12px] bg-[#f6fbe9] px-3 py-2.5">
          <YourName />
          <Bar w="40%" c="bg-[#dcebb4]" />
        </li>
        <li className="flex items-center gap-2.5 px-3 py-1.5">
          <Bar w="62%" />
        </li>
        <li className="flex items-center gap-2.5 px-3 py-1.5">
          <Bar w="48%" />
        </li>
      </ul>
      <p className="mt-2 px-3 text-[13px] text-[#8a8f95]">{source}</p>
    </>
  );
}

function LeftCard({ tab }: { tab: TabId }) {
  if (tab === "plan")
    return (
      <Card icon={Map} title="Your growth plan">
        <ul className="flex flex-col gap-2.5">
          {[
            ["Vision", "Where you want to go", "bg-[#e3ecf5] text-[#3d5f80]"],
            ["Friction", "What is in the way", "bg-[#f6e5e1] text-[#a5584a]"],
            ["Solution", "Your clear plan", "bg-lime text-black"],
          ].map(([tag, text, c]) => (
            <li key={tag} className="flex items-center gap-2.5 text-[14px] text-[#1f2328]">
              <span className={`inline-flex h-[24px] min-w-[68px] items-center justify-center rounded-full px-2.5 text-[12px] font-semibold ${c}`}>{tag}</span>
              {text}
            </li>
          ))}
        </ul>
      </Card>
    );
  if (tab === "found")
    return (
      <Card icon={Search} title="Google">
        <Results source="Search results" query="Advisor for founders near me" />
      </Card>
    );
  if (tab === "answer")
    return (
      <Card icon={MessageSquareText} title="Your AI on your site">
        <p className="ml-auto w-fit max-w-[85%] rounded-[14px] rounded-br-[4px] bg-[#f4f2ee] px-3.5 py-2.5 text-[14px] leading-[19px] text-[#1f2328]">Do you work with founders?</p>
        <p className="mt-2.5 max-w-[92%] rounded-[14px] rounded-bl-[4px] bg-[#f6fbe9] px-3.5 py-2.5 text-[14px] leading-[19px] text-[#1f2328]">
          Yes. I help founders grow with a clear plan. Want to book a short call this week?
        </p>
        <p className="mt-3 text-[13px] text-[#8a8f95]">Answered in your voice at 23:40</p>
      </Card>
    );
  if (tab === "book")
    return (
      <Card icon={CalendarCheck} title="Your calendar">
        <div className="grid grid-cols-5 gap-1.5 text-center text-[12px] text-[#8a8f95]">
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
            <span key={d}>{d}</span>
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <span
              key={i}
              className={`h-[26px] rounded-[6px] ${i === 6 ? "bg-lime" : i % 4 === 0 ? "bg-[#e3ecf5]" : "bg-[#f4f2ee]"}`}
            />
          ))}
        </div>
        <p className="mt-3.5 flex items-center gap-2 text-[14px] font-semibold text-[#1f2328]">
          <span className="size-2 rounded-full bg-lime" />
          Call with Anna on Tuesday at 10:00
        </p>
      </Card>
    );
  return (
    <Card icon={TrendingUp} title="This month">
      <div className="flex h-[118px] items-end gap-4 px-2">
        {[
          ["Visitors", "86%", "bg-[#e3ecf5]"],
          ["Answered", "64%", "bg-[#dcebb4]"],
          ["Booked", "38%", "bg-lime"],
        ].map(([label, h, c]) => (
          <div key={label} className="flex flex-1 flex-col items-center gap-2">
            <span className={`demo-grow block w-full rounded-t-[8px] ${c}`} style={{ height: h }} />
            <span className="text-[12px] text-[#8a8f95]">{label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function RightCard({ tab }: { tab: TabId }) {
  if (tab === "plan")
    return (
      <Card icon={Flag} title="Where you want to go">
        <svg viewBox="0 0 240 110" className="h-auto w-full" aria-hidden>
          <path d="M16 92 C 70 92 80 46 130 52 S 196 30 214 20" fill="none" stroke="#7fb52f" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" className="how-march" />
          <circle cx="16" cy="92" r="6" fill="#1f2328" />
          <path d="M214 30 V6 L232 12 L214 18" fill="#bcea3e" stroke="#1f2328" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <div className="mt-1 flex justify-between text-[12px] text-[#8a8f95]">
          <span>You today</span>
          <span>Your goal</span>
        </div>
        <p className="mt-3 text-[13px] text-[#8a8f95]">Mapped with our founder before anything is built</p>
      </Card>
    );
  if (tab === "found")
    return (
      <Card icon={Sparkles} title="ChatGPT">
        <Results source="A few names people trust" query="Who should I hire to grow my firm?" />
      </Card>
    );
  if (tab === "answer")
    return (
      <Card icon={Sparkles} title="Trained on your knowledge">
        <ul className="flex flex-col gap-2.5">
          {["Your posts and articles", "Your talks and videos", "Your pages and offers", "Answers you approved"].map((t) => (
            <li key={t} className="flex items-center gap-2.5 text-[14px] text-[#1f2328]">
              <span className="flex size-5 items-center justify-center rounded-full bg-[#eef6d8] text-[#4f7a1f]">
                <Check className="size-3" strokeWidth={2.6} aria-hidden />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </Card>
    );
  if (tab === "book")
    return (
      <Card icon={Mail} title="Follow up">
        <p className="text-[14px] font-semibold text-[#1f2328]">Anna. Your call is booked</p>
        <div className="mt-3 flex flex-col gap-2">
          <Bar w="92%" />
          <Bar w="80%" />
          <Bar w="58%" />
        </div>
        <p className="mt-3.5 text-[13px] text-[#8a8f95]">Sent in your voice with the meeting link</p>
      </Card>
    );
  return (
    <Card icon={CalendarCheck} title="Every month">
      <ul className="flex flex-col gap-2.5">
        {["Answers improved", "New questions learned", "Your team trained"].map((t) => (
          <li key={t} className="flex items-center gap-2.5 text-[14px] text-[#1f2328]">
            <span className="flex size-5 items-center justify-center rounded-full bg-lime text-black">
              <Check className="size-3" strokeWidth={2.6} aria-hidden />
            </span>
            {t}
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ---------- the table ---------- */

function Table({ col }: { col: number }) {
  return (
    <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_1px_2px_rgba(20,25,20,0.06),0_30px_70px_-40px_rgba(20,25,20,0.4)]">
      <div className="flex items-center gap-3 bg-[#faf9f6] px-6 py-4">
        <span aria-hidden className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-black/10" />
          <i className="size-2.5 rounded-full bg-black/10" />
          <i className="size-2.5 rounded-full bg-black/10" />
        </span>
        <p className="text-[15px] font-semibold text-[#1f2328]">Visitors today</p>
        <span className="ml-auto inline-flex items-center gap-2 text-[14px] text-[#4f7a1f]">
          <span className="demo-live size-2 rounded-full bg-[#7fb52f]" />
          Live
        </span>
      </div>
      <table className="w-full text-left text-[15px] lg:text-[16px]">
        <thead>
          <tr>
            {COLS.map((c, i) => (
              <th key={c} className={`px-6 py-3.5 font-medium transition-colors duration-500 ${i === col ? "bg-lime/25 text-[#1f2328]" : "text-[#8a8f95]"}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r, n) => {
            const cells = [r.name, r.found, r.asked, r.fit, r.status];
            return (
              <tr key={r.name} className={n % 2 ? "bg-[#fbfaf8]" : ""}>
                {cells.map((v, i) => (
                  <td key={i} className={`h-[64px] px-6 transition-colors duration-500 ${i === col ? "bg-lime/[0.12]" : ""}`}>
                    {i === 4 ? (
                      <span className={`inline-flex h-[26px] items-center rounded-full px-3 text-[13px] font-semibold ${STATUS[v]}`}>{v}</span>
                    ) : i === 3 ? (
                      <span className={v === "Good fit" ? "text-[#4f7a1f]" : "text-[#8a8f95]"}>{v}</span>
                    ) : (
                      <span className={i === 0 ? "font-medium text-[#1f2328]" : "text-[#5b5f63]"}>{v}</span>
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- the section part ---------- */

/** heading: the button and the heading of the section, shown on the left with the step line on the right */
export default function SystemDemo({ heading }: { heading?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  // True while the pointer or keyboard focus is on it, so a step can be read without it moving on
  const paused = useRef(false);

  // Moves on by itself while on screen
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const io = new IntersectionObserver(([entry]) => {
      window.clearInterval(id);
      if (entry.isIntersecting) id = window.setInterval(() => !paused.current && setI((n) => (n + 1) % TABS.length), AUTO_MS);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, []);

  const tab = TABS[i];

  return (
    <div
      ref={ref}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      {/* The header: heading on the left, the step in use on the right (bottoms aligned). The line keeps room for its
          longest step and sits at the bottom of that room, so nothing jumps when it changes */}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,760px)] lg:items-end lg:gap-[100px]">
        <div>{heading}</div>
        <div className="mt-4 flex min-h-[84px] flex-col justify-end md:min-h-[60px] lg:mt-0 lg:min-h-[72px]">
          <p key={tab.id} aria-live="polite" className="demo-in text-[18px] leading-[28px] text-[#2b2b2b] md:text-[20px] md:leading-[30px] lg:text-[24px] lg:leading-[36px]">
            {tab.line}
            {tab.id === "plan" && (
              <>
                {" "}
                <Link href="/services/growth-blueprint" className="inline-flex items-center gap-1 font-semibold text-black transition-opacity duration-200 hover:opacity-60">
                  The Growth Blueprint
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Desktop: the live table with a card on each side */}
      <div className="relative mt-10 hidden md:block lg:mt-12">
        {/* A soft lime band behind it, on fine graph paper */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-[-28px] top-[110px] rounded-[28px]"
          style={{
            backgroundColor: "rgba(188,234,62,0.22)",
            backgroundImage: "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative mx-auto w-[62%] max-w-[1000px]">
          <Table col={tab.col} />
        </div>
        <div key={`l-${tab.id}`} className="absolute left-0 top-[46%] w-[19%] max-w-[300px] -translate-y-1/2">
          <LeftCard tab={tab.id} />
        </div>
        <div key={`r-${tab.id}`} className="absolute right-0 top-[58%] w-[19%] max-w-[300px] -translate-y-1/2">
          <RightCard tab={tab.id} />
        </div>
      </div>

      {/* Phones: the two cards of the step, one under the other */}
      <div key={`m-${tab.id}`} className="mt-10 flex flex-col gap-4 md:hidden">
        <LeftCard tab={tab.id} />
        <RightCard tab={tab.id} />
      </div>
    </div>
  );
}
