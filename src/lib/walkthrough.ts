/** Opens the Auto Walkthrough (src/components/Walkthrough.tsx) from anywhere, like the button in the navbar */
export const WALK_EVENT = "webixus:walkthrough";

export function openWalkthrough() {
  window.dispatchEvent(new Event(WALK_EVENT));
}
