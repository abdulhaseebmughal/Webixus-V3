/**
 * Opens one voice call with Webi, the Webixus agent on Cartesia, for src/components/VoiceAgent.tsx.
 *
 * The secret key never leaves the server: the browser gets only the call address and a short lived single use token.
 * Needs CARTESIA_API_KEY and CARTESIA_AGENT_ID (in .env.local and in Vercel). Without both, the Talk to Webi buttons
 * stay hidden (src/app/layout.tsx) and this route answers 503.
 *
 * The browser may say where the call starts (entry), the page it is on (path) and the walkthrough stop it came from
 * (topic, a stop id from src/data/tour.ts). They reach the agent as dynamic variables: greeting is its first line,
 * page and entry tell it where the visitor is. Only known values pass, so nothing a visitor types reaches the agent.
 *
 * Cartesia docs: https://docs.cartesia.ai/line/integrations/web-calls
 */

import { pageOf, stopById, tourFor } from "@/data/tour";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Keep in step with VERSION in src/components/VoiceAgent.tsx */
const CARTESIA_VERSION = "2026-08-14";

/** Every call costs money per minute, so one visitor can start at most this many calls in ten minutes */
const MAX_CALLS = 4;
const WINDOW = 10 * 60_000;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 2000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW)) hits.delete(k);
  return recent.length > MAX_CALLS;
}

/** Webi's first line for each way in. Spoken, so it may talk like a person */
function greetingFor(entry: string, where: string | undefined) {
  if (entry === "tour_stop" && where)
    return `Hi, I'm Webi, the Webixus AI guide. I see you were looking at ${where}. What would you like to know about it? I can show you more while we talk.`;
  if (entry === "tour_start")
    return "Hi, I'm Webi, the Webixus AI guide. Let's do the tour by talking. Tell me a little about your work, and I'll show you the parts of the site that fit you.";
  return "Hi, I'm Webi, the Webixus AI guide. Just talk to me like you would to a person. I can answer your questions and show you around the site while we talk. So, what kind of work do you do?";
}

/** What the browser sent, checked against what the site really has */
async function contextOf(req: Request) {
  let body: { entry?: unknown; topic?: unknown; path?: unknown } = {};
  try {
    const text = await req.text();
    if (text.length < 2000 && text.trim()) body = JSON.parse(text) as typeof body;
  } catch {}
  const entry = body.entry === "tour_start" || body.entry === "tour_stop" ? body.entry : "button";
  // The stop they were on, said the way a person would: "Proof on the Found Everywhere page" or "the About page"
  const stop = typeof body.topic === "string" ? stopById(body.topic) : undefined;
  const stopPage = stop ? pageOf(stop)?.name : undefined;
  const where = stop && stopPage ? (stop.title === stopPage || /[.?]/.test(stop.title) ? `the ${stopPage} page` : `${stop.title} on the ${stopPage} page`) : undefined;
  const path = typeof body.path === "string" && /^\/[\w\-/]{0,120}$/.test(body.path) ? body.path.replace(/\/$/, "") || "/" : "/";
  const page = tourFor(path)?.name ?? (path === "/" ? "Home" : path.slice(1).split("/").pop()!.replace(/-/g, " "));
  return { greeting: greetingFor(entry, where), page, entry: entry === "button" ? "the Talk to Webi button" : "the Auto Walkthrough" };
}

const fail = (status: number, error: string) => Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get("host")) return fail(403, "Forbidden.");
    } catch {
      return fail(403, "Forbidden.");
    }
  }

  const key = process.env.CARTESIA_API_KEY;
  const agent = process.env.CARTESIA_AGENT_ID;
  if (!key || !agent) return fail(503, "Voice is off.");

  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (limited(ip)) return fail(429, "Too many calls.");

  const vars = await contextOf(req);
  const base = `https://api.cartesia.ai/v1/agents/websocket/${encodeURIComponent(agent)}`;
  try {
    const res = await fetch(`${base}/sessions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Cartesia-Version": CARTESIA_VERSION, "Content-Type": "application/json" },
      body: JSON.stringify({ dynamic_variables: vars }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("voice: Cartesia answered", res.status, (await res.text()).slice(0, 300));
      return fail(502, "Voice is not available.");
    }
    const session = (await res.json()) as { url?: unknown; token?: unknown };
    if (typeof session.token !== "string") {
      console.error("voice: no token in the Cartesia session", Object.keys(session));
      return fail(502, "Voice is not available.");
    }
    // The call address comes from Cartesia. Accept only a secure Cartesia address, else use the documented one.
    let url = base.replace("https://", "wss://");
    if (typeof session.url === "string") {
      try {
        const u = new URL(session.url);
        if (u.protocol === "wss:" && (u.hostname === "cartesia.ai" || u.hostname.endsWith(".cartesia.ai"))) url = session.url;
      } catch {}
    }
    return Response.json({ url, token: session.token }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("voice:", e);
    return fail(502, "Voice is not available.");
  }
}
