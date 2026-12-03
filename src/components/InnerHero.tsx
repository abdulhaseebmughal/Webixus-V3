import Image from "next/image";
import Link from "next/link";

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
}: Props) {
  return (
    <section className="relative h-[800px] w-full overflow-hidden bg-black text-white">
      <Image src="/assets/hero/inner-bg.png" alt="" fill priority sizes="1920px" className="hero-zoom object-cover" />
      <div className="absolute inset-0 bg-[#8bc43d] mix-blend-hue" />
      <div
        className="absolute left-6 top-[146px] w-[calc(100%-48px)] lg:left-[150px] lg:top-[var(--top)]"
        style={{ maxWidth: Math.max(titleWidth, textWidth), ["--top" as string]: `${titleTop}px` }}
      >
        <h1 data-reveal style={{ maxWidth: titleWidth }} className="font-display text-[clamp(44px,3.33vw,64px)] lg:text-[63.94px] leading-[1.156] tracking-[0.0002em]">
          {title}
        </h1>
        <p data-reveal data-reveal-delay="150" style={{ marginTop: textGap, maxWidth: textWidth }} className="text-[17px] leading-[25px]">
          {text}
        </p>
        <div data-reveal data-reveal-delay="300" style={{ marginTop: btnGap }} className="flex gap-5">
          <Link
            href="/contact"
            className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-white text-[16px] font-semibold capitalize tracking-[0.16px] text-black"
          >
            Start a Project
          </Link>
          <Link
            href={ctaHref}
            className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
