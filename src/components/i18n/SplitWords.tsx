"use client";

import { useLang } from "@/components/i18n/LangProvider";

/**
 * Words that rise in one after another (the home headline). The sentence is translated whole, then split.
 * With flow, each word also carries the slow green wave (globals.css .ink-flow) on an inner span, so the rise and
 * the wave never fight over the same animation. Each word starts a little later, so the wave runs through the line.
 * start: where the count begins, so a second line keeps rising after the first one instead of starting over.
 */
export default function SplitWords({ text, flow = false, start = 0 }: { text: string; flow?: boolean; start?: number }) {
  const { t } = useLang();
  const words = t(text).split(/\s+/).filter(Boolean);
  return (
    <span data-no-i18n>
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          <span className="word-in" style={{ ["--i" as string]: start + i }}>
            {flow ? (
              <span className="ink-flow" style={{ animationDelay: `${1.2 + (start + i) * 0.35}s` }}>
                {w}
              </span>
            ) : (
              w
            )}
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
