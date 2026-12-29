/** A tap answer that starts the Free Growth Check: the chats open the Growth Check itself instead of sending it */
export const startsGrowthCheck = (choice: string) =>
  /^(yes\s+)?(start|open|take|begin|book|try|do)\b.*growth check/i.test(choice.trim()) || /^(ja\s+)?(starta|öppna|boka|gör|ta)\b.*tillväxtkoll/i.test(choice.trim());

/**
 * The AI chats end most replies with a line of short answers the visitor can tap: "Choices: a / b / c"
 * (see src/lib/chat-guide.ts). This splits that line from the words shown in the bubble.
 * While the reply is still streaming, a half written "Cho..." at the end is hidden too, so it never flickers.
 */
export function splitChoices(text: string, streaming = false): { body: string; choices: string[] } {
  const at = text.search(/(?:^|\n|[.?:]\s+)[*_\s]*(?:choices|options)[*_\s]*[:：]/i);
  if (at < 0) {
    const tail = streaming ? /(?:^|\n|[.?]\s+)\s*C(?:h(?:o(?:i(?:c(?:e(?:s)?)?)?)?)?)?[*_\s]*$/i.exec(text) : null;
    return { body: (tail ? text.slice(0, tail.index + (tail[0].match(/^[.?]/) ? 1 : 0)) : text).trim(), choices: [] };
  }
  // Keep the end of the sentence the line was glued to ("…you do? Choices: …")
  const lead = /^[.?:]/.exec(text.slice(at))?.[0] ?? "";
  const body = (text.slice(0, at) + (lead === ":" ? "" : lead)).trim();
  const line = text.slice(at).replace(/^[\s\S]*?(?:choices|options)[*_\s]*[:：]/i, "").split("\n")[0];
  const parts = /[/|]/.test(line) ? line.split(/[/|]/) : line.split(/[;,]/);
  const choices = parts
    .map((c) => c.trim().replace(/^[*_\-•"'“”\s]+/, "").replace(/^\d+[.)]\s*/, "").replace(/[\s*_."'“”]+$/, "").trim())
    .filter((c, i, all) => c.length > 0 && c.length <= 40 && all.indexOf(c) === i)
    .slice(0, 4);
  // While streaming, the last tap answer may still be half written: show them only once the reply is done
  return { body, choices: streaming ? [] : choices };
}
