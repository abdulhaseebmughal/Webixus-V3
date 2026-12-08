import Link from "next/link";
import Image from "next/image";
import { TEAM } from "@/data/about";

/** The LinkedIn mark (the icon set in use has no brand icons) */
function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

/**
 * The team: one square photo per person with the name and role under it. On hover a soft arched shade rises behind
 * the person, the name takes the green ink sweep and their LinkedIn link shows. Phones always show the link.
 */
export default function TeamSection() {
  return (
    <section data-tour="team" className="relative w-full px-6 pb-20 pt-10 lg:px-[100px] lg:pb-[130px] lg:pt-[60px]">
      <div className="mx-auto max-w-[900px] text-center">
        <Link href="/contact" data-reveal className="mx-auto inline-flex h-12 items-center rounded-[40px] bg-lime px-7 text-[18px] text-[#0a0a0a] btn-hover">
          Our Team
        </Link>
        <h2 data-reveal data-reveal-delay="100" className="mt-6 font-display text-[clamp(36px,3.3vw,64px)] leading-[1.1] tracking-[-0.03em]">
          The People Behind WEBIXUS
        </h2>
        <p data-reveal data-reveal-delay="200" className="mx-auto mt-5 max-w-[640px] text-[18px] leading-[28px] text-black/70">
          A small and focused crew that designs and builds and ships.
        </p>
      </div>

      <ul className="mx-auto mt-12 grid max-w-[1320px] grid-cols-2 gap-x-3 gap-y-8 lg:mt-[70px] lg:grid-cols-4 lg:gap-x-8">
        {TEAM.map((m, i) => (
          <li key={m.name} data-reveal data-reveal-delay={i * 100}>
            <div className="team-card ink-host relative flex h-full flex-col items-center px-3 pb-7 text-center md:px-5 lg:pb-10">
              <span aria-hidden className="team-shade absolute inset-x-0 bottom-0 top-[70px] md:top-[95px] lg:top-[115px]" />

              <div className="team-photo relative size-[140px] overflow-hidden rounded-[18px] border-[5px] border-white bg-white md:size-[190px] lg:size-[230px]">
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(min-width: 1280px) 230px, (min-width: 768px) 190px, 140px"
                  className="object-cover object-[50%_20%]"
                />
              </div>

              <h3 className="relative mt-5 font-display text-[22px] leading-[1.15] tracking-[-0.01em] md:text-[26px] lg:mt-7 lg:text-[30px]">
                <span className="ink-sweep [--ink-rest:#0a0a0a]">{m.name}</span>
              </h3>
              <p className="relative mt-1.5 text-[14px] text-black/60 lg:text-[16px]">{m.role}</p>

              <div className="team-in relative mt-4 lg:mt-5">
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name} on LinkedIn`}
                  className="btn-hover grid size-10 place-items-center rounded-full border border-black/10 bg-white text-[#0a0a0a] lg:size-11"
                >
                  <LinkedInIcon className="size-[17px] lg:size-[18px]" />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
