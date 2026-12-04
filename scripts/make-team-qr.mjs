// Makes one QR code per team member (their LinkedIn profile) for the About page cards.
// Run again after a LinkedIn address in src/data/about.ts changes:  node scripts/make-team-qr.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";

const about = readFileSync(new URL("../src/data/about.ts", import.meta.url), "utf8");
const links = [...about.matchAll(/linkedin:\s*"([^"]+)"/g)].map((m) => m[1]);
const out = new URL("../public/our%20team/qr/", import.meta.url);
mkdirSync(out, { recursive: true });

for (const url of links) {
  const slug = url.replace(/\/$/, "").split("/").pop();
  // Dark modules on white with a quiet zone, sharp at any size
  const svg = await QRCode.toString(url, { type: "svg", errorCorrectionLevel: "M", margin: 1, color: { dark: "#111111", light: "#ffffff" } });
  writeFileSync(new URL(`${slug}.svg`, out), svg);
  console.log(`${slug}.svg  ${url}`);
}
