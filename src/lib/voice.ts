/** Opens the voice call with the Webixus AI (src/components/VoiceAgent.tsx) from anywhere, like the Talk to AI button in the navbar */
export const VOICE_EVENT = "webixus:voice";

export function openVoice() {
  window.dispatchEvent(new Event(VOICE_EVENT));
}
