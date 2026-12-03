"use server";

/**
 * Builds the mailto link for a contact inquiry. The inbox address comes from the
 * server-only CONTACT_INBOX env var, so it is never part of the client bundle.
 * (There is no mail provider yet: the visitor's email app opens with the message ready to send.)
 */
export async function buildInquiryMailto(
  d: FormData,
): Promise<{ ok: true; url: string } | { ok: false }> {
  const inbox = process.env.CONTACT_INBOX;
  if (!inbox) return { ok: false };

  const get = (k: string) => String(d.get(k) || "").trim().slice(0, 5000);
  const subject = `New project inquiry from ${get("name")}`;
  const body = [
    `Name: ${get("name")}`,
    `Email: ${get("email")}`,
    `Website: ${get("website") || "-"}`,
    `Company: ${get("company") || "-"}`,
    `Needs help with: ${get("topic")}`,
    `Monthly digest: ${d.get("digest") ? "Yes" : "No"}`,
    "",
    get("message"),
  ].join("\n");

  return { ok: true, url: `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
}
