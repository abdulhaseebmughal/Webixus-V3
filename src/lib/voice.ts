/**
 * Opens Webi, the voice guide (src/components/VoiceAgent.tsx), from anywhere: the navbar, the mobile menu, the
 * launcher at the bottom right and the Auto Walkthrough. While the voice is off the same buttons open Chat with Webi,
 * a text chat (src/components/WebiChat.tsx).
 *
 * entry says where the call starts, so Webi can greet the visitor in the right way. topic is the walkthrough stop
 * they were on (its title), sent to /api/voice, which only accepts the titles of real stops.
 */

export const VOICE_EVENT = "webixus:voice";

/** The name of the voice guide, in the panel and the buttons. Keep in step with the agent's words in Cartesia */
export const VOICE_NAME = "Webi";

/**
 * The voice is off until the Cartesia account is paid and the founder says yes (29 December 2026). Until then every
 * Webi button opens Chat with Webi, which types instead of talks. To bring the voice back: set
 * NEXT_PUBLIC_WEBI_VOICE=on in .env.local and in Vercel next to the Cartesia keys, then deploy again.
 */
export const VOICE_READY = process.env.NEXT_PUBLIC_WEBI_VOICE === "on";

/** What the Webi buttons say: talk while the voice is on, chat while it is off */
export const WEBI_LABEL = VOICE_READY ? `Talk to ${VOICE_NAME}` : `Chat with ${VOICE_NAME}`;

export type VoiceEntry = "button" | "tour_start" | "tour_stop";
export type VoiceOpen = { entry?: VoiceEntry; topic?: string };

export function openVoice(detail: VoiceOpen = {}) {
  window.dispatchEvent(new CustomEvent<VoiceOpen>(VOICE_EVENT, { detail }));
}
