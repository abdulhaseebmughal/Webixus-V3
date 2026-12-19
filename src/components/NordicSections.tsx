import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Phone, ScanSearch, Sparkles, type IconType } from "@/components/icons";
import ServiceCtaButton from "@/components/ServiceCtaButton";
import { AskToyButton } from "@/components/ServiceToy";
import { PRIMARY_CTA, TRUST_LINE, type OfferPage } from "@/data/service-pages";
import { DEFAULT_ACCENT, type Accent } from "@/data/service-toys";
import ProofCards, { type ProofItem } from "@/components/ProofCards";

/**
 * The lower sections of a service page in the light Scandinavian look (src/components/ServicePage.tsx uses them when
 * the service has look: "nordic"). How It Works sits on the dark green of the site, so the page has one calm dark
 * moment between the light ones. Proof is a statement, a person and a small picture of the answer. The band is a
 * light close with two next steps. All words come from src/data/service-pages.ts. The light tint of each page comes
 * from its toy (accent in src/data/service-toys.ts), so the page and its AI feel like one.
 */

const PASTELS = ["#dfe8f2", "#f3dfe4", "#dde8d2", "#ece8e1"];
const FLOW_ICONS: IconType[] = [Sparkles, Phone, ScanSearch, CalendarCheck];
const GRAPH = {
  backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
};

