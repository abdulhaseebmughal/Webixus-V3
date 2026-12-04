"use server";

import tls from "node:tls";
import nodemailer from "nodemailer";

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
 * from the server to the inbox in CONTACT_INBOX (abdulhaseebmughal2006@gmail.com by default), with Reply To set to
 * the visitor so a reply goes straight back to them.
 *
 * Mail goes out through SMTP from the account in SMTP_USER and SMTP_PASS. SMTP_HOST and SMTP_PORT say where: the
 * webixus.com mailbox lives on Hostinger (smtp.hostinger.com, STARTTLS on 587). Without SMTP_HOST a Gmail address uses
 * Gmail and any other address uses Hostinger. Port 465 is implicit TLS; any other port upgrades with STARTTLS.
 * Until SMTP is set the action answers "not-configured" with a ready mailto link, so the form still reaches the inbox
 * through the visitor's own email app. Nothing here ever reaches the browser bundle.
 */

const INBOX = process.env.CONTACT_INBOX || "abdulhaseebmughal2006@gmail.com";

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

  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const gmail = /@(gmail|googlemail)\.com$/i.test(user);
  const port = Number(process.env.SMTP_PORT || (gmail ? 465 : 587));
  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || (gmail ? "smtp.gmail.com" : "smtp.hostinger.com"),
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user, pass },
      connectionTimeout: 20_000,
      ...(TRUSTED_CA ? { tls: { ca: TRUSTED_CA } } : {}),
    });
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
