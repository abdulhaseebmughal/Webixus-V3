"use server";

import tls from "node:tls";
import nodemailer from "nodemailer";
import type { GrowthReport } from "@/lib/growth-check";
import { save } from "@/lib/mongo";

/**
 * Certificates the mail connection trusts: Node's own list plus the operating system's store, as a browser does.
 * Antivirus mail scanning (Avast Mail Shield on the studio PC) puts its own root certificate in the system store, so
 * without it the connection fails with "self signed certificate in certificate chain". Verification stays on.
 */
const TRUSTED_CA = (() => {
  // getCACertificates is in Node 22.15 and later; the installed @types/node does not describe it yet
  const get = (tls as unknown as { getCACertificates?: (kind: "default" | "system") => string[] }).getCACertificates;
  try {
    return typeof get === "function" ? [...get("default"), ...get("system")] : undefined;
  } catch {
    return undefined;
  }
})();

/**
 * Contact form delivery. Every field of the form (name, email, website URL, company, topic, message, digest) is sent
 * from the server to the inbox in CONTACT_INBOX (haseeb@webixus.com by default), with Reply To set to
 * the visitor so a reply goes straight back to them.
 *
 * Mail goes out through SMTP from the account in SMTP_USER and SMTP_PASS. SMTP_HOST and SMTP_PORT say where: the
 * webixus.com mailbox lives on Hostinger (smtp.hostinger.com, STARTTLS on 587). Without SMTP_HOST a Gmail address uses
 * Gmail and any other address uses Hostinger. Port 465 is implicit TLS; any other port upgrades with STARTTLS.
 * Until SMTP is set the action answers "not-configured" with a ready mailto link, so the form still reaches the inbox
 * through the visitor's own email app. Nothing here ever reaches the browser bundle.
 */

const INBOX = process.env.CONTACT_INBOX || "haseeb@webixus.com";

export type InquiryResult =
  | { ok: true }
  | { ok: false; reason: "invalid" | "failed" }
  | { ok: false; reason: "not-configured"; mailto: string };

const clean = (v: FormDataEntryValue | null, max = 5000) => String(v ?? "").trim().slice(0, max);

export async function sendInquiry(d: FormData): Promise<InquiryResult> {
  // A field people never see: bots fill it, people do not
  if (clean(d.get("company_site"))) return { ok: true };

  const name = clean(d.get("name"), 200);
  const email = clean(d.get("email"), 320);
  const website = clean(d.get("website"), 500);
  const company = clean(d.get("company"), 200);
  const topic = clean(d.get("topic"), 200);
  const message = clean(d.get("message"));
  const digest = d.get("digest") ? "Yes" : "No";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, reason: "invalid" };

  const subject = `New project inquiry from ${name}`;
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Website: ${website || "Not given"}`,
    `Company: ${company || "Not given"}`,
    `Needs help with: ${topic || "Not given"}`,
    `Monthly digest: ${digest}`,
    "",
    message || "No message",
  ];
  const text = lines.join("\n");

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    return { ok: false, reason: "not-configured", mailto: `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}` };
  }

  try {
    const transport = transportFor(user, pass);
    await transport.sendMail({
      from: `Webixus website <${user}>`,
      to: INBOX,
      replyTo: `${name.replace(/[<>"]/g, "")} <${email}>`,
      subject,
      text,
      html: `<div style="font:15px/1.6 Arial,sans-serif;color:#111">${lines
        .slice(0, 6)
        .map((l) => `<p style="margin:0 0 4px">${esc(l)}</p>`)
        .join("")}<p style="margin:16px 0 0;white-space:pre-wrap">${esc(message || "No message")}</p></div>`,
    });
    return { ok: true };
  } catch (err) {
    console.error("Contact form mail failed", err instanceof Error ? err.message : err);    return { ok: false, reason: "failed" };
  }
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The SMTP connection for the account in SMTP_USER (see the note above sendInquiry) */
function transportFor(user: string, pass: string) {
  const gmail = /@(gmail|googlemail)\.com$/i.test(user);
  const port = Number(process.env.SMTP_PORT || (gmail ? 465 : 587));
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || (gmail ? "smtp.gmail.com" : "smtp.hostinger.com"),
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user, pass },
    connectionTimeout: 20_000,
    ...(TRUSTED_CA ? { tls: { ca: TRUSTED_CA } } : {}),
  });
}

export type GrowthLead = {
  email: string;
  phone: string;
  role: string;
  lang: string;
  /** The whole conversation, question then answer */
  transcript: { role: "user" | "assistant"; content: string }[];
  report?: GrowthReport;
};

/**
 * A finished Free Growth Check: the visitor's email and phone, their answers and the growth check the AI wrote,
 * sent to the same inbox as the contact form with Reply To set to the visitor.
 */
export async function sendGrowthCheck(lead: GrowthLead): Promise<InquiryResult> {
  const s = (v: unknown, max = 2000) => String(v ?? "").trim().slice(0, max);
  const email = s(lead.email, 320);
  const phone = s(lead.phone, 40);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, "").length < 6) return { ok: false, reason: "invalid" };

  const role = s(lead.role, 40) || "Not given";
  const transcript = (Array.isArray(lead.transcript) ? lead.transcript : []).slice(0, 20).map((m) => `${m.role === "user" ? "Them" : "AI"}: ${s(m.content, 600)}`);
  const r = lead.report;
  const report = r
    ? [
        `Goal: ${s(r.vision, 400)}`,
        `Problem: ${s(r.friction, 400)}`,
        `Plan: ${(Array.isArray(r.lift) ? r.lift : []).map((l) => s(l, 200)).join(" | ")}`,
        `Where AI fits: ${s(r.ai, 400)}`,
        `First step: ${s(r.firstStep, 300)}`,
      ]
    : ["No report was written."];

  // Kept in the database first, so the lead is never lost even if the email fails
  const saved = await save("growth_checks", {
    email,
    phone,
    role,
    lang: s(lead.lang, 4) || "en",
    report: r ?? null,
    transcript: (Array.isArray(lead.transcript) ? lead.transcript : []).slice(0, 20).map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: s(m.content, 600) })),
  });

  const subject = `Free Growth Check: ${role} (${email})`;
  const lines = [`Email: ${email}`, `Phone: ${phone}`, `Role: ${role}`, `Site language: ${s(lead.lang, 4) || "en"}`];
  const text = [...lines, "", "Growth check", ...report, "", "Conversation", ...transcript].join("\n");

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    if (saved) return { ok: true };
    return { ok: false, reason: "not-configured", mailto: `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}` };
  }
  const p = (l: string) => `<p style="margin:0 0 4px">${esc(l)}</p>`;
  try {
    await transportFor(user, pass).sendMail({
      from: `Webixus website <${user}>`,
      to: INBOX,
      replyTo: email,
      subject,
      text,
      html: `<div style="font:15px/1.6 Arial,sans-serif;color:#111">${lines.map(p).join("")}<h3 style="margin:18px 0 6px">Growth check</h3>${report
        .map(p)
        .join("")}<h3 style="margin:18px 0 6px">Conversation</h3>${transcript.map(p).join("")}</div>`,
    });
    return { ok: true };
  } catch (err) {
    console.error("Growth check mail failed", err instanceof Error ? err.message : err);
    return saved ? { ok: true } : { ok: false, reason: "failed" };
  }
}
