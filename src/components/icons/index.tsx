"use client";

import type { CSSProperties, JSX, ReactNode, SVGProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The Webixus icon set. Every icon is drawn here by hand on a 24 unit grid with round line ends, so the whole site
 * speaks one visual language and nothing comes from a stock icon pack.
 *
 * Two kinds:
 * - Meaning icons (search, calendar, flag ...) have a soft offset layer behind the main shape for a quiet paper cut
 *   depth, and one short motion that shows what they mean: the flag waves, the check draws itself, the chat dots type.
 *   The motion plays for about a second every six seconds, only while the icon is on screen, and never for visitors who
 *   ask for less motion. It is plain CSS (globals.css, "Webixus icons"): no image files, no animation library.
 * - Interface marks (arrows, close, play ...) are still. They only follow the button they sit in.
 *
 * The props match the old icon pack (className, strokeWidth, color, size, fill), so an icon swaps in without changes.
 */

export type IconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  size?: number | string;
  strokeWidth?: number | string;
  color?: string;
};
export type IconType = (props: IconProps) => JSX.Element;

/* One shared watcher for every moving icon: the motion runs only while the icon is on screen */
let watcher: IntersectionObserver | null = null;
function watch(el: SVGSVGElement | null) {
  if (!el || typeof IntersectionObserver === "undefined") return;
  watcher ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) e.target.setAttribute("data-on", "");
        else e.target.removeAttribute("data-on");
      }
    },
    { rootMargin: "40px" },
  );
  watcher.observe(el);
  return () => watcher?.unobserve(el);
}

/** The depth layer: the main shape again, filled in a soft tint and set a little down and to the right */
function D({ children }: { children: ReactNode }) {
  return (
    <g className="wxi-depth" transform="translate(1.3 1.3)" fill="currentColor" stroke="none">
      {children}
    </g>
  );
}

/** A part that starts a little later than the rest of its icon */
const late = (s: string) => ({ "--o": s }) as CSSProperties;

function make(name: string, art: ReactNode, live = false): IconType {
  function Icon({ size = 24, strokeWidth = 2, color = "currentColor", className, children, ...rest }: IconProps) {
    return (
      <svg
        ref={live ? watch : undefined}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        color={color}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className={cn("wxi", live && `wxi-live wxi-${name}`, className)}
        {...rest}
      >
        {art}
        {children}
      </svg>
    );
  }
  Icon.displayName = name;
  return Icon;
}

/* ---------------------------------------------------------------- Meaning icons (with depth and motion) */

/** Being found: a lens that looks around */
export const Search = make(
  "search",
  <g className="m wx-look">
    <D>
      <circle cx="10.5" cy="10.5" r="6.5" />
    </D>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.3 15.3 4.7 4.7" />
    <path d="M7.5 9.3a3.4 3.4 0 0 1 2.2-2.2" opacity=".55" />
  </g>,
  true,
);

/** Checking where you show up: a frame with a lens, and a line that scans it */
export const ScanSearch = make(
  "scan",
  <>
    <path d="M4 8.5v-2A2.5 2.5 0 0 1 6.5 4h2M15.5 4h2A2.5 2.5 0 0 1 20 6.5v2M20 15.5v2a2.5 2.5 0 0 1-2.5 2.5h-2M8.5 20h-2A2.5 2.5 0 0 1 4 17.5v-2" />
    <D>
      <circle cx="11.3" cy="11.3" r="3.3" />
    </D>
    <circle cx="11.3" cy="11.3" r="3.3" />
    <path d="m13.8 13.8 2.4 2.4" />
    <path className="m wx-scan" d="M6.8 7.5h10.4" opacity="0" />
  </>,
  true,
);

const BUBBLE = "M6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.6V16A2.5 2.5 0 0 1 4 13.5v-7A2.5 2.5 0 0 1 6.5 4z";

/** An answer in your voice: a speech bubble with three dots that type */
export const MessageCircle = make(
  "chat",
  <>
    <D>
      <path d={BUBBLE} />
    </D>
    <path d={BUBBLE} />
    <circle className="m wx-dot" cx="8.7" cy="10" r="1.05" fill="currentColor" stroke="none" />
    <circle className="m wx-dot" style={late(".14s")} cx="12" cy="10" r="1.05" fill="currentColor" stroke="none" />
    <circle className="m wx-dot" style={late(".28s")} cx="15.3" cy="10" r="1.05" fill="currentColor" stroke="none" />
  </>,
  true,
);

/** A booked call: a calendar whose check draws itself */
export const CalendarCheck = make(
  "calendar",
  <>
    <D>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
    </D>
    <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
    <path d="M8.5 3.5v4M15.5 3.5v4M4 10h16" />
    <path className="m wx-draw" pathLength={1} d="m9 15.2 2 2 4-4.2" />
  </>,
  true,
);

