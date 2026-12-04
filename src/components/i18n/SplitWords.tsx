"use client";

import { useLang } from "@/components/i18n/LangProvider";

/** Words that rise in one after another (the home headline). The sentence is translated whole, then split. */
export default function SplitWords({ text }: { text: string }) {
  const { t } = useLang();
  const words = t(text).split(/\s+/).filter(Boolean);
  return (
    <span data-no-i18n>
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          <span className="word-in" style={{ ["--i" as string]: i }}>
            {w}
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
