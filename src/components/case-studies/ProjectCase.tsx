import { CaseNav } from "@/components/case-studies/CaseParts";
import { CaseStudyCTA, CaseStudyHero, ClientQuote, FeatureGrid, Narrative, ProjectShowcase, ProjectSnapshot } from "@/components/case-studies/CaseSections";

/**
 * Compact Project Showcase: the template for a project that is shown for what it is. Everything on the page comes
 * from the data below, written from the project's own description; a section with no data (feedback, for one) is left out.
 */
export type ProjectCaseData = {
  slug: string;
  /** Short name for the breadcrumb */
  name: string;
  tag: string;
  title: string;
  heroText: string;
  site: string;
  cover: { src: string; alt: string };
  snapshot: [string, string][];
  challenge: string[];
  approach: string[];
  delivered: { title: string; text: string }[];
  finalCaption: string;
  /** Only when the client has actually said something we can quote */
  feedback?: { quote: string; name: string; role: string; photo: string; sourceHref?: string };
  client: { name: string; role: string; photo: string; profile: string };
};

const IMG = "/Offers%20images/web%20solution";

export const PROJECT_CASES: Record<string, ProjectCaseData> = {
  "tabiri-augustus": {
    slug: "tabiri-augustus",
    name: "Tabiri Augustus",
    tag: "Brand Portfolio · Ghana",
    title: "Tabiri Augustus: A Personal Brand for an AI Educator.",
    heroText: "A portfolio website that turns Tabiri's mission and method into a clear path to a free session.",
    site: "https://tabiri-augustus.vercel.app/",
    cover: { src: `${IMG}/Web-development-tabiri-cover-img.jpeg`, alt: "Tabiri Augustus website shown on a laptop and screens" },
    snapshot: [
      ["Client", "Tabiri Augustus, AI Learning Strategist"],
      ["Location", "Ghana"],
      ["Category", "Brand Portfolio"],
      ["Services", "Website Development, UI/UX Design"],
    ],
    challenge: [
      "Tabiri Augustus is an AI learning strategist in Ghana who teaches African students to use AI as a thinking partner, ethically, practically and powerfully.",
      "His website had to turn that mission into a clear journey for a visitor, and end in a simple way to book a free session.",
    ],
    approach: [
      "We built a personal brand website around his work: how his method runs, which AI tools he teaches, and what his growing community has achieved.",
      "Each part leads to the next, and the last step is the one that matters: booking a free session.",
    ],
    delivered: [
      { title: "His three-phase system", text: "His method, presented as a clear journey a visitor can follow." },
      { title: "The AI tools he teaches", text: "The tools he shows students how to use as a thinking partner." },
      { title: "Community impact", text: "The impact of his growing community, shown as part of the story." },
      { title: "A path to book", text: "A simple path to book a free session." },
    ],
    finalCaption: "The finished website, as delivered.",
    feedback: {
      quote:
        "When Abdul offered to build my portfolio, my first instinct was caution. I think before I click. But he answered every question directly and delivered with integrity from start to finish. Full project documentation before a single line of code. Communication was clear at every stage. On time. No shortcuts. The final site captures exactly who I am and what I do. If you need someone who builds with intention, Abdul is your person.",
      name: "Tabiri Augustus",
      role: "AI Learning Strategist, UENR Ghana",
      photo: `${IMG}/tabiri.jpg`,
    },
    client: {
      name: "Tabiri Augustus",
      role: "AI Learning Strategist",
      photo: `${IMG}/tabiri.jpg`,
      profile: "https://www.linkedin.com/in/tabiri-augustus-064445285/",
    },
  },
  "nneka-akwitti": {
    slug: "nneka-akwitti",
    name: "Nneka Akwitti",
    tag: "Brand Portfolio · Beth Consulting",
    title: "Nneka Akwitti: Beth Consulting.",
    heroText: "A brand website that presents operational expertise with calm clarity and a clear path to a consultation.",
    site: "https://nneka.vercel.app/",
    cover: { src: `${IMG}/nneka-cover-img.png`, alt: "Beth Consulting Limited website shown on a laptop" },
    snapshot: [
      ["Client", "Nneka Akwitti"],
      ["Company", "Beth Consulting Limited"],
      ["Category", "Brand Portfolio"],
      ["Services", "Website Development, UI/UX Design"],
    ],
    challenge: [
      "Beth Consulting Limited helps organisations build clear operational systems that support coordination, decision making and sustainable team performance.",
      "Its website had to present that expertise clearly, and move visitors from informal curiosity to a booked consultation.",
    ],
    approach: [
      "We built a calm, confident brand website around what the company stands on: its framework, its services and its core values.",
      "The page order follows a visitor's own questions, from what the company does to how to book a consultation.",
    ],
    delivered: [
      { title: "The framework", text: "The company's operational framework, laid out clearly." },
      { title: "The services", text: "What Beth Consulting offers, and who it is for." },
      { title: "The core values", text: "The principles the work is built on." },
      { title: "A path to a consultation", text: "A clear way from first interest to a booked consultation." },
    ],
    finalCaption: "The finished website, as delivered.",
    client: {
      name: "Nneka Akwitti",
      role: "Beth Consulting Limited",
      photo: `${IMG}/neka.jpg`,
      profile: "https://www.linkedin.com/in/nneka-akwitti/",
    },
  },
};

export default function ProjectCase({ data }: { data: ProjectCaseData }) {
  return (
    <>
      <CaseStudyHero
        crumb={data.name}
        tag={data.tag}
        title={data.title}
        text={data.heroText}
        primary={{ label: "Visit the website", href: data.site, external: true }}
        secondary={{ label: "Discuss a similar project", href: "/contact" }}
        image={data.cover.src}
        imageAlt={data.cover.alt}
      />
      <ProjectSnapshot rows={data.snapshot} />
      <Narrative label="The challenge" title="What the website had to do." paragraphs={data.challenge} />
      <Narrative label="Our approach" title="How we built it." paragraphs={data.approach} />
      <FeatureGrid label="What we delivered" title="What is on the website." items={data.delivered} columns={2} />
      <ProjectShowcase label="The final experience" title="The website as it is today." src={data.cover.src} alt={data.cover.alt} caption={data.finalCaption} href={data.site} />
      {data.feedback && (
        <ClientQuote label="Client feedback" title={`In ${data.feedback.name.split(" ")[0]}'s words.`} quote={data.feedback.quote} name={data.feedback.name} role={data.feedback.role} photo={data.feedback.photo} />
      )}
      <CaseStudyCTA headline="Want a website like this?" text="Let's build a digital presence that reflects what your business stands for." />
      <CaseNav slug={data.slug} related={[{ label: "Web Solutions", href: "/services/web-solutions" }, ...(data.feedback ? [{ label: "Client Voices", href: "/client-voices" }] : [])]} />
    </>
  );
}
