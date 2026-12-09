import Link from "next/link";
import InnerHero from "@/components/InnerHero";
import OfferSolutions from "@/components/OfferSolutions";
import ServiceCtaButton from "@/components/ServiceCtaButton";
import PageFaq from "@/components/PageFaq";
import { TINT_ORDER, type Solution } from "@/lib/offers";
import { CASE_STUDIES } from "@/lib/case-studies";
import { primaryTarget } from "@/data/booking";
import { publishedVoices } from "@/data/client-voices";
import { PRIMARY_CTA, TRUST_LINE, getServicePage, type OfferPage, type ServicePageData } from "@/data/service-pages";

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
/** "The Chosen System" keeps its own article, any other name gets "the" */
const theName = (name: string) => (/^the /i.test(name) ? name : `the ${name}`);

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
        thought: "Want to see what you get?",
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
        thought: "Curious how it works?",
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
        thought: "Want to see real work?",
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
        thought: "Ready to start?",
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

/**
 * An offer page (a service with an offer block). Same four cards, filled only with confirmed facts. Every decision
 * that is still empty in offer.decisions is left out of the page completely. When the items of What You Get link to
 * their own pages (The Chosen System) they show as the parts of one system; plain items show as a simple list.
 */
function offerCards(s: ServicePageData, offer: OfferPage): Omit<Solution, "tint">[] {
  const d = offer.decisions;
  // The three parts of the system, each with its outcome line from its own page
  const parts = s.get.map((item) => {
    const part = item.href ? getServicePage(item.href.replace("/services/", "")) : undefined;
    return { name: item.title ?? part?.name ?? "", outcome: part?.card.smallLine ?? "", what: item.text, href: item.href };
  });
  // Past work only: website and brand projects. Nothing labelled AI, and the hidden AI case study only once D12 is set
  const proof = CASE_STUDIES.filter((c) => !/\bAI\b/i.test(c.kind)).slice(0, 4);
  const filled = (
    [
      ["Price", d.price],
      ["Payment", d.payment],
      ["Guarantee", d.guarantee],
      ["Clients per month", d.capacity],
    ] as [string, string][]
  ).filter(([, v]) => v.trim());
  const bonuses = d.bonuses.filter((b) => b.trim());
  const effort = d.effort.filter((e) => e.trim());
  const system = parts.some((p) => p.href);
  const who = theName(s.name);
  const voices = publishedVoices().length > 0;
  return [
    {
      id: `${s.slug}-get`,
      label: s.name,
      title: "What You Get",
      description: s.getIntro ?? withStop(s.card.subline),
      metaLabel: "Who It Is For",
      meta: s.whoFor,
      chat: {
        greeting: `Hi I am ${who} mascot. Ask me what you get and who it is for.`,
        suggestions: system ? ["What do I get", "Who is this for", "How do the three parts work together"] : ["What do I get", "Who is this for", "What problem does it solve"],
        thought: system ? "Want more booked calls?" : "Want to see what you get?",
      },
      details: system ? (
        <div>
          <p data-critter-ledge className={LABEL}>
            One System
          </p>
          <ul className="mt-5 grid gap-4 md:grid-cols-3 lg:mt-6 lg:gap-6">
            {parts.map((p) => (
              <li key={p.name}>
                <Link href={p.href ?? "/services"} className={`btn-hover flex h-full flex-col ${TILE}`}>
                  <p className={TILE_TITLE}>{p.name}</p>
                  {p.outcome && <p className="mt-3 text-[17px] font-semibold leading-[26px] text-black lg:text-[19px]">{p.outcome}</p>}
                  <p className={`mt-2 ${TEXT}`}>{p.what}</p>
                  <span className="mt-auto pt-5 text-[15px] font-semibold text-black">See the service →</span>
                </Link>
              </li>
            ))}
          </ul>
          {(d.price.trim() || d.payment.trim()) && (
            <p className={`mt-8 ${TEXT}`}>{[d.price, d.payment].filter((v) => v.trim()).join(" ")}</p>
          )}
        </div>
      ) : (
        <div>
          <p data-critter-ledge className={LABEL}>
            The Problem
          </p>
          <p className={`mt-3 max-w-[760px] ${TEXT}`}>{s.problem}</p>
          <p className={`mt-10 lg:mt-14 ${LABEL}`}>Included</p>
          <ul className="mt-5 grid gap-4 md:grid-cols-3 lg:mt-6 lg:gap-6">
            {parts.map((p) => (
              <li key={p.what} className={`h-full ${TILE}`}>
                <p className={TEXT}>{p.what}</p>
              </li>
            ))}
          </ul>
          {(d.price.trim() || d.payment.trim()) && (
            <p className={`mt-8 ${TEXT}`}>{[d.price, d.payment].filter((v) => v.trim()).join(" ")}</p>
          )}
        </div>
      ),
    },
    {
      id: `${s.slug}-how`,
      anchor: "how-it-works",
      label: s.name,
      title: "How It Works",
      description: effort.length ? `Your part is small. ${effort.join(" ")}` : TRUST_LINE,
      metaLabel: "First Call",
      meta: "With the founder. No sales team.",
      chat: {
        greeting: `Hi I am ${who} mascot. Ask me how it works and what you need to do.`,
        suggestions: ["How does it work", "What do I need to do", "How long does it take"],
        thought: effort.length ? "Your part is small" : "Curious how it works?",
      },
      details: (
        <div>
          <p data-critter-ledge className={LABEL}>
            Low Effort for You
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:mt-6 lg:gap-6">
            <div className={TILE}>
              <p className={TILE_TITLE}>First call</p>
              <p className={`mt-2 ${TEXT}`}>First call is with the founder with no sales team.</p>
            </div>
            {effort.length > 0 && (
              <div className={TILE}>
                <p className={TILE_TITLE}>Your part</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {effort.map((e) => (
                    <li key={e} className={TEXT}>
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {d.timeline.trim() && (
              <div className={TILE}>
                <p className={TILE_TITLE}>Time to live</p>
                <p className={`mt-2 ${TEXT}`}>{d.timeline}</p>
              </div>
            )}
          </div>
          <p className="mt-10 font-display text-[30px] leading-[1.1] text-black lg:mt-14 lg:text-[44px]">{TRUST_LINE}</p>
        </div>
      ),
    },
    {
      id: `${s.slug}-cases`,
      anchor: "proof",
      label: s.name,
      title: "Proof",
      description: "Real clients and real projects you can read in full.",
      metaLabel: "Honest Note",
      meta: "This is past website and brand work. Not AI results.",
      chat: {
        greeting: `Hi I am ${who} mascot. Ask me about our past work.`,
        suggestions: ["What work have you done", "Do you have AI results", "Where can I read a case study"],
        thought: "Want to see our work?",
      },
      details:
        offer.proof === "note" ? (
          <div>
            <p data-critter-ledge className={LABEL}>
              Real Projects
            </p>
            <div className="mt-5 flex flex-wrap gap-3 lg:mt-6">
              <Link href="/case-studies" className="btn-hover inline-flex h-[50px] items-center rounded-[80px] border border-black/80 px-7 text-[16px] font-semibold text-black lg:h-[56px]">
                All case studies
              </Link>
              {voices && (
                <Link href="/client-voices" className="btn-hover inline-flex h-[50px] items-center rounded-[80px] border border-black/80 px-7 text-[16px] font-semibold text-black lg:h-[56px]">
                  Client voices
                </Link>
              )}
            </div>
          </div>
        ) : (
        <div>
          <p data-critter-ledge className={LABEL}>
            Website and Brand Work
          </p>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:mt-6 lg:gap-6">
            {proof.map((c) => (
              <li key={c.slug}>
                <Link href={`/case-studies/${c.slug}`} className={`btn-hover flex h-full flex-col ${TILE}`}>
                  <p className={TILE_TITLE}>{c.name}</p>
                  <p className={`mt-2 ${TEXT}`}>{c.kind}</p>
                  <span className="mt-auto pt-5 text-[15px] font-semibold text-black">Read the case study →</span>
                </Link>
              </li>
            ))}
            {d.aiCaseStudy.trim() && (
              <li>
                <Link href={d.aiCaseStudy} className={`btn-hover flex h-full flex-col ${TILE}`}>
                  <p className={TILE_TITLE}>AI case study</p>
                  <span className="mt-auto pt-5 text-[15px] font-semibold text-black">Read the case study →</span>
                </Link>
              </li>
            )}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Link href="/case-studies" className="btn-hover inline-flex h-[50px] items-center rounded-[80px] border border-black/80 px-7 text-[16px] font-semibold text-black lg:h-[56px]">
              All case studies
            </Link>
            <Link href="/client-voices" className="btn-hover inline-flex h-[50px] items-center rounded-[80px] border border-black/80 px-7 text-[16px] font-semibold text-black lg:h-[56px]">
              Client voices
            </Link>
          </div>
        </div>
      ),
    },
    {
      id: `${s.slug}-start`,
      anchor: "start",
      label: s.name,
      title: "Price and How to Start",
      description: "Start with the Free Growth Check. It is free.",
      metaLabel: "Next Step",
      meta: PRIMARY_CTA.label,
      chat: {
        greeting: `Hi I am ${who} mascot. Ask me how to start.`,
        suggestions: ["How much does it cost", "How do I start", "What happens on the first call"],
        thought: "Ready for your free check?",
      },
      details: (
        <div>
          {(filled.length > 0 || bonuses.length > 0) && (
            <ul className="mb-10 flex flex-col gap-3 lg:mb-14">
              {filled.map(([k, v]) => (
                <li key={k} className={`${TILE} !py-4 lg:!py-5`}>
                  <p className={LABEL}>{k}</p>
                  <p className={`mt-1 ${TEXT}`}>{v}</p>
                </li>
              ))}
              {bonuses.length > 0 && (
                <li className={`${TILE} !py-4 lg:!py-5`}>
                  <p className={LABEL}>Bonuses</p>
                  <ul className="mt-1 flex flex-col gap-1">
                    {bonuses.map((b) => (
                      <li key={b} className={TEXT}>
                        {b}
                      </li>
                    ))}
                  </ul>
                </li>
              )}
            </ul>
          )}
          <p data-critter-ledge className={LABEL}>
            Next Step
          </p>
          <p className={`mt-3 max-w-[760px] ${TEXT}`}>
            The Free Growth Check is a short conversation with the Webixus AI. You get a personal growth plan. It is free and has no sales pitch.
          </p>
          <ServiceCtaButton cta={PRIMARY_CTA} className="mt-8 lg:mt-10" />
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
 * The main offer page (a service with an `offer` block) adds the problem under the hero, a closing band and a short FAQ.
 * All text comes from src/data/service-pages.ts
 */
export default function ServicePage({ service }: { service: ServicePageData }) {
  const offer = service.offer;
  const cards = offer ? offerCards(service, offer) : serviceCards(service);
  const solutions: Solution[] = cards.map((c, i) => ({ ...c, hideLabel: true, tint: TINT_ORDER[i % TINT_ORDER.length] }));
  const booking = primaryTarget();
  return (
    <>
      {offer ? (
        <InnerHero
          title={service.card.headline}
          bot={service.slug}
          text={offer.heroText}
          primaryLabel={PRIMARY_CTA.label}
          primaryHref={booking.growthCheck ? undefined : booking.href}
          ctaHref={offer.secondaryCta.href ?? "#offer-cards"}
          ctaLabel={offer.secondaryCta.label}
        />
      ) : (
        <InnerHero
          title={service.card.headline}
          bot={service.slug}
          text={`${withStop(service.card.subline)} ${service.card.smallLine}`}
          ctaHref="#solutions"
          ctaLabel="Explore Solutions"
        />
      )}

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
            {/* On the offer page this is the problem: the gap between where they are and where they want to be */}
            <h2 data-reveal data-reveal-delay="100" className="font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] lg:text-[55.68px]">
              {offer ? offer.problemTitle : service.card.subline}
            </h2>
            <p data-reveal data-reveal-delay="200" className="mt-4 text-[18px] leading-[28px] md:text-[20px] md:leading-[30px] lg:text-[24px] lg:leading-[34px]">
              {offer ? offer.problemText : `Open a card to see the details. ${TRUST_LINE}`}
            </p>
          </div>
        </div>

        <div id="offer-cards" className="mt-12 scroll-mt-[120px] lg:mt-[100px]">
          <OfferSolutions solutions={solutions} />
        </div>

        {offer && (
          <>
            {/* Closing band: the same soft card surface as the solution cards */}
            <div data-reveal className={`mt-16 rounded-[24px] bg-gradient-to-br px-6 py-12 md:px-10 lg:mt-[100px] lg:rounded-[32px] lg:px-[60px] lg:py-[72px] ${TINT_ORDER[0]}`}>
              <h2 className="max-w-[900px] font-display text-[clamp(34px,2.9vw,56px)] leading-[1.107] tracking-[-0.036em] text-black lg:text-[55.68px]">{offer.band.title}</h2>
              <p className="mt-4 max-w-[760px] text-[18px] leading-[28px] text-[#4b4f4a] md:text-[20px] md:leading-[30px] lg:text-[24px] lg:leading-[34px]">{offer.band.text}</p>
              <ServiceCtaButton cta={PRIMARY_CTA} className="mt-8 lg:mt-10" />
              <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-6">
                {offer.band.reassurance.map((line) => (
                  <li key={line} className={`${TILE} ${TEXT} !text-black`}>
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-16 lg:mt-[100px] lg:flex lg:items-start lg:justify-between">
              <h2 data-reveal className="font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] lg:w-[420px] lg:text-[55.68px]">
                Questions
              </h2>
              <div className="mt-8 lg:mt-0 lg:w-[780px]">
                <PageFaq items={offer.faq} idPrefix={`${service.slug}-faq`} />
              </div>
            </div>
          </>
        )}
      </section>
    </>
  );
}
