/** Case study pages, in the order used by the previous / next links. */
export type CaseStudyMeta = {
  slug: string;
  name: string;
  hero: { title: string; text: string };
};

export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    slug: "stallyckan",
    name: "Stallyckan i Mark",
    hero: {
      title: "Stallyckan i Mark: A Founding Partnership.",
      text: "How one sentence from a therapeutic farm in Sweden changed the direction of Team Webixus.",
    },
  },
  {
    slug: "rachel-edionwele",
    name: "Rachel Edionwele",
    hero: {
      title: "From Invisible to Found Online.",
      text: "How a bakery founder in Ghana turned real talent into a business people can find, trust and order from.",
    },
  },
  {
    slug: "tabiri-augustus",
    name: "Tabiri Augustus",
    hero: {
      title: "Tabiri Augustus: A Personal Brand for an AI Educator.",
      text: "A portfolio website that turns Tabiri's mission and method into a clear path to a free session.",
    },
  },
  {
    slug: "nneka-akwitti",
    name: "Nneka Akwitti",
    hero: {
      title: "Nneka Akwitti: Beth Consulting.",
      text: "A brand website that presents operational expertise with calm clarity and a clear path to a consultation.",
    },
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
