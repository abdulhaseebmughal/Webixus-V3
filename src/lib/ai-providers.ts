/**
 * WHERE THE SITE'S AI ANSWERS COME FROM
 *
 * The AI chats (src/app/api/critter) and the Free Growth Check (src/app/api/growth-check) ask these in this order
 * and use the first that answers. A provider is used only when its key is set, in .env.local and in Vercel:
 *   1. Grok from xAI            XAI_API_KEY          paid per use: needs credits on console.x.ai
 *   2. Groq                     GROQ_API_KEY         free tier with daily limits: console.groq.com
 *   3. OpenRouter main model    OPENROUTER_API_KEY   paid per use: needs credits on openrouter.ai
 *   4. OpenRouter free models   OPENROUTER_API_KEY   free: about 50 a day while the account has no credits
 * All four speak the same OpenAI style chat API, so one request fits them all.
 * Models change without code: XAI_MODEL, GROQ_MODEL, OPENROUTER_MODEL (each may be a comma list, tried in order).
 *
 * Server only: the keys never reach the browser.
 */

export type AiAttempt = {
  provider: "xai" | "groq" | "openrouter";
  url: string;
  key: string;
  model: string;
  /** Costs money per answer. Free tiers are asked a second time when they were all busy (see the routes). */
  paid: boolean;
  /** Thinking models spend part of max_tokens before the answer: give them more room */
  thinks: boolean;
  /** Request fields this provider needs on top of the shared ones */
  extra: Record<string, unknown>;
  headers: Record<string, string>;
};

const models = (value: string | undefined, fallback: string) =>
  (value || fallback)
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);

/** Every model to try, in order. openRouterFree: the free OpenRouter models of the route that asks. */
export function aiAttempts(openRouterFree: string[], title: string): AiAttempt[] {
  const out: AiAttempt[] = [];
  const xai = process.env.XAI_API_KEY;
  if (xai)
    // Current fast Grok without thinking first, then the older name, which xAI still maps to a current model
    for (const model of models(process.env.XAI_MODEL, "grok-4.20-0309-non-reasoning,grok-4-1-fast-non-reasoning"))
      out.push({ provider: "xai", url: "https://api.x.ai/v1/chat/completions", key: xai, model, paid: true, thinks: false, extra: {}, headers: {} });
  const groq = process.env.GROQ_API_KEY;
  if (groq)
    // gpt-oss thinks before it answers: keep that short. The thinking comes in its own field, never in the reply.
    for (const model of models(process.env.GROQ_MODEL, "openai/gpt-oss-120b,openai/gpt-oss-20b"))
      out.push({ provider: "groq", url: "https://api.groq.com/openai/v1/chat/completions", key: groq, model, paid: false, thinks: true, extra: { reasoning_effort: "low" }, headers: {} });
  const or = process.env.OPENROUTER_API_KEY;
  if (or) {
    const base = { provider: "openrouter" as const, url: "https://openrouter.ai/api/v1/chat/completions", key: or, thinks: false, headers: { "X-Title": title } };
    // Reasoning models would spend the whole answer budget thinking: the chats just need a reply
    const extra = { reasoning: { enabled: false } };
    for (const model of models(process.env.OPENROUTER_MODEL, "openai/gpt-4o-mini")) out.push({ ...base, model, paid: true, extra });
    for (const model of openRouterFree) out.push({ ...base, model, paid: false, extra });
  }
  return out;
}

/** One chat request to one provider. The body is the shared OpenAI style fields plus the provider's own. */
export function aiRequest(a: AiAttempt, body: Record<string, unknown>, timeoutMs: number) {
  return fetch(a.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${a.key}`, "Content-Type": "application/json", ...a.headers },
    body: JSON.stringify({ model: a.model, ...body, ...a.extra }),
    signal: AbortSignal.timeout(timeoutMs),
  });
}

// Models that said a lasting no (no credits, no access, the daily limit used up) rest for ten minutes, so visitors do
// not wait on them on every question. Kept per server instance: a new deploy starts fresh.
const resting = new Map<string, number>();
const restKey = (a: AiAttempt) => `${a.provider}:${a.model}`;
export const aiResting = (a: AiAttempt) => (resting.get(restKey(a)) ?? 0) > Date.now();
/** After a refusal: rest the model when the no will last. A plain busy (429) does not count */
export function aiRest(a: AiAttempt, status: number, reason = "") {
  if (status === 401 || status === 402 || status === 403 || (status === 429 && /per.day|daily|quota|credits/i.test(reason))) resting.set(restKey(a), Date.now() + 10 * 60_000);
}

/** A short reason for the server log when a provider says no (never the key) */
export async function aiRefusal(res: Response) {
  const text = await res.text().catch(() => "");
  return `status ${res.status} ${text.replace(/\s+/g, " ").slice(0, 180)}`;
}
