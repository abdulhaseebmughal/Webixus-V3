/**
 * Keeps chat replies to the site's writing rule: no commas, dashes, quotation marks or exclamation marks.
 * Links, paths and email addresses keep their hyphens so they still work.
 */
export function plain(text: string): string {
  return text
    .replace(/\*\*|__/g, "")
    .replace(/!+/g, ".")
    .replace(/["“”„«»]/g, "")
    .replace(/(^|\s)['‘’]|['‘’](?=\s|$|[.?:;])/g, "$1")
    .replace(/\s*[—–]\s*/g, " ")
    .replace(/\s+-\s+/g, " ")
    .split(/(\s+)/)
    .map((w) => (/[/@]|\.\w/.test(w) ? w : w.replace(/(?<=\p{L})-(?=\p{L})/gu, " ")))
    .join("")
    .replace(/(\d),(?=\d{3}\b)/g, "$1")
    .replace(/,(?=\p{L})/gu, " ")
    .replace(/,/g, "")
    .replace(/[ \t]{2,}/g, " ");
}
