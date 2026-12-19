import Image from "next/image";
import { TEAM } from "@/data/about";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";

/**
 * About: who else is involved. One row of round photos with name and role. No boxes. Each name opens that person's
 * LinkedIn so a visitor can check it. Names and roles must match each LinkedIn exactly (src/data/about.ts TEAM).
 */
export default function TeamSection() {
  return (
    <section data-tour="team" id="team" className="w-full scroll-mt-24 bg-cream px-6 py-16 lg:px-[200px] lg:py-[120px]">
      {/* Heading on the left, the one line about the crew on the right (stacked on phones) */}
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
        <div>
          <Eyebrow>The people</Eyebrow>
          <h2 data-reveal data-reveal-delay="100" className={`mt-5 ${H2}`}>
            The People Behind Webixus
          </h2>
        </div>
        <p data-reveal data-reveal-delay="200" className="mt-5 max-w-[65ch] text-[18px] leading-[30px] text-black/70 lg:mt-0 lg:max-w-[320px] lg:pb-1.5">
          A small crew that designs and builds and ships.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-10">
        {TEAM.map((m, i) => (
          <li key={m.name} data-reveal data-reveal-delay={i * 100} className="flex flex-col items-center text-center">
            <div className="relative size-[128px] overflow-hidden rounded-full bg-[#e2ded9] ring-1 ring-black/10 md:size-[170px] lg:size-[200px]">
              <Image src={m.photo} alt={m.name} fill sizes="(min-width: 1024px) 200px, (min-width: 768px) 170px, 128px" className="object-cover object-[50%_20%]" />
            </div>
            <a
              href={m.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 font-display text-[22px] leading-[1.2] tracking-[-0.01em] decoration-black/30 underline-offset-4 hover:underline lg:mt-6 lg:text-[28px]"
            >
              {m.name}
            </a>
            <p className="mt-1.5 text-[15px] text-black/60 lg:text-[16px]">{m.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