const PAGE = "M7 3.5h7.2l4.3 4.3V19a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z";

/** Content and pages: a page whose lines write themselves */
export const FileText = make(
  "page",
  <>
    <D>
      <path d={PAGE} />
    </D>
    <path d={PAGE} />
    <path d="M14 3.5V7a1 1 0 0 0 1 1h3.5" />
    <path className="m wx-write" d="M8.5 12h7" />
    <path className="m wx-write" style={late(".14s")} d="M8.5 15h7" />
    <path className="m wx-write" style={late(".28s")} d="M8.5 18h4" />
  </>,
  true,
);

/** Measured every month: three bars that grow */
export const BarChart3 = make(
  "bars",
  <>
    <path d="M4 20.5h16" />
    <g className="m wx-grow">
      <D>
        <rect x="6" y="12.5" width="3" height="5.5" rx="1" />
      </D>
      <rect x="6" y="12.5" width="3" height="5.5" rx="1" />
    </g>
    <g className="m wx-grow" style={late(".12s")}>
      <D>
        <rect x="10.5" y="8.5" width="3" height="9.5" rx="1" />
      </D>
      <rect x="10.5" y="8.5" width="3" height="9.5" rx="1" />
    </g>
    <g className="m wx-grow" style={late(".24s")}>
      <D>
        <rect x="15" y="4.5" width="3" height="13.5" rx="1" />
      </D>
      <rect x="15" y="4.5" width="3" height="13.5" rx="1" />
    </g>
  </>,
  true,
);

const LEFT_PAGE = "M12 7.2C10.2 5.6 7.6 5 4 5.2v12.6c3.6-.2 6.2.4 8 2";
const RIGHT_PAGE = "M12 7.2c1.8-1.6 4.4-2.2 8-2v12.6c-3.6-.2-6.2.4-8 2";

/** Trained on your work: an open book that turns a page */
export const BookOpen = make(
  "book",
  <>
    <D>
      <path d={`${LEFT_PAGE}z`} />
      <path d={`${RIGHT_PAGE}z`} />
    </D>
    <path d={LEFT_PAGE} />
    <path d={RIGHT_PAGE} />
    <path d="M12 7.2v12.6" />
    <path className="m wx-flip" d={`${RIGHT_PAGE}z`} opacity="0" />
  </>,
  true,
);

/** Answers you approve: a seal with a ribbon, its check draws itself */
export const BadgeCheck = make(
  "seal",
  <>
    <path d="m8.6 15.3-1.3 5.2 4.7-2.1 4.7 2.1-1.3-5.2" />
    <g className="m wx-wobble">
      <D>
        <circle cx="12" cy="10" r="6.2" />
      </D>
      <circle cx="12" cy="10" r="6.2" />
      <path className="m wx-draw" pathLength={1} d="m9.4 10.1 1.8 1.8 3.4-3.6" />
    </g>
  </>,
  true,
);

const FLAG = "M6 4.5c2-1.2 4-1.2 6 0s4 1.2 6 0v8.2c-2 1.2-4 1.2-6 0s-4-1.2-6 0z";

/** Vision, where you want to go: a flag in the wind */
export const Flag = make(
  "flag",
  <>
    <g className="m wx-wave">
      <D>
        <path d={FLAG} />
      </D>
      <path d={FLAG} />
    </g>
    <path d="M6 21V3.8" />
  </>,
  true,
);

/** Friction, what stands in the way: a road barrier that shakes */
export const Barrier = make(
  "barrier",
  <>
    <path d="m7 12.5-1.6 8M17 12.5l1.6 8M6.2 16.5h11.6" />
    <g className="m wx-shake">
      <D>
        <rect x="3.5" y="7.5" width="17" height="5" rx="1.2" />
      </D>
      <rect x="3.5" y="7.5" width="17" height="5" rx="1.2" />
      <path d="m9 7.5-3 5M14 7.5l-3 5M19 7.5l-3 5" opacity=".8" />
    </g>
  </>,
  true,
);

const MAP = "M3.5 6.6 9 4.6l6 1.8 5.5-2v13l-5.5 2-6-1.8-5.5 2z";

/** A clear plan: a folded map with a route that walks */
export const Map = make(
  "map",
  <>
    <D>
      <path d={MAP} />
    </D>
    <path d={MAP} />
    <path d="M9 4.6v13M15 6.4v13" opacity=".45" />
    <path className="m wx-march" d="M6.2 15.5c1.8-2.6 3.6-1 5.6-3.4s3.2-3.4 5.8-3.8" strokeDasharray="1.5 2.2" />
  </>,
  true,
);