/** How It Works: the path in order, joined by a dashed line with a small dot that travels along it */
export function NordicFlow({ flow, className = "" }: { flow: { title: string; text: string }[]; className?: string }) {
  return (
    <div id="how-it-works" data-tour="how" data-reveal="fade" className={`${className} rounded-[28px] bg-[#13201a] px-7 py-12 text-white sm:px-10 lg:rounded-[32px] lg:px-[64px] lg:py-[76px]`}>
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-20">
        <h2 className="font-display text-[34px] leading-[1.1] tracking-[-0.02em] lg:text-[48px]">How It Works</h2>
        <p className="mt-4 text-[18px] leading-[28px] text-white/65 lg:mt-0 lg:max-w-[520px] lg:text-[20px] lg:leading-[31px]">
          {TRUST_LINE} You talk to the founder from the very first call.
        </p>
      </div>
      <ol className="relative mt-12 grid gap-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-10">
        <span aria-hidden className="nordic-flow-line absolute left-[28px] right-[28px] top-[27px] hidden h-px lg:block" />
        {flow.map((f, i) => {
          const Icon = FLOW_ICONS[i % FLOW_ICONS.length];
          return (
            <li key={f.title} className="relative">
              <span className="relative z-10 flex size-14 items-center justify-center rounded-full text-[#1f2328]" style={{ background: PASTELS[i % PASTELS.length] }}>
                <Icon className="size-[22px]" strokeWidth={1.6} aria-hidden />
              </span>
              <p className="mt-6 text-[20px] font-medium leading-[28px] lg:text-[22px] lg:leading-[30px]">{f.title}</p>
              <p className="mt-2 text-[16px] leading-[26px] text-white/60 lg:text-[17px] lg:leading-[27px]">{f.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

type Person = { name: string; role: string; image?: string };
type Story = { href: string; name: string; cta: string };

/**
 * Proof: the confirmed line as a statement, the person behind it and the links on the left. On the right the proof
 * cards (results, case studies and client voices), or without them a small picture of the answer the line describes.
 */
export function NordicProof({
  offer,
  story,
  person,
  voices,
  accent = DEFAULT_ACCENT,
  items = [],
  className = "",
}: {
  offer: OfferPage;
  story?: Story;
  person?: Person;
  voices: boolean;
  accent?: Accent;
  items?: ProofItem[];
  className?: string;
}) {
  return (
    <div id="proof" data-tour="proof" data-reveal="fade" className={`${className} lg:grid lg:grid-cols-2 lg:items-center lg:gap-[80px]`}>
      <div>
        <h2 className="font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-[#1f2328] lg:text-[48px]">Proof</h2>
        <p className="mt-5 font-display text-[28px] leading-[1.2] tracking-[-0.01em] text-[#1f2328] lg:mt-7 lg:text-[40px]">
          {offer.proofLine ?? "Real clients and real projects you can read in full."}
        </p>
        {person && (
          <div className="mt-8 flex items-center gap-4 lg:mt-10">
            {person.image && (
              <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
                <Image src={person.image} alt="" fill sizes="56px" className="object-cover" />
              </span>
            )}
            <span>
              <span className="block text-[17px] font-semibold text-[#1f2328]">{person.name}</span>
              <span className="block text-[15px] text-[#5b5f63]">{person.role}</span>
            </span>
          </div>
        )}
        <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
          {story && (
            <Link href={story.href} className="btn-hover inline-flex h-[52px] items-center gap-3 rounded-[80px] bg-black pl-6 pr-2 text-[15px] font-semibold text-white lg:text-[16px]">
              {story.cta}
              <span className="flex size-[38px] items-center justify-center rounded-full bg-lime text-black">
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </Link>
          )}
          {voices && (
            <Link href="/client-voices" className="btn-hover inline-flex h-[52px] items-center rounded-[80px] bg-white px-6 text-[15px] font-semibold text-black lg:text-[16px]">
              Client voices
            </Link>
          )}
        </div>
      </div>

      {/* The proof cards: results and the stories behind them */}
      {items.length > 0 && (
        <div className="mt-10 lg:mt-0">
          <ProofCards items={items} />
        </div>
      )}

      {/* Without cards: a small picture of the answer, the client's name on top. Decoration that shows the proof line */}
      {items.length === 0 && story && (
        <div aria-hidden className="relative mt-10 flex aspect-[572/454] items-center justify-center overflow-hidden rounded-[20px] lg:mt-0" style={{ backgroundColor: accent.soft, ...GRAPH }}>
          <div className="w-[80%] rounded-[16px] bg-white p-5 shadow-[0_1px_2px_rgba(31,35,40,0.05),0_18px_40px_-22px_rgba(31,35,40,0.3)] lg:p-7">
            <div className="flex gap-2">
              {["ChatGPT", "Google AI"].map((t) => (
                <span key={t} className="inline-flex h-[26px] items-center rounded-full px-3 text-[12px] font-medium lg:text-[13px]" style={{ background: accent.wash, color: accent.deep }}>
                  {t}
                </span>
              ))}
            </div>
            <span className="mt-5 block h-[7px] w-[62%] rounded-full bg-[#eceae6]" />
            <ul className="mt-5 flex flex-col gap-2.5">
              <li className="flex h-[52px] items-center gap-3 rounded-[12px] px-4" style={{ background: accent.soft }}>
                <span className="size-2 rounded-full" style={{ background: accent.deep }} />
                <span className="text-[15px] font-semibold text-[#1f2328] lg:text-[17px]">{story.name}</span>
              </li>
              {["58%", "46%"].map((w) => (
                <li key={w} className="flex h-[52px] items-center gap-3 rounded-[12px] bg-[#f6f4f0] px-4">
                  <span className="size-2 rounded-full bg-[#d6d2cb]" />
                  <span className="h-[7px] rounded-full bg-[#e6e3de]" style={{ width: w }} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * The close: the band line, one line of what they get, and two next steps that each give something right away.
 * The Free Growth Check (a personal growth plan) and this page's AI (answers about the service now). No list of checks:
 * the calm comes from the space. On the page's own light tint.
 */
export function NordicBand({
  offer,
  facts = [],
  toy,
  accent = DEFAULT_ACCENT,
  className = "",
}: {
  offer: OfferPage;
  facts?: [string, string][];
  /** The service slug: the second button opens its toy's chat */
  toy?: string;
  accent?: Accent;
  className?: string;
}) {
  return (
    <div id="start" data-tour="start" data-reveal="fade" className={`${className} rounded-[28px] px-7 py-14 text-center sm:px-10 lg:rounded-[32px] lg:py-[88px]`} style={{ backgroundColor: accent.wash, ...GRAPH }}>
      <h2 className="mx-auto max-w-[900px] font-display text-[clamp(34px,3.2vw,60px)] leading-[1.08] tracking-[-0.03em] text-[#1f2328] lg:text-[60px]">{offer.band.title}</h2>
      <p className="mx-auto mt-4 max-w-[640px] text-[18px] leading-[28px] text-[#4b5056] lg:mt-5 lg:text-[21px] lg:leading-[32px]">{offer.band.text}</p>
      {facts.length > 0 && (
        <ul className="mx-auto mt-8 flex max-w-[760px] flex-col gap-2">
          {facts.map(([k, v]) => (
            <li key={k} className="text-[16px] text-[#3f4a55]">
              <span className="font-semibold">{k}. </span>
              {v}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:mt-10">
        <ServiceCtaButton cta={PRIMARY_CTA} />
        {toy && <AskToyButton slug={toy} />}
      </div>
    </div>
  );
}
