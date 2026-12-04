"use client";

import { useLang } from "@/components/i18n/LangProvider";

/**
 * Splits text into words that fill from one colour to another as the visitor scrolls.
 * An ancestor (or the element itself) needs `data-scroll-progress`, which MotionProvider
 * keeps updated with a --p value from 0 to 1. Colours come from --sw-from / --sw-to.
 * The text is translated whole before it is split, so a sentence never turns into word by word Swedish.
 */
export default function ScrollWords({ text }: { text: string }) {
  const { t } = useLang();
  const words = t(text).split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((w, i) => (
        <span
          key={i}
          data-no-i18n
          className="scroll-word"
          style={{ ["--i" as string]: i, ["--n" as string]: words.length }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

type ScrollTextProps = React.HTMLAttributes<HTMLElement> & {
  text: string;
  /** Colour the words start at (light) and fill to (the paragraph's normal colour). */
  from?: string;
  to?: string;
  as?: "p" | "div" | "blockquote";
};

/**
 * A paragraph whose words fill from light to dark as it scrolls into view (the same
 * effect as the home page About section). Other props (className, data-reveal…) pass through.
 */
export function ScrollText({ text, from = "#cbcbcb", to = "#000000", as = "p", style, ...rest }: ScrollTextProps) {
  const Tag = as;
  return (
    <Tag
      {...rest}
      data-scroll-progress
      style={{ ...style, ["--sw-from" as string]: from, ["--sw-to" as string]: to }}
    >
      <ScrollWords text={text} />
    </Tag>
  );
}
