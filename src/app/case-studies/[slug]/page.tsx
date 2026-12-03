import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StallyckanCase from "@/components/case-studies/StallyckanCase";
import RachelCase from "@/components/case-studies/RachelCase";
import ProjectCase, { PROJECT_CASES } from "@/components/case-studies/ProjectCase";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  return { title: `${cs.name} Case Study | Webixus`, description: cs.hero.text };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Portfolio" />
      {slug === "stallyckan" ? (
        <StallyckanCase />
      ) : slug === "rachel-edionwele" ? (
        <RachelCase />
      ) : (
        <ProjectCase data={PROJECT_CASES[slug]} />
      )}
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
