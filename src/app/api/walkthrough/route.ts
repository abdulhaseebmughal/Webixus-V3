import { ALL_STOPS } from "@/data/tour";
import { save } from "@/lib/mongo";

/**
 * The Auto Walkthrough's server side: stores what the visitor answered and where the walkthrough sent them
 * in MongoDB (collection walkthroughs). The tours themselves are built in the browser from src/data/tour.ts.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 2000) for (const [k, v] of hits) if (!v.some((t) => now - t < 60_000)) hits.delete(k);
  return recent.length > 20;
}

type Answer = { q: string; a: string };

const s = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function readAnswers(v: unknown): Answer[] {
  return (Array.isArray(v) ? v : []).slice(0, 10).map((x) => ({ q: s((x as Answer)?.q, 200), a: s((x as Answer)?.a, 300) })).filter((x) => x.q && x.a);
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get("host")) return Response.json({ error: "Forbidden." }, { status: 403 });
    } catch {
      return Response.json({ error: "Forbidden." }, { status: 403 });
    }
  }
  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (limited(ip)) return Response.json({ error: "Too many requests." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }
  const answers = readAnswers(body.answers);
  const lang = body.lang === "sv" ? "sv" : "en";

  if (body.action === "save") {
    const ok = await save("walkthroughs", {
      mode: body.mode === "site" ? "site" : "page",
      path: s(body.path, 100),
      lang,
      answers,
      next: s(body.next, 100) || null,
      plan: (Array.isArray(body.plan) ? body.plan : []).map(String).filter((id) => ALL_STOPS.some((st) => st.id === id)),
      completed: body.completed === true,
    });
    return Response.json({ ok });
  }
  return Response.json({ error: "Unknown action." }, { status: 400 });
}
