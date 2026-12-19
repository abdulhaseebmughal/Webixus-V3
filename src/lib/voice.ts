/**
 * Opens Webi, the voice guide (src/components/VoiceAgent.tsx), from anywhere: the navbar, the mobile menu, the
 * launcher at the bottom right and the Auto Walkthrough.
 *
 * entry says where the call starts, so Webi can greet the visitor in the right way. topic is the walkthrough stop
 * they were on (its title), sent to /api/voice, which only accepts the titles of real stops.
 */

export const VOICE_EVENT = "webixus:voice";

/** The name of the voice guide, in the panel and the buttons. Keep in step with the agent's words in Cartesia */
export const VOICE_NAME = "Webi";

export type VoiceEntry = "button" | "tour_start" | "tour_stop";
export type VoiceOpen = { entry?: VoiceEntry; topic?: string };

export function openVoice(detail: VoiceOpen = {}) {
  window.dispatchEvent(new CustomEvent<VoiceOpen>(VOICE_EVENT, { detail }));
}
