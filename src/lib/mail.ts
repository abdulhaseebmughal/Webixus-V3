import tls from "node:tls";
import nodemailer from "nodemailer";

/**
 * Mail from the website to the Webixus inbox, shared by the contact form and the Free Growth Check
 * (src/app/contact/actions.ts) and the Talk to Webi call summaries (src/app/api/voice/events/route.ts). Server only.
 *
 * Mail goes out through SMTP from the account in SMTP_USER and SMTP_PASS. SMTP_HOST and SMTP_PORT say where: the
 * webixus.com mailbox lives on Hostinger (smtp.hostinger.com, STARTTLS on 587). Without SMTP_HOST a Gmail address uses
 * Gmail and any other address uses Hostinger. Port 465 is implicit TLS; any other port upgrades with STARTTLS.
 */

/** Where every lead goes */
export const INBOX = process.env.CONTACT_INBOX || "haseeb@webixus.com";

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

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The SMTP connection for the account in SMTP_USER */
export function transportFor(user: string, pass: string) {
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
