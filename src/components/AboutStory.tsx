import Image from "next/image";
import { ScrollText } from "@/components/ScrollWords";

const PILL =
  "flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]";
const BODY = "text-[clamp(24px,2.3vw,44px)] lg:text-[44px] leading-[1.364] tracking-[-0.045em] text-black";

export default function AboutStory() {
  return (
    <section className="relative z-10 -mt-[66px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-16 pt-[60px] lg:h-[1895px] lg:p-0">
      <span data-reveal className={`${PILL} lg:absolute lg:left-[197px] lg:top-[151px]`}>About Our Studio</span>

      <div data-reveal className={`${BODY} mt-10 lg:absolute lg:left-[698px] lg:top-[151px] lg:mt-0 lg:w-[1019px]`}>
        <ScrollText text="We started with one belief: businesses deserve a development team that actually shows up. Communicates clearly. Delivers exactly what was agreed. No disappearing after payment. No vague timelines. No excuses." />
        <ScrollText className="mt-[1.364em]" text="We put that belief to the test on every project since. Live websites delivered for businesses across 10+ countries: Nigeria, Sweden, Ghana, Cameroon, Denmark, Canada, Kenya, the USA, the UK, and Pakistan. Every single one delivered on time." />
      </div>

      <div data-reveal className={`${BODY} mt-10 lg:absolute lg:left-[197px] lg:top-[891px] lg:mt-0 lg:w-[1543px]`}>
        <ScrollText text="That track record is our proof of concept. If we can do it consistently, for any business, any size, anywhere in the world, we will keep doing it." />
        <ScrollText className="mt-[1.364em]" text="Today we operate across 10+ countries serving coaches, founders, agencies and growing businesses who are serious about their online presence. We do not take on projects we cannot finish. We do not promise what we cannot deliver. That is our mission and it does not change." />
      </div>

      <span data-reveal className={`${PILL} mt-10 lg:absolute lg:left-[197px] lg:top-[1391px] lg:mt-0`}>
        Our mission
      </span>
      <ScrollText data-reveal className={`${BODY} mt-6 lg:absolute lg:left-[197px] lg:top-[1505px] lg:mt-0 lg:w-[1019px]`} text="Our mission is simple. Build websites and systems that actually grow businesses. Not templates. Not guesswork. Real strategy, clean code, and delivery that never misses a deadline." />

      <Image src="/assets/about/shape.svg" alt="" width={217} height={378} unoptimized style={{ width: 217, height: 378 }}
        className="float-slow pointer-events-none absolute left-[211px] top-[433px] hidden max-w-none lg:block" />
      <Image src="/assets/about/shape-2.svg" alt="" width={217} height={378} unoptimized style={{ width: 217, height: 378 }}
        className="float-slow pointer-events-none absolute left-[1500px] top-[1367px] hidden max-w-none lg:block" />
    </section>
  );
}