/** Section by section: a page where the highlight steps down one section at a time */
export const LayoutList = make(
  "sections",
  <>
    <D>
      <rect x="4.5" y="3.5" width="15" height="17" rx="2.2" />
    </D>
    <rect x="4.5" y="3.5" width="15" height="17" rx="2.2" />
    <rect className="m wx-step" x="6.6" y="6" width="10.8" height="4" rx="1.2" fill="currentColor" stroke="none" opacity=".2" />
    <path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" />
  </>,
  true,
);

/** A short form first: a clipboard whose boxes tick */
export const ClipboardList = make(
  "form",
  <>
    <D>
      <rect x="5" y="4.8" width="14" height="16" rx="2.2" />
    </D>
    <path d="M9 4.8H7.2A2.2 2.2 0 0 0 5 7v11.6a2.2 2.2 0 0 0 2.2 2.2h9.6a2.2 2.2 0 0 0 2.2-2.2V7a2.2 2.2 0 0 0-2.2-2.2H15" />
    <rect x="9" y="3" width="6" height="3.4" rx="1.1" />
    <path className="m wx-draw" pathLength={1} d="m8 11.4 1.1 1.1 2-2.1" />
    <path className="m wx-draw" style={late(".2s")} pathLength={1} d="m8 16 1.1 1.1 2-2.1" />
    <path d="M13 11.6h3.2M13 16.2h3.2" />
  </>,
  true,
);

/** Only what fits them: an arrow that lands in the middle of a target */
export const Target = make(
  "target",
  <>
    <D>
      <circle cx="11" cy="13" r="7.5" />
    </D>
    <circle cx="11" cy="13" r="7.5" />
    <circle cx="11" cy="13" r="3.8" />
    <circle cx="11" cy="13" r="1" fill="currentColor" stroke="none" />
    <g className="m wx-hit">
      <path d="M11 13 19.5 4.5" />
      <path d="M17.5 6.5h2.4M17.5 6.5V4.1" />
    </g>
  </>,
  true,
);

const SPARK = "M10.5 5c.55 3.4 2.6 5.45 6 6-3.4.55-5.45 2.6-6 6-.55-3.4-2.6-5.45-6-6 3.4-.55 5.45-2.6 6-6z";

/** Our AI: a spark that breathes, with two small ones around it */
export const Sparkles = make(
  "spark",
  <>
    <g className="m wx-twinkle">
      <D>
        <path d={SPARK} />
      </D>
      <path d={SPARK} />
    </g>
    <path className="m wx-pop" style={late(".25s")} d="M18.5 3.5v3M17 5h3" />
    <circle className="m wx-pop" style={late(".45s")} cx="18.2" cy="18.6" r=".95" fill="currentColor" stroke="none" />
  </>,
  true,
);

const HANDSET =
  "M7.6 3.8H5.8a2 2 0 0 0-2 2.2c.9 7.4 6.8 13.3 14.2 14.2a2 2 0 0 0 2.2-2v-1.8a1.5 1.5 0 0 0-1.2-1.5l-2.9-.6a1.5 1.5 0 0 0-1.5.5l-1 1.2a11.6 11.6 0 0 1-5.2-5.2l1.2-1a1.5 1.5 0 0 0 .5-1.5l-.6-2.9a1.6 1.6 0 0 0-1.9-1.6z";

/** A call with the founder: a phone that rings */
export const Phone = make(
  "phone",
  <>
    <g className="m wx-ring">
      <D>
        <path d={HANDSET} />
      </D>
      <path d={HANDSET} />
    </g>
    <path className="m wx-pulse" d="M14.6 4.2a5.6 5.6 0 0 1 5.2 5.2" />
    <path className="m wx-pulse" style={late(".16s")} d="M14.6 7.6a2.2 2.2 0 0 1 1.8 1.8" />
  </>,
  true,
);

/** A guide on every page: a compass whose needle searches, then settles */
export const Compass = make(
  "compass",
  <>
    <D>
      <circle cx="12" cy="12" r="8.5" />
    </D>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 3.5v1.6M12 18.9v1.6M3.5 12h1.6M18.9 12h1.6" opacity=".5" />
    <g className="m wx-seek">
      <path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9z" />
      <path d="m15.5 8.5-2.1 4.9-2.8-2.8z" fill="currentColor" stroke="none" />
    </g>
  </>,
  true,
);

/** Consulting: a briefcase that hops */
export const Briefcase = make(
  "case",
  <g className="m wx-hop">
    <D>
      <rect x="3.5" y="7.5" width="17" height="12.5" rx="2.2" />
    </D>
    <rect x="3.5" y="7.5" width="17" height="12.5" rx="2.2" />
    <path d="M9 7.5V6a1.6 1.6 0 0 1 1.6-1.6h2.8A1.6 1.6 0 0 1 15 6v1.5M3.5 12.6h7M13.5 12.6h7" />
    <rect x="10.5" y="11.3" width="3" height="2.6" rx=".7" />
  </g>,
  true,
);

