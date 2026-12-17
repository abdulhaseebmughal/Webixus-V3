import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";

/**
 * About: what do I do now. A full width lime band with one main button (the Free Growth Check), two small text links
 * and the one place besides How we work that says the first call is with Abdul.
 */
export default function AboutCta() {
  return (
    <section data-tour="next" id="next-step" className="w-full scroll-mt-24 rounded-[50px] bg-lime px-6 py-16 text-center lg:px-[200px] lg:py-[120px]">
      <Eyebrow tone="lime">Your next step</Eyebrow>
      <h2 data-reveal data-reveal-delay="100" className={`mt-5 ${H2}`}>
        Where Are You Right Now?
      </h2>
      <p data-reveal data-reveal-delay="200" className="mx-auto mt-5 max-w-[65ch] text-[18px] leading-[30px] text-black/75">
        A short conversation with our AI. About 3 minutes. Free.
      </p>
      <div data-reveal data-reveal-delay="300" className="mt-9">
        <Link href="/contact" data-growth-check className="btn-hover inline-flex h-[56px] items-center gap-2 whitespace-nowrap rounded-[80px] bg-black px-8 text-[16px] font-semibold text-white">
          Start the Free Growth Check
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <p data-reveal data-reveal-delay="350" className="mt-7 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[16px] font-semibold">
        <Link href="/services" className="underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black">
          See the services
        </Link>
        <Link href="/contact" className="underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black">
          Contact us
        </Link>
      </p>
      <p data-reveal data-reveal-delay="400" className="mt-8 text-[16px] text-black/65">
        Your first call is with Abdul.
      </p>
    </section>
  );
}
