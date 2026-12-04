import Image from "next/image";
import { ScrollText } from "@/components/ScrollWords";
import Link from "next/link";

const PILL =
  "flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]";
const BODY = "text-[clamp(24px,2.3vw,44px)] lg:text-[44px] leading-[1.364] tracking-[-0.045em]";

export function BrandIntro() {
  return (
    <section className="relative z-10 -mt-[66px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-16 pt-[60px] lg:h-[1161px] lg:p-0">
      <Link href="/services/brand-solutions" data-reveal className={`${PILL} lg:absolute lg:left-[197px] lg:top-[151px] btn-hover`}>THE CHALLENGE</Link>
      <div data-reveal className={`${BODY} mt-10 text-black lg:absolute lg:left-[657px] lg:top-[151px] lg:mt-0 lg:w-[1063px]`}>
        <ScrollText text="Whether you are launching a new business entering a competitive market or evolving an established company we create brand identities that balance strategic clarity with visual distinction. Every color typeface shape and design element is selected with intention to ensure your brand communicates consistently and confidently." />
        <ScrollText className="mt-[1.364em]" text="Our approach goes beyond creating something that simply looks good. We build identities that work across digital platforms marketing materials packaging and real world experiences helping your business establish recognition build trust and create stronger connections with its audience." />
      </div>
      <div data-reveal className="relative mt-10 h-[420px] w-full max-w-[476px] lg:absolute lg:left-[118px] lg:top-[392px] lg:mt-0 lg:h-[521px] lg:w-[476px]">
        <Image src="/assets/services/brand-intro.png" alt="" fill sizes="476px" className="object-cover" />
      </div>
    </section>
  );
}

export function BrandStrategy() {
  return (
    <section className="relative w-full overflow-hidden rounded-t-[50px] bg-[#010103] px-6 py-16 text-white lg:h-[1231px] lg:p-0">
      <Image src="/assets/services/strategy-bg.png" alt="" fill sizes="1920px" className="object-cover" />
      <div className="relative lg:static">
        <Link href="/services/brand-solutions" data-reveal className="flex h-16 w-[314px] items-center justify-center rounded-[40px] bg-[#8bc43d] text-[20px] leading-5 text-white lg:absolute lg:left-[197px] lg:top-[178px] btn-hover">
          Brand Strategy &amp; Positioning
        </Link>
        <div data-reveal className={`${BODY} mt-10 lg:absolute lg:left-[189px] lg:top-[334px] lg:mt-0 lg:w-[858px]`}>
          <ScrollText from="#6b6b6b" to="#ffffff" text="A strong brand starts with a clear understanding of your business and the audience you want to reach. We help establish the purpose and positioning of your brand along with its personality and key differentiators so your identity is built on a meaningful foundation." />
          <ScrollText className="mt-[1.364em]" from="#6b6b6b" to="#ffffff" text="Through discovery audience research and competitive analysis we identify opportunities to position your business effectively within your market. This strategic foundation informs your messaging visual direction and overall brand experience." />
        </div>
        <div data-reveal className="relative mt-10 h-[600px] w-full max-w-[673px] lg:absolute lg:left-[1047px] lg:top-[140px] lg:mt-0 lg:h-[1010px] lg:w-[673px]">
          <Image src="/assets/services/laptop.png" alt="" fill sizes="673px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
