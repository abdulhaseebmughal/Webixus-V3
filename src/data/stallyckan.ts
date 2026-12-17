/**
 * The Stallyckan i Mark story. The case study page and the Jeanette bot on it (src/app/api/critter/route.ts,
 * scope "jeanette") both read from here, so they never disagree.
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 */

/** Each fact with the fuller story behind it, taken from this case study only */
export const SNAPSHOT: [string, string, string][] = [
  ["Client", "Jeanette Kobilsek · Founder", "Jeanette founded Stallyckan i Mark. She wants everyone to be able to be near animals and enjoy nature regardless of their abilities or disabilities."],
  ["Industry", "Therapeutic farm and riding school", "A place where horses and humans heal together and people of all abilities find a home. The farm welcomes LSS visitors and riders."],
  ["Country", "Västra Götaland · Sweden", "The farm lives in the nature of Västra Götaland. It has been running for 12 years and more than 58 people have found a home there."],
  ["Partnership", "Official Digital Partner since 14 July 2025", "The agreement was signed and publicly announced on 14 July 2025. A long term technical partnership and not a one time project."],
  ["Project scope", "Custom website · 10 pages in Swedish and English", "Ten pages designed to reflect the depth and warmth of the farm and to welcome everyone in both languages."],
  ["Technology", "WordPress", "A custom built website on WordPress. It is live at stallyckan.se."],
];

export const JEANETTE_QUOTE =
  "I want everyone to be able to be near animals and enjoy nature. Regardless of their abilities or disabilities. Regardless of ethnicity religion age or gender. And doing so without ever jeopardizing the animal welfare.";

export const BEGINNING = {
  title: "One sentence. Three readings. One decision.",
  sub: "What matters most about your work?",
  text: "Abdul Haseeb asked Jeanette what mattered most about her work. She answered in one sentence and it changed the direction of our entire team. We stopped asking how do we get more clients and started asking whose work deserves to be found. Stallyckan i Mark is not just our first Swedish client. It is the reason Webixus exists the way it does today: focused purposeful and committed to one thing: building digital homes for places that change lives quietly.",
  stats: [
    { label: "Years Stallyckan has been running", value: "12" },
    { label: "People who found a home there", value: "58+" },
  ],
};

export const CHALLENGE = {
  title: "A farm where everyone belongs needed a website that says so.",
  sub: "In Swedish and English.",
  paragraphs: [
    "Stallyckan i Mark is a therapeutic farm and riding school in Västra Götaland Sweden where horses and humans heal together and people of all abilities find a home.",
    "Its website had to welcome LSS visitors riders and anyone looking for a place in nature that welcomes them fully in both Swedish and English and reflect the depth and warmth of the farm.",
  ],
};

export const APPROACH = {
  title: "We started by understanding the farm not designing a template.",
  sub: "One question came first.",
  paragraphs: [
    "Abdul asked Jeanette one question: what matters most about your work? He read her one sentence answer three times then sat with it. That sentence became the foundation for the whole project.",
    "Jeanette had cared for a sick horse all night before our first real design call. She showed up anyway. Almost three hours going through every page every image and every detail of what Stallyckan is and what it should feel like online.",
  ],
};

export const JEANETTE_REVIEW =
  "Abdul is a very kind helpful and humble person who has helped me a lot. He is good at explaining things and making them simple for me since I do not know much about the web. Together with his team he is now helping me build a new website for Stallyckan so we can be free of all the trouble with texts and pictures that are not where they should be. I warmly recommend Abdul Haseeb and Webixus.";

/** Everything the Jeanette bot may say, beyond the texts above. Only what the case study itself states. */
export const JEANETTE_FACTS = [
  "Jeanette Kobilsek is the founder of Stallyckan i Mark.",
  "Stallyckan i Mark is a therapeutic farm and riding school in Västra Götaland in Sweden where horses and humans heal together.",
  "The farm welcomes people of all abilities including LSS visitors and riders.",
  "Stallyckan has been running for 12 years and more than 58 people have found a home there.",
  "Webixus built a custom WordPress website for Stallyckan with 10 pages in Swedish and English. The live site is stallyckan.se.",
  "The partnership agreement was signed and publicly announced on 14 July 2025. Webixus became the Official Digital Partner of Stallyckan i Mark: a long term technical partnership and not a one time project.",
  "Jeanette connected Webixus with Lisa Sjöström and the OHI network for horse assisted interventions.",
  "Jeanette shared her own video about working with Webixus. It is on this page and on the Client Voices page.",
  "Stallyckan i Mark comes up first on ChatGPT and Google AI. That is the Found Everywhere service of Webixus at /services/ai-visibility. The card near the end of this page links to it.",
];
