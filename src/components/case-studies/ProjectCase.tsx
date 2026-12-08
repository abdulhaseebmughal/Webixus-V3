import { CaseNav } from "@/components/case-studies/CaseParts";
import { CaseStudyCTA, CaseStudyHero, ClientExperience, FeatureGrid, ProjectSnapshot } from "@/components/case-studies/CaseSections";
import CaseStory from "@/components/case-studies/CaseStory";
import { CASE_STORIES, PROJECT_CASES, type ProjectCaseData } from "@/data/project-cases";

export { PROJECT_CASES };
export type { ProjectCaseData };

export default function ProjectCase({ data }: { data: ProjectCaseData }) {
  const story = CASE_STORIES[data.slug];
  const seed = Object.keys(CASE_STORIES).indexOf(data.slug) * 7 + 3;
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
      <CaseStory
        slug={data.slug}
        name={data.client.name}
        role={data.feedback?.role ?? data.client.role}
        short={data.client.name.split(" ")[0]}
        tag={data.tag}
        title={story.title}
        sub={story.sub}
        need={story.need}
        challenge={data.challenge}
        approach={data.approach}
        site={data.site}
        look={story.look}
        seed={seed}
        more={data.video?.src ? { href: "#experience", label: `Hear it from ${data.client.name.split(" ")[0]}` } : { href: "#built", label: "See what we delivered" }}
      />
      <FeatureGrid id="built" label="What we delivered" title="What is on the website." items={data.delivered} columns={2} />
      {data.video?.src && (
        <ClientExperience
          id="experience"
          title={`Do not just take our word for it. Hear it from ${data.client.name.split(" ")[0]}.`}
          quote={data.feedback?.quote}
          note={data.video.note}
          name={data.client.name}
          role={data.feedback?.role ?? data.client.role}
          photo={data.client.photo}
          poster={data.cover.src}
          video={{ kind: "file", src: data.video.src }}
          original={data.client.profile ? { href: data.client.profile, label: "View on LinkedIn" } : undefined}
        />
      )}
      <CaseStudyCTA headline="Want a website like this?" text="Let us build a digital presence that reflects what your business stands for." />
      <CaseNav slug={data.slug} related={[data.service ?? { label: "Web Solutions", href: "/services/web-solutions" }, ...(data.video?.src ? [{ label: "Client Voices", href: "/client-voices" }] : [])]} />
    </>
  );
}
