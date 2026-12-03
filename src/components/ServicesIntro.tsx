import { CoreCards, CARDS } from "@/components/CoreValue";
import { ScrollText } from "@/components/ScrollWords";
import Link from "next/link";

const PILL =
  "flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]";

const CHALLENGES = [
  {
    ...CARDS[0],
    title: "Outdated Brand",
    text: "A weak or inconsistent brand identity can make it harder for businesses to build recognition",
    right: 36.68,
  },
  {
    ...CARDS[1],
    title: "Low Online Visibility",
    text: "Without the right SEO and search strategy, businesses risk being overlooked by customers",
    right: 21.33,
  },
  {
    ...CARDS[2],
    title: "Inefficient Processes",
    text: "Repetitive tasks and disconnected tools can slow down teams, waste valuable time",
    right: 47.86,
  },
  {
    ...CARDS[3],
    title: "Growth Opportunities",
    text: "Without a connected digital strategy, businesses may struggle to convert traffic into leads",
    right: 50.54,
  },
];

export default function ServicesIntro() {
  return (
    <section className="relative z-10 -mt-[66px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-16 pt-[60px] lg:h-[1226px] lg:p-0">
      <Link href="/services" data-reveal className={`${PILL} lg:absolute lg:left-[197px] lg:top-[151px] btn-hover`}>THE CHALLENGE</Link>
      <ScrollText data-reveal data-reveal-delay="100" className="mt-10 text-[clamp(24px,2.3vw,44px)] lg:text-[44px] leading-[1.364] tracking-[-0.045em] text-black lg:absolute lg:left-[543px] lg:top-[151px] lg:mt-0 lg:w-[1174px]" text="In a fast-moving digital world, businesses need more than an online presence. They need a strong brand, a high-performing website, smart marketing, and the right technology to stay ahead. Many businesses struggle with disconnected solutions, inconsistent branding, and a lack of automation, making it harder to grow, compete, and achieve real results." />
      <CoreCards
        cards={CHALLENGES}
        titleSize="text-[30px]"
        className="mt-12 lg:absolute lg:left-[201px] lg:top-[591px] lg:mt-0"
      />
    </section>
  );
}
