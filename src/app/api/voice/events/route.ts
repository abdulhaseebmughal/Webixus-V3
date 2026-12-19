import { createHmac, timingSafeEqual } from "node:crypto";
import { after } from "next/server";
import { INBOX, esc, transportFor } from "@/lib/mail";

/**
 * Cartesia's post-call webhook for Talk to AI (src/components/VoiceAgent.tsx). After every call Cartesia sends a
 * call_ended event with the transcript and a short summary, and the call is emailed to the Webixus inbox.
 *
 * Set up in Cartesia: the webhook URL is https://webixus.com/api/voice/events, attached to the agent under Post-call.
 * Needs CARTESIA_WEBHOOK_SECRET (the whsec_ secret shown once when the webhook was made) in .env.local and Vercel.
 * Requests are checked with the Standard Webhooks signature before anything is read.
 * Docs: https://docs.cartesia.ai/agents/webhooks
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Cartesia retries with the same webhook-id: answer them without sending the email again */
const seen = new Map<string, number>();
const DAY = 24 * 60 * 60_000;

function signed(secret: string, id: string, timestamp: string, header: string, body: string) {
  const expected = createHmac("sha256", Buffer.from(secret.replace(/^whsec_/, ""), "base64"))
    .update(`${id}.${timestamp}.${body}`)
    .digest();
  return header.split(" ").some((entry) => {
    const [version, sig] = entry.split(",");
    if (version !== "v1" || !sig) return false;
    const got = Buffer.from(sig, "base64");
    return got.length === expected.length && timingSafeEqual(got, expected);
  });
}

type Turn = { role?: string; text?: string };
type CallEnded = {
  id?: string;
  agent_name?: string;
  status?: string;
  start_time?: string;
  end_time?: string;
  end_reason?: string;
  transcript?: Turn[] | null;
  analysis?: { summary?: string } | null;
};

const s = (v: unknown, max = 2000) => String(v ?? "").trim().slice(0, max);

function length(start?: string, end?: string) {
  const ms = Date.parse(end ?? "") - Date.parse(start ?? "");
  if (!Number.isFinite(ms) || ms < 0) return "Unknown";
  const sec = Math.round(ms / 1000);
  return sec < 60 ? `${sec} s` : `${Math.floor(sec / 60)} min ${sec % 60} s`;
}

/** Emails one finished call. Calls where the visitor never said anything are skipped. */
async function mailCall(call: CallEnded) {
  const turns = (Array.isArray(call.transcript) ? call.transcript : []).filter((t) => s(t.text));
  const said = turns.filter((t) => t.role === "user");
  if (!said.length) return;

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.error("voice events: SMTP is not set, so call", s(call.id, 80), "was not emailed");
    return;
  }

  const summary = s(call.analysis?.summary, 1500);
  const first = s(said[0].text, 70);
  const subject = `Talk to AI call: ${first}${s(said[0].text).length > 70 ? "..." : ""}`;
  const facts = [
    `When: ${call.start_time ? new Date(call.start_time).toUTCString() : "Unknown"}`,
    `Length: ${length(call.start_time, call.end_time)}`,
    `Ended by: ${s(call.end_reason, 60) || "Unknown"}`,
    `Call ID in Cartesia: ${s(call.id, 80)}`,
  ];
  const lines = turns.slice(0, 200).map((t) => `${t.role === "user" ? "Visitor" : "AI"}: ${s(t.text, 1500)}`);
  const text = [...facts, "", "Summary", summary || "No summary yet.", "", "Conversation", ...lines].join("\n");
  const p = (l: string) => `<p style="margin:0 0 4px">${esc(l)}</p>`;

  try {
    await transportFor(user, pass).sendMail({
      from: `Webixus website <${user}>`,
      to: INBOX,
      subject,
      text,
      html: `<div style="font:15px/1.6 Arial,sans-serif;color:#111">${facts.map(p).join("")}<h3 style="margin:18px 0 6px">Summary</h3>${p(
        summary || "No summary yet.",
      )}<h3 style="margin:18px 0 6px">Conversation</h3>${lines.map(p).join("")}</div>`,
    });
  } catch (err) {
    console.error("voice events: call mail failed", err instanceof Error ? err.message : err);
  }
}

export async function POST(req: Request) {
  const secret = process.env.CARTESIA_WEBHOOK_SECRET;
  if (!secret) return new Response("Not set up.", { status: 503 });

  const id = req.headers.get("webhook-id");
  const timestamp = req.headers.get("webhook-timestamp");
  const signature = req.headers.get("webhook-signature");
  const body = await req.text();
  if (!id || !timestamp || !signature) return new Response(null, { status: 401 });
  // Older than five minutes, or from the future: a replay
  if (!(Math.abs(Date.now() / 1000 - Number(timestamp)) <= 300)) return new Response(null, { status: 401 });
  if (!signed(secret, id, timestamp, signature, body)) return new Response(null, { status: 401 });

  const now = Date.now();
  if (seen.has(id)) return new Response(null, { status: 204 });
  seen.set(id, now);
  if (seen.size > 500) for (const [k, t] of seen) if (now - t > DAY) seen.delete(k);

  let event: { type?: string; data?: CallEnded };
  try {
    event = JSON.parse(body);
  } catch {
    return new Response(null, { status: 400 });
  }

  // Answer Cartesia at once (it waits at most 15 seconds) and send the email after the response
  if (event.type === "call_ended" && event.data) {
    const call = event.data;
    after(() => mailCall(call));
  }
  return new Response(null, { status: 204 });
}
