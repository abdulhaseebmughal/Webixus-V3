import Image from "next/image";
import CountUp from "@/components/CountUp";
import {
  CaseCta,
  CaseIntro,
  CaseNav,
  ExternalButton,
  LABEL,
  LinkedInEmbed,
  OutlineButton,
  PAD,
  ScrollText,
  SectionHead,
  TINT,
} from "@/components/case-studies/CaseParts";

const IMG = "/Offers%20images/web%20solution";
const SITE = "https://www.stallyckan.se/";

const STATS = [
  { label: "Stallyckan has been running", value: "12 Yrs" },
  { label: "People found a home there", value: "58+" },
  { label: "Design call after a sick horse all night", value: "3 hrs" },
  { label: "That changed our entire direction", value: "1 sentence" },
];

const STEPS = [
  {
    title: "The question that started everything",
    text: "Abdul asked Jeanette one question. What matters most about your work? She answered in a single sentence. He read it three times, then sat with it. That sentence became the foundation for everything Webixus does next.",
  },
  {
    title: "A three hour design call",
    text: "Jeanette had cared for a sick horse all night. Three vet visits in three days. She showed up to the design call anyway. Almost three hours. Every page. Every image. Every detail. That is not just who she is. That is the soul of Stallyckan.",
  },
  {
    title: "A custom built website",
    text: "A bilingual Swedish and English website built for Stallyckan i Mark. Designed to reflect the depth and warmth of the farm. Built for LSS visitors, riders, and anyone looking for a place in nature that welcomes them fully.",
  },
  {
    title: "Contract and official partnership",
    text: "Partnership agreement signed and publicly announced on July 14, 2025. Webixus became the Official Digital Partner of Stallyckan i Mark. A long term technical partnership, not a one time project.",
  },
  {
    title: "Referrals and community growth",
    text: "Jeanette immediately connected us with Lisa Sjöström and the OHI network for horse assisted interventions. She is not just a partner. She is quietly opening doors for Swedish farms and rural organizations that need to be found online.",
  },
];

