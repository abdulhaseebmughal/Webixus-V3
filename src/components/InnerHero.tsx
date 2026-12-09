import MeshDriftBg from "@/components/ui/mesh-drift-bg";
import Link from "next/link";
import HeroRobot from "@/components/HeroRobot";
import { botLook } from "@/data/page-bots";

type Props = {
  title: string;
  text: string;
  titleWidth?: number;
  textWidth?: number;
  titleTop?: number;
  textGap?: number;
  btnGap?: number;
  /** Second (lime) button. Defaults to the Services page. */
  ctaHref?: string;
  ctaLabel?: string;
  /** The page AI at the right of the hero: an id from src/data/page-bots.ts */
  bot?: string;
  /** First (white) button. Defaults to Free Growth Check, which opens the Growth Check dialog. A longer label lets the buttons size to their text. */
  primaryLabel?: string;
  /** Where the first button goes when it does not open the Growth Check (a booking link) */
  primaryHref?: string;
};

export default function InnerHero({
  title,
  text,
  titleWidth = 754,
  textWidth = 736,
  titleTop = 246,
  textGap = 20,
  btnGap = 20,
  ctaHref = "/services",
  ctaLabel = "Find Your System",
  bot,
  primaryLabel,
  primaryHref,
}: Props) {
  // Without primaryLabel the hero is exactly as before
  const wide = primaryLabel !== undefined;
  const btnWidth = wide ? "min-w-[200px] px-7" : "w-[200px]";
  return (
    <section data-tour="hero" className={`relative w-full overflow-hidden bg-black text-white ${bot ? "h-[1060px] lg:h-[800px]" : "h-[800px]"}`}>
      {/* Phones: the moving background keeps its normal height and fades into black, because on a very tall and narrow canvas it stops drawing near the bottom. The robot sits on the black */}
      <MeshDriftBg className={bot ? "max-lg:!h-[800px] max-lg:[mask-image:linear-gradient(to_bottom,#000_72%,transparent)]" : ""} />
      {/* Phones: the robot sits under the text, so the hero is taller. Desktop: it sits on the right */}
      {bot && <HeroRobot bot={botLook(bot)} />}
      <div
        className="absolute left-6 top-[146px] w-[calc(100%-48px)] lg:left-[150px] lg:top-[var(--top)]"
        style={{ maxWidth: Math.max(Math.round(titleWidth * 1.25), textWidth), ["--top" as string]: `${titleTop}px` }}
      >
        <h1 data-reveal style={{ maxWidth: Math.round(titleWidth * 1.25) }} className="font-display text-[clamp(50px,4.2vw,80px)] lg:text-[80px] leading-[1.156] tracking-[0.0002em]">
          {title}
        </h1>
        <p data-reveal data-reveal-delay="150" style={{ marginTop: textGap, maxWidth: textWidth }} className="text-[17px] leading-[25px]">
          {text}
        </p>
        <div data-reveal data-reveal-delay="300" style={{ marginTop: btnGap }} className={`flex gap-5 ${wide ? "flex-wrap" : ""}`}>
          <Link
            href={primaryHref ?? "/contact"}
            {...(primaryHref ? {} : { "data-growth-check": "" })}
            className={`btn-hover flex h-[46px] ${btnWidth} items-center justify-center rounded-[80px] bg-white text-[16px] font-semibold capitalize tracking-[0.16px] text-black`}
          >
            {primaryLabel ?? "Free Growth Check"}
          </Link>
          <Link
            href={ctaHref}
            className={`btn-hover flex h-[46px] ${btnWidth} items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black`}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
