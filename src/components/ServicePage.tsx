import Link from "next/link";
import InnerHero from "@/components/InnerHero";
import OfferSolutions from "@/components/OfferSolutions";
import ServiceCtaButton from "@/components/ServiceCtaButton";
import { TINT_ORDER, type Solution } from "@/lib/offers";
import { TRUST_LINE, type ServicePageData } from "@/data/service-pages";

/** Small uppercase label, the same one the offer cards use inside an opened card */
const LABEL = "text-[12px] font-semibold uppercase tracking-[0.14em] text-black lg:text-[14px]";
const TEXT = "text-[16px] leading-[26px] text-[#4b4f4a] lg:text-[18px] lg:leading-[29px]";
const TILE = "rounded-[18px] bg-white p-5 lg:rounded-[24px] lg:p-7";
const TILE_TITLE = "font-display text-[24px] leading-[1.15] text-black lg:text-[30px]";

/** Shown until real case studies (with client permission) are added */
const PLACEHOLDER_CASE: [string, string][] = [
  ["Client", "[TO CONFIRM]"],
  ["Problem", "[TO CONFIRM]"],
  ["What we did", "[TO CONFIRM]"],
  ["Result", "[TO CONFIRM]"],
];

const withStop = (t: string) => t.replace(/\.?$/, ".");