/** Learning: a graduation cap with a swinging tassel */
export const GraduationCap = make(
  "cap",
  <>
    <D>
      <path d="M12 4.5 21 9l-9 4.5L3 9z" />
    </D>
    <path d="M12 4.5 21 9l-9 4.5L3 9z" />
    <path d="M6.5 11v4.3c1.6 1.5 3.4 2.2 5.5 2.2s3.9-.7 5.5-2.2V11" />
    <g className="m wx-swing">
      <path d="M21 9v5" />
      <circle cx="21" cy="14.8" r=".9" fill="currentColor" stroke="none" />
    </g>
  </>,
  true,
);

const BAG = "M5.6 8h12.8l-.9 11.6a1.6 1.6 0 0 1-1.6 1.4H8.1a1.6 1.6 0 0 1-1.6-1.4z";

/** A shop: a shopping bag that hops */
export const ShoppingBag = make(
  "bag",
  <g className="m wx-hop">
    <D>
      <path d={BAG} />
    </D>
    <path d={BAG} />
    <path d="M9 10.5V7.5a3 3 0 0 1 6 0v3" />
  </g>,
  true,
);

/** A video call: a camera with a blinking record light */
export const Video = make(
  "video",
  <>
    <D>
      <rect x="3" y="7" width="12.5" height="10" rx="2.2" />
    </D>
    <rect x="3" y="7" width="12.5" height="10" rx="2.2" />
    <path d="m15.5 10.6 4.4-2.6a.7.7 0 0 1 1.1.6v6.8a.7.7 0 0 1-1.1.6l-4.4-2.6" />
    <circle className="m wx-blink" cx="6.6" cy="10.2" r="1" fill="currentColor" stroke="none" />
  </>,
  true,
);

/** A message by email */
export const Mail = make(
  "mail",
  <>
    <D>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" />
    </D>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" />
    <path d="m4.2 7 7.8 6 7.8-6" />
  </>,
);

/** A chat with written lines */
export const MessageSquareText = make(
  "note",
  <>
    <D>
      <path d={BUBBLE} />
    </D>
    <path d={BUBBLE} />
    <path d="M8 8.6h8M8 11.6h5" />
  </>,
);

/** Growth: a line that rises */
export const TrendingUp = make(
  "trend",
  <>
    <path d="M3.5 16.5 9 11l3.5 3.5 8-8" />
    <path d="M15 6.5h5.5V12" />
  </>,
);

/* ---------------------------------------------------------------- Interface marks (still) */

export const ArrowRight = make("arrow-right", <path d="M4.5 12h15M13.5 6l6 6-6 6" />);
export const ArrowLeft = make("arrow-left", <path d="M19.5 12h-15M10.5 6l-6 6 6 6" />);
export const ArrowUp = make("arrow-up", <path d="M12 19.5v-15M6 10.5l6-6 6 6" />);
export const ArrowDown = make("arrow-down", <path d="M12 4.5v15M6 13.5l6 6 6-6" />);
export const ArrowUpRight = make("arrow-up-right", <path d="M6.5 17.5 17.5 6.5M8.5 6.5h9v9" />);
export const Check = make("check", <path d="m5 12.8 4.4 4.4L19 7.6" />);
export const X = make("x", <path d="M6.2 6.2 17.8 17.8M17.8 6.2 6.2 17.8" />);
export const Play = make("play", <path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z" />);
export const Pause = make(
  "pause",
  <>
    <rect x="6.5" y="5" width="3.6" height="14" rx="1.2" />
    <rect x="13.9" y="5" width="3.6" height="14" rx="1.2" />
  </>,
);
const SPEAKER = "M4 9.2h2.8L11 5.4v13.2l-4.2-3.8H4a1 1 0 0 1-1-1V10.2a1 1 0 0 1 1-1z";
export const Volume2 = make(
  "volume",
  <>
    <path d={SPEAKER} />
    <path d="M15 9.4a3.6 3.6 0 0 1 0 5.2M17.8 6.8a7.4 7.4 0 0 1 0 10.4" />
  </>,
);
export const VolumeX = make(
  "mute",
  <>
    <path d={SPEAKER} />
    <path d="m15.5 9.5 5 5M20.5 9.5l-5 5" />
  </>,
);
export const Mic = make(
  "mic",
  <>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
  </>,
);
export const SendHorizontal = make(
  "send",
  <>
    <path d="M4.5 4.6 20 12 4.5 19.4l2.6-7.4z" />
    <path d="M7.1 12H12" />
  </>,
);
/** A loading ring: the button that shows it spins it (animate-spin) */
export const Loader2 = make("loader", <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" />);
export const Star = make("star", <path d="m12 3.7 2.12 5.79 6.15.22-4.85 3.8 1.69 5.93L12 16l-5.11 3.44 1.69-5.93-4.85-3.8 6.15-.22z" />);
