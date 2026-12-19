import Image from "next/image";
import { CaseNav, LABEL, PAD } from "@/components/case-studies/CaseParts";
import { CaseStudyCTA, CaseStudyHero, ClientExperience, Narrative, ProjectSnapshot } from "@/components/case-studies/CaseSections";
import StoryGrid from "@/components/case-studies/StoryGrid";
import { JEANETTE_REVIEW, SNAPSHOT } from "@/data/stallyckan";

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
        text="How a shared vision brought Stallyckan i Mark and Team Webixus together and led to a long term digital partnership."
        primary={{ label: "Visit the website", href: SITE, external: true }}
        secondary={{ label: "Explore the story", href: "#story" }}
        image={`${IMG}/stallyckan-cover.jpg`}
        imageAlt="The Stallyckan i Mark website shown on a laptop"
      />

      {/* 2. Client snapshot */}
      <ProjectSnapshot rows={SNAPSHOT} />

      {/* 3. The beginning, the challenge and our approach, with the Jeanette guide */}
      <StoryGrid />

      {/* 5. Client experience */}
      <ClientExperience
        id="experience"
        title="Do not just take our word for it. Hear it from Jeanette."
        quote={JEANETTE_REVIEW}
        name="Jeanette Kobilsek"
        role="Founder · Stallyckan i Mark"
        photo={`${IMG}/jenne.jpg`}
        video={{ kind: "linkedin", src: VIDEO, height: 670 }}
        original={{ href: VIDEO_ORIGINAL, label: "View the original post on LinkedIn" }}
      />

      {/* 6. The partnership */}
      <section id="partnership" data-tour="partnership" className={`scroll-mt-[90px] py-12 lg:py-[80px] ${PAD}`}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[90px]">
          <div>
            <p data-reveal className={LABEL}>The partnership</p>
            <h2 data-reveal data-reveal-delay="100" className="mt-4 font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black md:text-[42px] lg:mt-6 lg:text-[56px]">From a website project to an Official Digital Partnership.</h2>
            <p data-reveal className="mt-6 text-[18px] leading-[30px] text-[#2b2e2a] lg:text-[22px] lg:leading-[36px]">
              The partnership agreement was signed and publicly announced on 14 July 2025. Webixus became the Official Digital Partner of Stallyckan i Mark: a long term technical partnership not a one time project.
            </p>
          </div>
          <div data-reveal data-reveal-delay="120" className="mx-auto w-full max-w-[460px] rounded-[28px] border border-border bg-white/70 p-3 lg:p-4">
            <Image
              src={`${IMG}/Webixus_Stallyckan-1_qsembm.png`}
              alt="Public declaration of partnership between Team Webixus and Stallyckan i Mark with signatures"
              width={1654}
              height={2339}
              sizes="(min-width: 1024px) 460px, 100vw"
              className="h-auto w-full rounded-[18px]"
            />
          </div>
        </div>
      </section>

      {/* 7. Beyond the project */}
      <Narrative
        label="Beyond the project"
        title="One partner leads to the next."
        paragraphs={[
          "Jeanette immediately connected us with Lisa Sjöström and the OHI network for horse assisted interventions. She is not just a partner. She is quietly opening doors for Swedish farms and rural organizations that need to be found online.",
        ]}
      />

      {/* 8. CTA and navigation */}
      <CaseStudyCTA headline="Your work deserves to be found." text="Let us build a digital presence that reflects what your business stands for." />
      <CaseNav
        slug="stallyckan"
        service={{ label: "Found Everywhere", href: "/services/ai-visibility", note: "Stallyckan i Mark comes up first on ChatGPT and Google AI." }}
        related={[{ label: "Our Services", href: "/services" }, { label: "Client Voices", href: "/client-voices" }]}
      />
    </>
  );
}