export default function StallyckanCase() {
  return (
    <>
      {/* 1. Intro with the founder card */}
      <CaseIntro
        tag="Official Digital Partner July 2025"
        title="Stallyckan i Mark"
        text="A therapeutic farm in Sweden where horses and humans heal together. Where people of all abilities find a home. Where over 60 people across 12 years found somewhere they belonged."
        primary={{ label: "Visit stallyckan.se", href: SITE }}
        secondary={{ label: "Read our story", href: "#story" }}
        card={{
          logo: { src: `${IMG}/stallyckan_logo_small-185x30.png`, alt: "Stallyckan", width: 185, height: 30 },
          photo: `${IMG}/jenne.jpg`,
          name: "Jeanette Kobilsek",
          role: "Founder, Stallyckan i Mark",
          location: "Västra Götaland, Sweden",
          rows: [
            ["Type", "Therapeutic Farm + Riding School"],
            ["Country", "Sweden"],
            ["Partnership", "Official since July 14, 2025"],
            ["Served", "60+ people across 12 years"],
            ["Stack", "WordPress · 10 Pages"],
          ],
        }}
      />

      {/* 2. Reviews: three LinkedIn posts */}
      <section className={`pb-16 lg:pb-[140px] ${PAD}`}>
        <SectionHead label="Reviews" title="Her review. Her clients. Her words. Nothing staged." className="max-w-[1000px]" />
        <div className="mt-10 grid items-start gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          <LinkedInEmbed
            src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7498066738832568320?collapsed=1"
            height={670}
            title="Video review from Jeanette on LinkedIn"
            label="Video review"
            tint={TINT.green}
          />
          <LinkedInEmbed
            src="https://www.linkedin.com/embed/feed/update/urn:li:share:7485073173428813824?collapsed=1"
            height={670}
            title="A client who found Stallyckan on Google"
            label="A client from Google"
            tint={TINT.blue}
            delay={120}
          />
          <LinkedInEmbed
            src="https://www.linkedin.com/embed/feed/update/urn:li:share:7493002938928263168?collapsed=1"
            height={670}
            title="Stallyckan recommended by ChatGPT"
            label="Recommended by ChatGPT"
            tint={TINT.sand}
            delay={240}
          />
        </div>
      </section>

      {/* 3. The beginning */}
      <section className={`pb-16 lg:pb-[120px] ${PAD}`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[100px]">
          <SectionHead
            label="The beginning"
            title={
              <>
                One sentence.
                <br />
                Three readings.
                <br />
                One decision.
              </>
            }
          />
          <div>
            <ScrollText
              as="blockquote"
              text="I want everyone to be able to be near animals and enjoy nature. Regardless of their abilities or disabilities. Regardless of ethnicity, religion, age or gender. And doing so without ever jeopardizing the animal welfare."
              className="font-display text-[28px] italic leading-[1.3] md:text-[34px] lg:text-[46px]"
            />
            <ScrollText
              text="Two months ago, Abdul Haseeb asked Jeanette what mattered most about her work. She answered in one sentence, and it changed the direction of our entire team. We stopped asking how do we get more clients and started asking whose work deserves to be found. Stallyckan i Mark is not just our first Swedish client. It is the reason Webixus exists the way it does today: focused, purposeful, and committed to one thing, building digital homes for places that change lives quietly."
              className="mt-8 text-[17px] leading-[28px] lg:mt-12 lg:text-[20px] lg:leading-[34px]"
            />
          </div>
        </div>

        <div className={`mt-14 grid grid-cols-2 gap-x-6 gap-y-10 rounded-[28px] px-6 py-10 lg:mt-24 lg:grid-cols-4 lg:px-12 lg:py-14 ${TINT.green}`}>
          {STATS.map((s, i) => (
            <div key={s.label} data-reveal data-reveal-delay={i * 100}>
              <p className="text-[14px] leading-[20px] text-[#4b4f4a] lg:text-[16px]">{s.label}</p>
              <p className="mt-3 font-display text-[40px] leading-none text-black lg:mt-5 lg:text-[64px] [font-variant-numeric:lining-nums]">
                <CountUp value={s.value} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. The story */}
      <section id="story" className={`scroll-mt-[90px] pb-16 text-center lg:pb-[120px] ${PAD}`}>
        <SectionHead label="The story" title="She showed up anyway." center />
        <div className="mx-auto mt-8 flex max-w-[900px] flex-col gap-6 lg:mt-12 lg:gap-8">
          <ScrollText
            text="Jeanette had cared for a sick horse all night before our first real design call. Three vet visits in three days. Boom was ill. She was exhausted."
            className="text-[18px] leading-[30px] lg:text-[24px] lg:leading-[40px]"
          />
          <ScrollText
            text="She showed up anyway. Almost three hours. Every page. Every image. Every detail of what Stallyckan is and what it should feel like online. She did not rush. She did not reschedule. She cared about every word."
            className="text-[18px] leading-[30px] lg:text-[24px] lg:leading-[40px]"
          />
          <ScrollText
            text="That is not just who she is as a person. That is the soul of Stallyckan. And that soul deserves to be seen far beyond LinkedIn."
            className="text-[18px] leading-[30px] lg:text-[24px] lg:leading-[40px]"
          />
        </div>

        <div className="mx-auto mt-16 max-w-[1000px] lg:mt-24">
          <p data-reveal className={LABEL}>
            Jeanette on Webixus
          </p>
          <ScrollText
            as="blockquote"
            text="“You are the best! You are way too cheap. Save your price on different packages. We Swedes are suspicious when things are too cheap but we also love it when good things are actually affordable.”"
            className="mt-6 font-display text-[26px] italic leading-[1.35] md:text-[32px] lg:mt-8 lg:text-[44px]"
          />
          <p data-reveal className="mt-6 text-[15px] text-[#5f645e] lg:text-[17px]">
            Jeanette Kobilsek, Founder of Stallyckan i Mark
          </p>
        </div>
      </section>

      {/* 5. The partnership document */}
      <section className={`pb-16 text-center lg:pb-[140px] ${PAD}`}>
        <p data-reveal className={LABEL}>
          The partnership
        </p>
        <div data-reveal data-reveal-delay="100" className="mx-auto mt-8 max-w-[900px] rounded-[28px] bg-white p-3 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.35)] lg:mt-12 lg:p-5">
          <Image
            src={`${IMG}/Webixus_Stallyckan-1_qsembm.png`}
            alt="Public declaration of partnership between Team Webixus and Stallyckan i Mark, with signatures"
            width={1654}
            height={2339}
            sizes="(min-width: 1280px) 900px, 100vw"
            className="h-auto w-full rounded-[18px]"
          />
        </div>
      </section>

      {/* 6. How it unfolded */}
      <section className={`py-16 lg:py-[140px] ${PAD} ${TINT.green} mx-3 rounded-[40px] lg:mx-[14px] lg:rounded-[50px]`}>
        <SectionHead label="How it unfolded" title="From one question to a founding partnership." center className="max-w-[900px]" />
        <ol className="mx-auto mt-10 flex max-w-[1100px] flex-col gap-4 lg:mt-16 lg:gap-6">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              data-reveal-delay={Math.min(i, 3) * 100}
              className="grid grid-cols-[44px_minmax(0,1fr)] gap-4 rounded-[24px] bg-white p-6 lg:grid-cols-[90px_minmax(0,1fr)] lg:gap-8 lg:p-10"
            >
              <span className="font-display text-[26px] leading-none text-black lg:text-[40px]">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[18px] font-semibold text-black lg:text-[24px]">{step.title}</h3>
                <ScrollText text={step.text} className="mt-3 text-[16px] leading-[26px] lg:text-[19px] lg:leading-[31px]" />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 7. Closing */}
      <div className="pt-16 lg:pt-[140px]">
        <CaseCta
          label="The work continues"
          quote="Your work deserves to be found. Not because we want your business. Because it matters."
          by="Abdul Haseeb, Lead at Webixus"
        >
          <ExternalButton href={SITE}>Talk with Jeanette</ExternalButton>
          <OutlineButton href={SITE} light>
            Visit stallyckan.se
          </OutlineButton>
        </CaseCta>
      </div>

      <CaseNav slug="stallyckan" />
    </>
  );
}
