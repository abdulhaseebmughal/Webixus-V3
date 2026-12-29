import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/InnerHero";
import OfferSolutions from "@/components/OfferSolutions";
import ServiceCtaButton from "@/components/ServiceCtaButton";
import { TINT_ORDER, type Solution } from "@/lib/offers";
import { CASE_STUDIES } from "@/lib/case-studies";
import { primaryTarget } from "@/data/booking";
import { publishedVoices } from "@/data/client-voices";
import ServiceVenn from "@/components/ServiceVenn";
import ServiceEngine from "@/components/ServiceEngine";
import NordicHero from "@/components/NordicHero";
import { NordicBand, NordicFlow, NordicProof } from "@/components/NordicSections";
import { botLook } from "@/data/page-bots";
import { serviceAccent } from "@/data/service-toys";
import { PRIMARY_CTA, TRUST_LINE, type OfferPage, type ServicePageData } from "@/data/service-pages";
import type { ProofItem } from "@/components/ProofCards";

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
        greeting: `Hi I can show you what you would get from ${s.name} in your own case. What kind of work do you do?`,
        suggestions: ["I am a consultant", "I am a coach", "I run a small business", "Just show me the list"],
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
        greeting: `Hi I can walk you through how ${s.name} works and what it asks of you. Do you want the big picture first or the steps one by one?`,
        suggestions: ["The big picture", "Step by step", "What do I need to do", "How long does it take"],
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
        greeting: `Hi I can tell you honestly what proof there is for ${s.name} and which story is closest to you. What kind of work do you do?`,
        suggestions: ["I am a consultant", "I am a coach", "I run a small business", "Show me the proof"],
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
        greeting: `Hi I can help you take the first step with ${s.name}. Are you ready to start or still checking if it fits?`,
        suggestions: ["Ready to start", "Still checking", "How much does it cost", "What happens first"],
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

/** Section title */
const TITLE = "font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-black lg:text-[48px]";
/** The line under a section title */
const LEAD = "mt-4 text-[18px] leading-[28px] text-[#4b4f4a] lg:mt-5 lg:text-[22px] lg:leading-[33px]";
/** The heading on the left and the content on the right, on desktop */
const SPLIT = "lg:grid lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-[80px]";
/** Space between the sections */
const GAP = "mt-20 scroll-mt-[120px] lg:mt-[140px]";
const PILL_LINK = "btn-hover inline-flex h-[50px] items-center rounded-[80px] bg-white px-7 text-[16px] font-semibold text-black lg:h-[56px]";

/**
 * An offer page (a service with an offer block): the sections one after another, nothing to open. First the circle
 * diagram, then What You Get, How It Works and Proof, then the Free Growth Check band and the FAQ. Only confirmed facts:
 * every decision still empty in offer.decisions is left out. The one AI of the service is its fuzzy toy in the hero (src/components/HeroToy.tsx).
 */
