import ClientBot from "@/components/case-studies/ClientBot";
import { PAD } from "@/components/case-studies/CaseParts";
import { BODY, CATEGORY, HEAD, More, NAME } from "@/components/case-studies/StoryGrid";
import type { CritterLook } from "@/data/project-cases";

export type CaseStoryProps = {
  slug: string;
  name: string;
  role: string;
  /** Short name the guide uses, such as the first name */
  short: string;
  tag: string;
  title: string;
  sub: string;
  challenge: string[];
  approach: string[];
  site: string;
  look: CritterLook;
  /** Heading of the challenge column (the website by default) */
  need?: string;
  /** Where the link under the beginning goes: the client video when there is one, otherwise what we delivered */
  more: { href: string; label: string };
  builtHref?: string;
  seed?: number;
};

/**
 * The story of one client in a single light card, as on the Stallyckan page: the beginning on top with the client's own
 * fluffy guide beside it (a shape and colour of its own, and it only talks about this client), and the challenge and our
 * approach side by side below. No lines, no icons, no frames.
 */
export default function CaseStory({ slug, name, role, short, tag, title, sub, challenge, approach, site, look, need, more, builtHref = "#built", seed }: CaseStoryProps) {
  const [intro, ...rest] = challenge;
  const product = slug === "team-webixus-ems";
  return (
    <section id="story" data-tour="story" className={`scroll-mt-[90px] py-12 lg:py-[80px] ${PAD}`}>
      <div data-reveal className="rounded-[28px] bg-white/45 p-6 md:p-10 lg:p-[72px]">
        {/* The beginning */}
        <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-[70px]">
          <div>
            <p className={NAME}>The beginning</p>
            <div className="mt-8 lg:mt-12">
              <p className={CATEGORY}>
                <span>{name}</span> / <span>{role}</span>
              </p>
              <h2 className={HEAD}>
                {title} <span className="text-[#8a8e88]">{sub}</span>
              </h2>
              <p className={`mt-5 ${BODY}`}>{intro}</p>
              <More href={more.href}>{more.label}</More>
            </div>
          </div>
          <ClientBot
            scope={`case:${slug}`}
            title={name}
            label={tag}
            look={look}
            seed={seed}
            bubble={[product ? "Curious about EMS?" : `Want to know ${short}?`, "Tap me and ask"]}
            ariaLabel={`Ask the guide about ${product ? "EMS" : short}`}
            greeting={
              product
                ? "Hi I am the EMS guide. I can show you what EMS does and how it helps a team run its work. Do you manage a team today?"
                : `Hi I am the guide to the story of ${short}. I can tell you what we built and how it could work for you. Are you curious about ${short} or thinking of something similar?`
            }
            suggestions={
              product
                ? ["Yes a small team", "Yes a bigger team", "Just curious", "What is EMS?"]
                : [`Who is ${short}?`, "What did Webixus build?", "Something similar for me", "How did the project go?"]
            }
          />
        </article>

        {/* The challenge and our approach */}
        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:mt-[90px] lg:gap-[70px]">
          <article>
            <p className={NAME}>The challenge</p>
            <div className="mt-8 lg:mt-10">
              <p className={CATEGORY}>{tag}</p>
              <h2 className={HEAD}>{need ?? "What the website had to do."}</h2>
              {(rest.length ? rest : [intro]).map((t) => (
                <p key={t} className={`mt-4 ${BODY}`}>{t}</p>
              ))}
              <More href={site} external>
                {product ? "Open the live demo" : "Visit the website"}
              </More>
            </div>
          </article>
          <article>
            <p className={NAME}>Our approach</p>
            <div className="mt-8 lg:mt-10">
              <p className={CATEGORY}>Strategy / Design / Build</p>
              <h2 className={HEAD}>How we built it.</h2>
              {approach.map((t) => (
                <p key={t} className={`mt-4 ${BODY}`}>{t}</p>
              ))}
              <More href={builtHref}>See what we delivered</More>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
