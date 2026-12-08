/**
 * The Free Growth Check, shared by the popup (src/components/GrowthCheck.tsx), its AI route
 * (src/app/api/growth-check/route.ts) and the lead email (src/app/contact/actions.ts).
 *
 * Any link or button with the attribute data-growth-check opens the popup instead of following its href,
 * so every "Free Growth Check" call to action keeps working as a plain link to /contact without JavaScript.
 */

/** Who the visitor is, in the order Webixus serves them */
export const ROLES = ["Advisor", "Founder", "Entrepreneur", "Coach", "Business owner"] as const;
export type Role = (typeof ROLES)[number];

export type GrowthReport = {
  vision: string;
  friction: string;
  lift: string[];
  ai: string;
  firstStep: string;
};

export type GrowthTurn = {
  stage: "vision" | "friction" | "lift";
  message: string;
  choices: string[];
  report?: GrowthReport;
};

export const OPEN_EVENT = "webixus:growth-check";

/** Opens the Free Growth Check from anywhere on the page */
export function openGrowthCheck() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