function OfferSections({ s, offer }: { s: ServicePageData; offer: OfferPage }) {
  const d = offer.decisions;
  const effort = d.effort.filter((e) => e.trim());
  const bonuses = d.bonuses.filter((b) => b.trim());
  const filled = (
    [
      ["Price", d.price],
      ["Payment", d.payment],
      ["Guarantee", d.guarantee],
      ["Clients per month", d.capacity],
    ] as [string, string][]
  ).filter(([, v]) => v.trim());
  // Past work only: website and brand projects. Nothing labelled AI
  const proof = CASE_STUDIES.filter((c) => !/\bAI\b/i.test(c.kind)).slice(0, 4);
  const voices = publishedVoices().length > 0;
  // The light Scandinavian look (tried on one page first)
  const nordic = s.look === "nordic";
  // Its light tint comes from its toy, so the page and its AI feel like one (src/data/service-toys.ts)
  const accent = serviceAccent(s.slug);
  // The story behind this service's proof, shown as one card: a case study or a client voice
  const proofCase = offer.proofCase ? CASE_STUDIES.find((c) => c.slug === offer.proofCase) : undefined;
  const proofVoice = offer.proofVoice ? publishedVoices().find((v) => v.id === offer.proofVoice) : undefined;
  const story = proofCase
    ? { href: `/case-studies/${proofCase.slug}`, kind: "Case Study", name: proofCase.name, text: proofCase.hero.text, img: proofCase.cover, cta: "Read the case study" }
    : proofVoice
      ? {
          href: "/client-voices",
          kind: "Client Voice",
          name: proofVoice.clientName,
          text: proofVoice.description,
          img: proofVoice.posterImage ?? proofVoice.profileImage,
          cta: "Watch it on Client Voices",
        }
      : undefined;
  // The person behind the proof: the client voice that belongs to the case study, or the voice itself
  const personVoice = proofCase ? publishedVoices().find((v) => v.caseStudyUrl === `/case-studies/${proofCase.slug}`) : proofVoice;
  // The proof cards on the right: confirmed data only. A voice card shows only when its sentence is in the approved quote
  const proofItems: ProofItem[] = (offer.proofCards ?? []).flatMap((p): ProofItem[] => {
    if ("tour" in p) return [{ label: "Try it now", line: p.line, name: "The tour on this site", sub: "Tap to start it", tour: true }];
    if ("case" in p) {
      const c = CASE_STUDIES.find((x) => x.slug === p.case);
      return c ? [{ label: "Case study", line: p.line, name: c.name, sub: c.kind, image: c.cover, badge: p.badge, href: `/case-studies/${c.slug}` }] : [];
    }
    const v = publishedVoices().find((x) => x.id === p.voice);
    if (!v?.quote?.includes(p.line)) return [];
    return [
      {
        label: "Client voice",
        line: p.line,
        name: v.clientName,
        sub: [v.clientRole, v.businessName].filter(Boolean).join(" of "),
        image: v.profileImage,
        round: true,
        href: v.caseStudyUrl ?? "/client-voices",
      },
    ];
  });
  const person = personVoice
    ? { name: personVoice.clientName, role: [personVoice.clientRole, personVoice.businessName].filter(Boolean).join(" of "), image: personVoice.profileImage }
    : undefined;

  return (
    <>
      {/* The light look: what you get comes first, as the live card system */}
      {s.engine && (
        <div id="what-you-get" data-tour="get" className={GAP}>
          <ServiceEngine engine={s.engine} />
        </div>
      )}

      {/* How it fits together: the circles */}
      {s.venn && (
        <div id="offer-cards" data-tour="fit" data-reveal="fade" className={GAP}>
          <ServiceVenn venn={s.venn} palette={nordic ? "nordic" : "green"} tint={nordic ? accent.deep : undefined} />
        </div>
      )}

      {/* What you get: one white panel (pages without the card system) */}
      {!s.engine && (
      <div
        id="what-you-get"
        data-reveal="fade"
        className={`${GAP} rounded-[24px] bg-white p-7 sm:p-10 lg:rounded-[32px] lg:px-[64px] lg:py-[64px] ${SPLIT}`}
      >
        <div>
          <h2 className={TITLE}>What You Get</h2>
          <p className={LEAD}>{s.getIntro ?? withStop(s.card.subline)}</p>
          <p className={`mt-6 lg:mt-8 ${TEXT}`}>
            <span className="font-semibold text-black">Who it is for. </span>
            {s.whoFor}
          </p>
        </div>
        <div className="mt-10 lg:mt-0 lg:self-center">
          <ul className="flex flex-col gap-3">
            {s.get.map((item) => (
              <li key={item.text} className="flex items-start gap-4 rounded-[18px] bg-cream px-6 py-5 lg:px-7 lg:py-6">
                <span aria-hidden className="mt-[10px] size-2 shrink-0 rounded-full bg-[#8bc43d] lg:mt-[11px] lg:size-2.5" />
                <span className="text-[17px] leading-[27px] text-black lg:text-[20px] lg:leading-[31px]">{item.text}</span>
              </li>
            ))}
          </ul>
          {(d.price.trim() || d.payment.trim()) && (
            <p className={`mt-6 ${TEXT}`}>{[d.price, d.payment].filter((v) => v.trim()).join(" ")}</p>
          )}
        </div>
      </div>
      )}

      {/* How it works: in the light look the path on the dark green; otherwise on the cream, the facts as white tiles */}
      {nordic && s.flow ? (
        <NordicFlow flow={s.flow} className={GAP} />
      ) : (
      <div id="how-it-works" data-reveal="fade" className={`${GAP} ${SPLIT}`}>
        <div>
          <h2 className={TITLE}>How It Works</h2>
          <p className={LEAD}>{effort.length ? `Your part is small. ${TRUST_LINE}` : TRUST_LINE}</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-0 lg:gap-6">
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
      </div>
      )}

      {/* Proof: the confirmed proof line, or the honest note, and where to read more */}
      {nordic ? (
        <NordicProof
          offer={offer}
          story={story && proofCase ? { href: story.href, name: story.name, cta: story.cta } : undefined}
          person={person}
          voices={voices}
          accent={accent}
          items={proofItems}
          className={GAP}
        />
      ) : (
      <div id="proof" data-reveal="fade" className={`${GAP} ${SPLIT}`}>
        <div>
          <h2 className={TITLE}>Proof</h2>
          <p className={LEAD}>
            {offer.proofLine ?? "Real clients and real projects you can read in full. This is past website and brand work. Not AI results."}
          </p>
        </div>
        <div className="mt-8 lg:mt-0 lg:self-center">
          {story && (
            <Link href={story.href} className="group mb-6 flex flex-col overflow-hidden rounded-[24px] bg-white md:flex-row lg:mb-8">
              {story.img && (
                <span className="relative block aspect-[16/10] w-full shrink-0 md:aspect-auto md:w-[44%]">
                  <Image src={story.img} alt="" fill sizes="(min-width: 1280px) 420px, (min-width: 768px) 44vw, 100vw" className="object-cover" />
                </span>
              )}
              <span className="flex flex-1 flex-col gap-2 p-6 lg:p-8">
                <span className="font-display text-[28px] leading-tight text-black lg:text-[36px]">{story.name}</span>
                <span className={TEXT}>{story.text}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-4 text-[15px] font-semibold text-black transition-opacity duration-200 group-hover:opacity-60 lg:text-[16px]">
                  {story.cta} →
                </span>
              </span>
            </Link>
          )}
          {offer.proof !== "note" && (
            <ul className="mb-6 grid gap-4 md:grid-cols-2 lg:mb-8 lg:gap-6">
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
          )}
          <div className="flex flex-wrap gap-3">
            {!story && offer.proofHref && offer.proofHref !== "/case-studies" && offer.proofHref !== "/client-voices" && (
              <Link href={offer.proofHref} className={PILL_LINK}>
                Read the full story
              </Link>
            )}
            <Link href="/case-studies" className={PILL_LINK}>
              All case studies
            </Link>
            {voices && (
              <Link href="/client-voices" className={PILL_LINK}>
                Client voices
              </Link>
            )}
          </div>
        </div>
      </div>
      )}

      {/* Price and how to start: the closing band, with any confirmed terms */}
      {nordic ? (
        <NordicBand offer={offer} facts={filled} toy={s.slug} accent={accent} className={GAP} />
      ) : (
      <div
        id="start"
        data-reveal="fade"
        className={`${GAP} rounded-[24px] px-6 py-12 md:px-10 lg:rounded-[32px] lg:px-[60px] lg:py-[72px] ${nordic ? "bg-[#e6ecf3]" : `bg-gradient-to-br ${TINT_ORDER[0]}`}`}
      >
        <h2 className="max-w-[900px] font-display text-[clamp(34px,2.9vw,56px)] leading-[1.107] tracking-[-0.036em] text-black lg:text-[55.68px]">{offer.band.title}</h2>
        <p className="mt-4 max-w-[760px] text-[18px] leading-[28px] text-[#4b4f4a] md:text-[20px] md:leading-[30px] lg:text-[24px] lg:leading-[34px]">{offer.band.text}</p>
        {(filled.length > 0 || bonuses.length > 0) && (
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:gap-6">
            {filled.map(([k, v]) => (
              <li key={k} className={TILE}>
                <p className={LABEL}>{k}</p>
                <p className={`mt-1 ${TEXT}`}>{v}</p>
              </li>
            ))}
            {bonuses.length > 0 && (
              <li className={TILE}>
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
        <ServiceCtaButton cta={PRIMARY_CTA} className="mt-8 lg:mt-10" />
        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {offer.band.reassurance.map((line) => (
            <li key={line} className={`${TILE} ${TEXT} !text-black`}>
              {line}
            </li>
          ))}
        </ul>
      </div>
      )}

    </>
  );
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
 * A service detail page: the hero with the service's own AI at the top, the problem, then the sections one after
 * another (OfferSections). A service without an offer block keeps the older layout of cards that open.
 * All text comes from src/data/service-pages.ts
 */
export default function ServicePage({ service }: { service: ServicePageData }) {
  const offer = service.offer;
  const solutions: Solution[] = offer
    ? []
    : serviceCards(service).map((c, i) => ({ ...c, hideLabel: true, tint: TINT_ORDER[i % TINT_ORDER.length] }));
  const booking = primaryTarget();

  // The light Scandinavian look: its own hero with the ask box and the answer demo, then the sections on cloud
  if (offer && service.look === "nordic") {
    return (
      <>
        <NordicHero
          title={service.card.headline}
          text={offer.heroText}
          asks={service.asks ?? []}
          demo={service.demo}
          bot={botLook(service.slug)}
          accent={serviceAccent(service.slug)}
          cta={PRIMARY_CTA.label}
          href={booking.growthCheck ? undefined : booking.href}
        />
        {/* The tour stops on its parts (what you get and how it fits and how it works and proof and start) and not on this whole block */}
        <section id="solutions" className="relative bg-[#f3f1ed] px-6 pb-20 md:px-10 lg:px-[200px] lg:pb-[150px]">
          <OfferSections s={service} offer={offer} />
        </section>
        {/* No FAQ on the service pages (and so no logo circle): the page ends on the offer, then the footer */}
      </>
    );
  }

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
          light={service.look === "nordic"}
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
          <Link
            href="/services"
            data-reveal
            className={`flex h-16 min-w-[180px] items-center justify-center rounded-[40px] px-8 text-[20px] leading-5 text-[#0a0a0a] btn-hover ${service.look === "nordic" ? "bg-[#e4ecf4]" : "bg-lime"}`}
          >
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

        {offer ? (
          <OfferSections s={service} offer={offer} />
        ) : (
          <div id="offer-cards" className="mt-12 scroll-mt-[120px] lg:mt-[100px]">
            <OfferSolutions solutions={solutions} />
          </div>
        )}
      </section>
      {/* No FAQ on the service pages (and so no logo circle): the page ends on the offer, then the footer */}
    </>
  );
}
