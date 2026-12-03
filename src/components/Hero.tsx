import Link from "next/link";
import { Star } from "lucide-react";
import CountUp from "@/components/CountUp";
import GlowHorizon from "@/components/ui/glow-horizon";

const HEADLINE = ["Building", "Brands", "for", "What’s", "Next."];

const STATS = [
  { value: "4.9", label: "Star Rating", w: 241, star: true },
  { value: "80+", label: "Projects Delivered", w: 249 },
  { value: "10+", label: "Countries", w: 0 },
];

export default function Hero() {
  return (
    <section className="relative h-[1000px] w-full overflow-hidden text-white">
      {/* Background: a glow in the brand green (#8BC43D) rising from the bottom edge, on black */}
      <div aria-hidden className="absolute inset-0 overflow-hidden bg-black">
        <GlowHorizon variant="bottom" className="top-[150px]" />
      </div>

      <div className="absolute left-6 top-[120px] w-[calc(100%-48px)] max-w-[650px] lg:left-[150px]">
        <h1 className="font-display text-[clamp(48px,4.7vw,90px)] lg:text-[90px] leading-[1] tracking-[0.02px]">
          {HEADLINE.map((w, i) => (
            <span key={w}>
              <span className="word-in" style={{ ["--i" as string]: i }}>
                {w}
              </span>
              {i < HEADLINE.length - 1 && " "}
            </span>
          ))}
        </h1>
        <p className="hero-in mt-[40px] max-w-[650px] text-[17px] leading-[25px]" style={{ ["--d" as string]: "380ms" }}>
          We build distinctive brands, high-performing websites, intelligent digital products and
          growth systems designed to turn ideas into measurable business results.
        </p>
        <div className="hero-in mt-[20px] flex gap-5" style={{ ["--d" as string]: "520ms" }}>
          <Link
            href="/contact"
            className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-white text-[16px] font-semibold capitalize tracking-[0.16px] text-black"
          >
            Start a Project
          </Link>
          <Link
            href="/portfolio"
            className="btn-hover flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black"
          >
            View Our Works
          </Link>
        </div>
      </div>

      <dl className="absolute left-6 right-6 top-[705px] grid grid-cols-3 gap-4 sm:flex sm:gap-0 lg:left-[150px] lg:right-auto">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            style={{ ["--d" as string]: `${650 + i * 110}ms`, ...(s.w ? { ["--w" as string]: `${s.w}px` } : {}) }}
            className={`hero-in sm:pr-12 lg:pr-0 ${s.w ? "lg:w-[var(--w)]" : ""}`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-[34px] font-semibold leading-[40px] tracking-[-1px] sm:text-[56px] sm:leading-[56px] sm:tracking-[-1.5px]">
              <CountUp value={s.value} />
              {s.star && <Star aria-hidden className="ml-2 inline-block size-[0.62em] -translate-y-[0.08em] fill-white text-white sm:ml-3" strokeWidth={1.5} />}
            </dd>
            <p className="text-[13px] font-medium leading-[18px] sm:text-[18px] sm:leading-[27px]">{s.label}</p>
          </div>
        ))}
      </dl>
    </section>
  );
}