/** The service broken into the same expandable cards the offer pages use. Each card opens to its details. */
function serviceCards(s: ServicePageData): Omit<Solution, "tint">[] {
  return [
    {
      id: `${s.slug}-get`,
      label: s.name,
      title: "What You Get",
      chat: {
        greeting: `Hi I am the ${s.name} mascot. Ask me what you get and who it is for.`,
        suggestions: ["What do I get", "Who is this for", "What problem does it solve"],
      },
      description: s.getIntro ?? withStop(s.card.subline),
      metaLabel: "Who It Is For",
      meta: s.whoFor,
      details: (
        <div>
          <p data-critter-ledge className={LABEL}>
            The Problem
          </p>
          <p className={`mt-3 max-w-[760px] ${TEXT}`}>{s.problem}</p>
          <p className={`mt-10 lg:mt-14 ${LABEL}`}>Included</p>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:mt-6 lg:gap-6">
            {s.get.map((item) => (
              <li key={item.text}>
                {item.href ? (
                  <Link href={item.href} className={`btn-hover block h-full ${TILE}`}>
                    {item.title && <p className={TILE_TITLE}>{item.title}</p>}
                    <p className={`${item.title ? "mt-2" : ""} ${TEXT}`}>{item.text}</p>
                    <span className="mt-4 inline-block text-[15px] font-semibold text-black">See the service →</span>
                  </Link>
                ) : (
                  <div className={`h-full ${TILE}`}>
                    {item.title && <p className={TILE_TITLE}>{item.title}</p>}
                    <p className={`${item.title ? "mt-2" : ""} ${TEXT}`}>{item.text}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {s.getNote && <p className={`mt-8 max-w-[760px] ${TEXT}`}>{s.getNote}</p>}
        </div>
      ),
    },
    {
      id: `${s.slug}-how`,
      anchor: "how-it-works",
      label: s.name,
      title: "How It Works",
      chat: {
        greeting: `Hi I am the ${s.name} mascot. Ask me how it works and what you need to do.`,
        suggestions: ["How does it work", "What do I need to do", "How long does it take"],
      },
      description: s.steps.length ? s.steps.map((st) => st.title).join(". ") + "." : (s.stepsNote ?? "[TO CONFIRM]"),
      metaLabel: "Your Part",
      meta: s.youDo.join(". "),
      details: (
        <div>
          {s.steps.length > 0 && (
            <>
              <p className={LABEL}>Steps</p>
              <ol className="mt-5 flex flex-col gap-4 lg:mt-6">
                {s.steps.map((st) => (
                  <li key={st.title} className={TILE}>
                    <p className={TILE_TITLE}>{st.title}</p>
                    {st.text && <p className={`mt-2 ${TEXT}`}>{st.text}</p>}
                    <p className={`mt-3 ${LABEL}`}>{st.time}</p>
                  </li>
                ))}
              </ol>
            </>
          )}
          <p data-critter-ledge className={`${s.steps.length ? "mt-10 lg:mt-14" : ""} ${LABEL}`}>
            You Do / We Do
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:mt-6 lg:gap-6">
            {(
              [
                ["You do", s.youDo],
                ["We do", s.weDo],
              ] as const
            ).map(([title, list]) => (
              <div key={title} className={TILE}>
                <p className={TILE_TITLE}>{title}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {list.map((line) => (
                    <li key={line} className={TEXT}>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 font-display text-[30px] leading-[1.1] text-black lg:mt-14 lg:text-[44px]">{TRUST_LINE}</p>
        </div>
      ),
    },
    {
      id: `${s.slug}-cases`,
      anchor: "case-studies",
      label: s.name,
      title: "Case Studies",
      chat: {
        greeting: `Hi I am the ${s.name} mascot. Ask me about case studies for this service.`,
        suggestions: ["Do you have case studies", "Can I see real results", "How are case studies added"],
      },
      description: "Real clients only. Shared with their permission.",
      metaLabel: "Status",
      meta: s.caseStudies.length ? `${s.caseStudies.length} case studies` : "Placeholder cards until real case studies are added [TO CONFIRM]",
      details: (
        <div>
          <p data-critter-ledge className={LABEL}>
            {s.caseStudies.length ? "Case Studies" : "Case Study Placeholders"}
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:mt-6 lg:gap-6">
            {s.caseStudies.length
              ? s.caseStudies.map((c) => (
                  <Link key={c.href} href={c.href} className={`btn-hover block ${TILE}`}>
                    <CaseRows
                      rows={[
                        ["Client", c.client],
                        ["Problem", c.problem],
                        ["What we did", c.whatWeDid],
                        ["Result", c.result],
                      ]}
                    />
                  </Link>
                ))
              : [0, 1].map((i) => (
                  <div key={i} className={TILE}>
                    <CaseRows rows={PLACEHOLDER_CASE} />
                  </div>
                ))}
          </div>
        </div>
      ),
    },
    {
      id: `${s.slug}-start`,
      anchor: "start",
      label: s.name,
      title: "Price and How to Start",
      chat: {
        greeting: `Hi I am the ${s.name} mascot. Ask me about price and how to start.`,
        suggestions: ["How much does it cost", "How do I start", "What happens first"],
      },
      description: withStop(s.start.join(". ")),
      metaLabel: "Next Step",
      meta: s.cta.label,
      details: (
        <div>
          <p data-critter-ledge className={LABEL}>
            Before You Start
          </p>
          <ul className="mt-5 flex flex-col gap-3 lg:mt-6">
            {s.start.map((line) => (
              <li key={line} className={`${TILE} !py-4 lg:!py-5`}>
                <span className={TEXT}>{line}</span>
              </li>
            ))}
          </ul>
          <ServiceCtaButton cta={s.cta} className="mt-8 lg:mt-10" />
        </div>
      ),
    },
  ];
}

function CaseRows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="flex flex-col gap-4">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className={LABEL}>{k}</dt>
          <dd className={`mt-1 ${TEXT}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * A service detail page. Same layout as the offer pages: the hero, then the pill and heading,
 * then the pastel cards with their characters. Each card opens to the details of that part.
 * All text comes from src/data/service-pages.ts
 */
export default function ServicePage({ service }: { service: ServicePageData }) {
  const solutions: Solution[] = serviceCards(service).map((c, i) => ({ ...c, hideLabel: true, tint: TINT_ORDER[i % TINT_ORDER.length] }));
  return (
    <>
      <InnerHero
        title={service.card.headline}
        bot={service.slug}
        text={`${withStop(service.card.subline)} ${service.card.smallLine}`}
        ctaHref="#solutions"
        ctaLabel="Explore Solutions"
      />

      <section
        data-tour="offers"
        id="solutions"
        className="relative z-10 -mt-[50px] scroll-mt-[90px] rounded-t-[50px] bg-cream px-6 pb-20 pt-16 md:px-10 lg:px-[200px] lg:pb-[150px] lg:pt-[150px]"
      >
        <div className="lg:flex lg:items-start lg:justify-between">
          <Link href="/services" data-reveal className="flex h-16 min-w-[180px] items-center justify-center rounded-[40px] bg-lime px-8 text-[20px] leading-5 text-[#0a0a0a] btn-hover">
            {service.name}
          </Link>
          <div className="mt-8 lg:mt-0 lg:w-[780px]">
            <h2 data-reveal data-reveal-delay="100" className="font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] lg:text-[55.68px]">
              {service.card.subline}
            </h2>
            <p data-reveal data-reveal-delay="200" className="mt-4 text-[18px] leading-[28px] md:text-[20px] md:leading-[30px] lg:text-[24px] lg:leading-[34px]">
              Open a card to see the details. {TRUST_LINE}
            </p>
          </div>
        </div>

        <div className="mt-12 lg:mt-[100px]">
          <OfferSolutions solutions={solutions} />
        </div>
      </section>
    </>
  );
}
