import Link from "next/link";
import { ScrollText } from "@/components/ScrollWords";

const PILL =
  "flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]";

// Hidden for now (no articles planned yet): the Blog card. /blog redirects here (next.config.ts).
// growth: the card opens the Free Growth Check (GrowthCheck listens for data-growth-check); /contact is the fallback.
const RESOURCES: { title: string; text: string; href: string; cta: string; cls: string; growth?: boolean }[] = [
  {
    title: "Free Growth Check",
    text: "A short conversation with the Webixus AI. In about 3 minutes you get a personal growth plan.",
    href: "/contact",
    cta: "Start it free",
    cls: "bg-cream",
    growth: true,
  },
  {
    title: "Our Five Services",
    text: "Five ways we help people who work for themselves get found and trusted and booked.",
    href: "/services",
    cta: "View services",
    cls: "bg-white border border-black/10",
  },
  {
    title: "The Growth Blueprint",
    text: "Not sure where to start? Map where you want to go and what is in the way with our founder.",
    href: "/services/growth-blueprint",
    cta: "See how it works",
    cls: "bg-[#f0f1fe]",
  },
  {
    title: "Case Studies",
    text: "Real client stories. What they wanted and what stood in the way and what we built.",
    href: "/case-studies",
    cta: "Read the stories",
    cls: "bg-cream",
  },
  {
    title: "Client Voices",
    text: "Videos and reviews from our clients in their own words.",
    href: "/client-voices",
    cta: "Hear from clients",
    cls: "bg-white border border-black/10",
  },
  {
    title: "Frequently Asked Questions",
    text: "Short and honest answers about how we work and how to start.",
    href: "#faq",
    cta: "Read the FAQs",
    cls: "bg-[#f0f1fe]",
  },
];

// Soft colour each card turns on hover: green, blue, yellow, pink.
const HOVER_TINTS = [
  ["#eaf6e0", "#d3ebbf"],
  ["#eaf2fb", "#d3e3f5"],
  ["#fdf6dc", "#f4e6b0"],
  ["#fcebee", "#f5d3da"],
  ["#eaf2fb", "#d3e3f5"],
  ["#eaf6e0", "#d3ebbf"],
] as const;

/** overlap: slide over the section above (the page hero). Off when the FAQ comes first on the Resources page */
export default function ResourcesHub({ overlap = true }: { overlap?: boolean }) {
  return (
    <section data-tour="start" className={`relative z-10 w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-24 pt-[60px] lg:px-[197px] lg:pb-[150px] lg:pt-[151px] ${overlap ? "-mt-[66px]" : ""}`}>
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-0">
        <Link href="#faq" data-reveal className={`${PILL} shrink-0 btn-hover`}>
          Resources
        </Link>
        <ScrollText
          data-reveal
          data-reveal-delay="100"
          className="text-[clamp(24px,2.3vw,44px)] lg:text-[44px] leading-[1.364] tracking-[-0.045em] text-black lg:ml-auto lg:w-[1019px]" text="Start where you are. Take the free growth check or read real client stories or find a short honest answer right here." />
      </div>

      <div className="mt-16 grid gap-[30px] md:grid-cols-2 lg:mt-[100px] lg:grid-cols-3">
        {RESOURCES.map((r, i) => (
          <Link
            key={r.title}
            href={r.href}
            data-growth-check={r.growth || undefined}
            data-reveal
            data-reveal-delay={(i % 3) * 120}
            className={`lift tint-card group relative flex min-h-[300px] flex-col rounded-[20px] p-[30px] ${r.cls}`}
            style={{ ["--tint" as string]: HOVER_TINTS[i % HOVER_TINTS.length][0], ["--tint-line" as string]: HOVER_TINTS[i % HOVER_TINTS.length][1] }}
          >
            <span className="font-serif text-[32px] font-medium leading-[40px] tracking-[-0.012em] text-black">
              {r.title}
            </span>
            <span className="mt-4 text-[16px] leading-6 text-[#191a16]">{r.text}</span>
            <span className="mt-auto flex items-center gap-3 pt-8 text-[16px] font-semibold text-black">
              {r.cta}
              <span
                aria-hidden
                className="flex size-[38px] items-center justify-center rounded-full bg-lime transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
