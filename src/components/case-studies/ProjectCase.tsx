import Image from "next/image";
import Link from "next/link";
import { CaseNav, ExternalButton, LABEL, LinkedInMark, PAD, ScrollText } from "@/components/case-studies/CaseParts";

export type ProjectCaseData = {
  slug: string;
  title: string;
  tags: string[];
  site: string;
  cover: { src: string; alt: string };
  about: string[];
  meta: [string, string][];
  client: { name: string; role: string; photo: string; profile: string };
};

const IMG = "/Offers%20images/web%20solution";

export const PROJECT_CASES: Record<string, ProjectCaseData> = {
  "tabiri-augustus": {
    slug: "tabiri-augustus",
    title: "Tabiri Augustus",
    tags: ["Brand Portfolio", "Website Development", "UI/UX Design"],
    site: "https://tabiri-augustus.vercel.app/",
    cover: { src: `${IMG}/Web-development-tabiri-cover-img.jpeg`, alt: "Tabiri Augustus website shown on a laptop and screens" },
    about: [
      "Tabiri Augustus is an AI learning strategist in Ghana who teaches African students to use AI as a thinking partner, ethically, practically and powerfully.",
      "We built a personal brand website that turns his mission into a clear journey: his three-phase system, the AI tools he teaches, the impact of his growing community, and a simple path to book a free session.",
    ],
    meta: [
      ["Client", "Tabiri Augustus"],
      ["Location", "Ghana"],
      ["Category", "Brand Portfolio"],
      ["Services", "Website Development · UI/UX Design"],
    ],
    client: {
      name: "Tabiri Augustus",
      role: "AI Learning Strategist",
      photo: `${IMG}/tabiri.jpg`,
      profile: "https://www.linkedin.com/in/tabiri-augustus-064445285/",
    },
  },
  "nneka-akwitti": {
    slug: "nneka-akwitti",
    title: "Nneka Akwitti: Beth Consulting",
    tags: ["Brand Portfolio", "Website Development", "Business Consulting"],
    site: "https://nneka.vercel.app/",
    cover: { src: `${IMG}/nneka-cover-img.png`, alt: "Beth Consulting Limited website shown on a laptop" },
    about: [
      "Beth Consulting Limited helps organisations build clear operational systems that support coordination, decision making and sustainable team performance.",
      "We built a calm, confident brand website that presents the framework, services and core values, and moves visitors from informal curiosity to a booked consultation.",
    ],
    meta: [
      ["Client", "Nneka Akwitti"],
      ["Company", "Beth Consulting Limited"],
      ["Category", "Brand Portfolio"],
      ["Services", "Website Development · UI/UX Design"],
    ],
    client: {
      name: "Nneka Akwitti",
      role: "Beth Consulting Limited",
      photo: `${IMG}/neka.jpg`,
      profile: "https://www.linkedin.com/in/nneka-akwitti/",
    },
  },
};

export default function ProjectCase({ data }: { data: ProjectCaseData }) {
  const first = data.client.name.split(" ")[0];
  return (
    <>
      <section id="case" className={`relative z-10 -mt-[50px] scroll-mt-[90px] rounded-t-[50px] bg-cream pb-16 pt-16 lg:pb-[120px] lg:pt-[150px] ${PAD}`}>
        {/* Breadcrumb */}
        <nav data-reveal aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[14px] text-[#5f645e] lg:text-[16px]">
          <Link href="/offers/web-solutions" className="underline-offset-4 hover:underline">
            Web Solutions
          </Link>
          <span aria-hidden>/</span>
          <span>Brand Portfolio</span>
          <span aria-hidden>/</span>
          <span className="text-black">{data.client.name}</span>
        </nav>

        {/* Title, tags and live link */}
        <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 data-reveal data-reveal-delay="100" className="font-display text-[42px] leading-[1.05] tracking-[-0.02em] text-black md:text-[56px] lg:text-[80px]">
              {data.title}
            </h2>
            <ul data-reveal data-reveal-delay="150" className="mt-5 flex flex-wrap gap-2">
              {data.tags.map((t) => (
                <li key={t} className="rounded-[40px] bg-white/70 px-4 py-[7px] text-[13px] text-black ring-1 ring-black/5 lg:text-[15px]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal data-reveal-delay="200">
            <ExternalButton href={data.site} dark>
              Visit Website
            </ExternalButton>
          </div>
        </div>

        {/* Cover */}
        <div data-reveal className="mt-10 rounded-[28px] bg-white p-2 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.35)] lg:mt-16 lg:p-3">
          <a href={data.site} target="_blank" rel="noopener noreferrer" className="group/shot relative block aspect-[4/3] overflow-hidden rounded-[20px] lg:rounded-[24px]">
            <Image
              src={data.cover.src}
              alt={data.cover.alt}
              fill
              sizes="(min-width: 1280px) 1500px, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover/shot:scale-[1.02]"
            />
          </a>
        </div>
      </section>

      {/* About this project + client card */}
      <section className={`pb-8 lg:pb-[40px] ${PAD}`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-[100px]">
          <div>
            <p data-reveal className={LABEL}>
              About this project
            </p>
            <div className="mt-6 flex flex-col gap-6 lg:mt-8">
              {data.about.map((t) => (
                <ScrollText key={t} text={t} className="text-[18px] leading-[30px] lg:text-[24px] lg:leading-[40px]" />
              ))}
            </div>
            <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14">
              {data.meta.map(([k, v], i) => (
                <div key={k} data-reveal data-reveal-delay={i * 80}>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5f645e] lg:text-[13px]">{k}</dt>
                  <dd className="mt-1 text-[16px] text-black lg:text-[19px]">{v}</dd>
                </div>
              ))}
            </dl>
            <div data-reveal className="mt-10 lg:mt-14">
              <ExternalButton href={data.site}>Visit Live Website</ExternalButton>
            </div>
          </div>

          <a
            href={data.client.profile}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            data-reveal-delay="120"
            className="case-card block self-start rounded-[28px] border border-border bg-white p-7 lg:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <Image src={data.client.photo} alt={data.client.name} width={72} height={72} className="size-16 rounded-full object-cover lg:size-[72px]" />
                <div>
                  <p className="text-[18px] font-semibold text-black lg:text-[20px]">{data.client.name}</p>
                  <p className="text-[14px] text-[#5f645e] lg:text-[15px]">{data.client.role}</p>
                </div>
              </div>
              <LinkedInMark className="size-6 shrink-0" />
            </div>
            <p className="mt-6 text-[16px] leading-[26px] text-[#2b2e2a] lg:text-[18px] lg:leading-[29px]">
              See {first}&apos;s profile, work and recommendations on LinkedIn.
            </p>
            <p className="mt-6 flex items-center gap-2 text-[15px] font-semibold text-black underline underline-offset-4">
              <LinkedInMark className="size-4" />
              View on LinkedIn
            </p>
          </a>
        </div>
      </section>

      <CaseNav slug={data.slug} />
    </>
  );
}
