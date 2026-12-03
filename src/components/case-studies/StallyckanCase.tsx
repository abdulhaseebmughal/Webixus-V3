import Image from "next/image";
import Link from "next/link";
import CountUp from "@/components/CountUp";
import { CaseNav, LABEL, PAD, TINT } from "@/components/case-studies/CaseParts";
import { CaseStudyCTA, CaseStudyHero, Narrative, ProjectShowcase, ProjectSnapshot } from "@/components/case-studies/CaseSections";
import EmbedFrame from "@/components/client-voices/EmbedFrame";

const IMG = "/Offers%20images/web%20solution";
const SITE = "https://www.stallyckan.se/";
const VIDEO = "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7498066738832568320?collapsed=1";
const VIDEO_ORIGINAL = "https://www.linkedin.com/feed/update/urn:li:ugcPost:7498066738832568320/";

/** Partnership Story: a founder, one question, and a relationship that grew out of a website. */
export default function StallyckanCase() {
  return (
    <>
      {/* 1. Hero */}
      <CaseStudyHero
        crumb="Stallyckan i Mark"
        tag="Official Digital Partner · July 2025"
        title="Stallyckan i Mark: A Founding Partnership."
        text="How a shared vision brought Stallyckan i Mark and Team Webixus together, and led to a long-term digital partnership."
        primary={{ label: "Explore the story", href: "#story" }}
        secondary={{ label: "Visit Stallyckan", href: SITE, external: true }}
        image={`${IMG}/stallyckan-cover.jpg`}
        imageAlt="The Stallyckan i Mark website shown on a laptop"
      />

      {/* 2. Client snapshot */}
      <ProjectSnapshot
        rows={[
          ["Client", "Jeanette Kobilsek, Founder"],
          ["Industry", "Therapeutic farm and riding school"],
          ["Country", "Sweden, Västra Götaland"],
          ["Partnership", "Official Digital Partner since July 14, 2025"],
          ["Project scope", "Custom website, 10 pages, in Swedish and English"],
          ["Technology", "WordPress"],
        ]}
      />

      {/* 3. The beginning */}
      <section id="story" className={`scroll-mt-[90px] py-12 lg:py-[80px] ${PAD}`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[90px]">
          <div>
            <p data-reveal className={LABEL}>The beginning</p>
            <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">
              One sentence.
              <br />
              Three readings.
              <br />
              One decision.
            </h2>
          </div>
          <div>
            <blockquote data-reveal className="font-display text-[26px] italic leading-[1.3] text-black md:text-[32px] lg:text-[40px]">
              “I want everyone to be able to be near animals and enjoy nature. Regardless of their abilities or disabilities. Regardless of ethnicity, religion, age or gender. And doing so without ever jeopardizing the animal welfare.”
            </blockquote>
            <p data-reveal className={`mt-4 ${LABEL} !text-[#5f645e]`}>Jeanette Kobilsek, answering what matters most about her work</p>
            <p data-reveal className="mt-8 text-[17px] leading-[28px] text-[#2b2e2a] lg:text-[20px] lg:leading-[33px]">
              Abdul Haseeb asked Jeanette what mattered most about her work. She answered in one sentence, and it changed the direction of our entire team. We stopped asking how do we get more clients and started asking whose work deserves to be found. Stallyckan i Mark is not just our first Swedish client. It is the reason Webixus exists the way it does today: focused, purposeful, and committed to one thing, building digital homes for places that change lives quietly.
            </p>
          </div>
        </div>
        <div className={`mt-12 grid grid-cols-2 gap-x-6 gap-y-8 rounded-[28px] px-6 py-9 lg:mt-16 lg:max-w-[760px] lg:px-12 lg:py-12 ${TINT.green}`}>
          {[
            { label: "Years Stallyckan has been running", value: "12" },
            { label: "People who found a home there", value: "58+" },
          ].map((s, i) => (
            <div key={s.label} data-reveal data-reveal-delay={i * 100}>
              <p className="text-[14px] leading-[20px] text-[#4b4f4a] lg:text-[16px]">{s.label}</p>
              <p className="mt-3 font-display text-[44px] leading-none text-black lg:text-[64px] [font-variant-numeric:lining-nums]">
                <CountUp value={s.value} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. The challenge */}
      <Narrative
        label="The challenge"
        title="A farm where everyone belongs needed a website that says so."
        paragraphs={[
          "Stallyckan i Mark is a therapeutic farm and riding school in Västra Götaland, Sweden, where horses and humans heal together and people of all abilities find a home.",
          "Its website had to welcome LSS visitors, riders and anyone looking for a place in nature that welcomes them fully, in both Swedish and English, and reflect the depth and warmth of the farm.",
        ]}
      />

      {/* 5. Our approach */}
      <Narrative
        label="Our approach"
        title="We started by understanding the farm, not designing a template."
        paragraphs={[
          "Abdul asked Jeanette one question: what matters most about your work? He read her one-sentence answer three times, then sat with it. That sentence became the foundation for the whole project.",
          "Jeanette had cared for a sick horse all night before our first real design call. She showed up anyway. Almost three hours, going through every page, every image and every detail of what Stallyckan is and what it should feel like online.",
        ]}
      />

      {/* 6. What we built */}
      <ProjectShowcase
        label="What we built"
        title="A digital home for Stallyckan."
        src={`${IMG}/stallyckan-cover.jpg`}
        alt="The Stallyckan i Mark website"
        caption="A custom built website on WordPress: ten pages, in Swedish and English, designed to reflect the depth and warmth of the farm."
        href={SITE}
        tint={TINT.green}
      />

      {/* 7. Client experience */}
      <section className={`py-12 lg:py-[80px] ${PAD}`}>
        <div className="max-w-[1000px]">
          <p data-reveal className={LABEL}>Client experience</p>
          <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">Don&apos;t just take our word for it. Hear Jeanette&apos;s.</h2>
        </div>
        <div className="mt-10 grid items-start gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-[60px]">
          <figure data-reveal className={`rounded-[28px] p-7 lg:p-12 ${TINT.green}`}>
            <blockquote className="font-display text-[24px] italic leading-[1.3] text-black md:text-[28px] lg:text-[34px]">
              “You are the best! You are way too cheap. Save your price on different packages. We Swedes are suspicious when things are too cheap but we also love it when good things are actually affordable.”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <Image src={`${IMG}/jenne.jpg`} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
              <span>
                <span className="block text-[17px] font-semibold text-black">Jeanette Kobilsek</span>
                <span className="block text-[14px] text-[#4b4f4a]">Founder, Stallyckan i Mark</span>
              </span>
            </figcaption>
          </figure>
          <div data-reveal data-reveal-delay="120">
            <EmbedFrame kind="video" src={VIDEO} height={670} title="Jeanette Kobilsek video review" poster={`${IMG}/jenne.jpg`} posterAlt="Jeanette Kobilsek" />
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
              <a href={VIDEO_ORIGINAL} target="_blank" rel="noopener noreferrer" className="underline decoration-black/25 underline-offset-4 hover:decoration-black">
                View the original post on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <Link href="/client-voices" className="underline decoration-black/25 underline-offset-4 hover:decoration-black">
                More client voices
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 8. The partnership */}
      <section className={`py-12 lg:py-[80px] ${PAD}`}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[90px]">
          <div>
            <p data-reveal className={LABEL}>The partnership</p>
            <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">From a website project to an Official Digital Partnership.</h2>
            <p data-reveal className="mt-6 text-[18px] leading-[30px] text-[#2b2e2a] lg:text-[22px] lg:leading-[36px]">
              The partnership agreement was signed and publicly announced on July 14, 2025. Webixus became the Official Digital Partner of Stallyckan i Mark: a long term technical partnership, not a one time project.
            </p>
          </div>
          <div data-reveal data-reveal-delay="120" className="mx-auto w-full max-w-[460px] rounded-[28px] bg-white p-3 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.35)] lg:p-4">
            <Image
              src={`${IMG}/Webixus_Stallyckan-1_qsembm.png`}
              alt="Public declaration of partnership between Team Webixus and Stallyckan i Mark, with signatures"
              width={1654}
              height={2339}
              sizes="(min-width: 1024px) 460px, 100vw"
              className="h-auto w-full rounded-[18px]"
            />
          </div>
        </div>
      </section>

      {/* 9. Beyond the project */}
      <Narrative
        label="Beyond the project"
        title="One partner leads to the next."
        paragraphs={[
          "Jeanette immediately connected us with Lisa Sjöström and the OHI network for horse assisted interventions. She is not just a partner. She is quietly opening doors for Swedish farms and rural organizations that need to be found online.",
        ]}
      />

      {/* 10. CTA and navigation */}
      <CaseStudyCTA headline="Your work deserves to be found." text="Let's build a digital presence that reflects what your business stands for." />
      <CaseNav slug="stallyckan" related={[{ label: "Web Solutions", href: "/services/web-solutions" }, { label: "Client Voices", href: "/client-voices" }]} />
    </>
  );
}
