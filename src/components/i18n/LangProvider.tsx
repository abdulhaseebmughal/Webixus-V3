"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { SV, PATTERNS } from "@/lib/i18n/sv";

/**
 * English and Swedish for the whole site.
 *
 * The site is written in English and always opens in English. Choosing SV translates every visible text on the page
 * from the dictionary in src/lib/i18n/sv.ts and keeps translating whatever appears later (new pages, menus, dialogs).
 * Choosing EN puts the original English back. The language stays while moving between pages and resets on a reload.
 *
 * Text that is split into word by word animations asks for its translation with useLang().t before it is split.
 * Anything inside [data-no-i18n] is left alone.
 */

export type Lang = "en" | "sv";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (s: string) => string };

const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (s) => s });
export const useLang = () => useContext(LangContext);

const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const ATTRS = ["placeholder", "aria-label", "title", "alt"] as const;
const SKIP = "[data-no-i18n],script,style,noscript,textarea,code,pre,svg text";

/** The Swedish for an English text, or null when the dictionary has none */
export function toSv(en: string): string | null {
  const k = norm(en);
  if (!k || !/[A-Za-z]/.test(k)) return null;
  if (SV[k] != null) return SV[k];
  for (const [re, fn] of PATTERNS) {
    const m = k.match(re);
    if (m) return fn(...m);
  }
  return null;
}

declare global {
  interface Window {
    __i18nMissing?: Set<string>;
    __i18nKeys?: Set<string>;
  }
}

function track(set: "__i18nMissing" | "__i18nKeys", s: string) {
  if (process.env.NODE_ENV === "production") return;
  const k = norm(s);
  if (!k || !/[A-Za-z]{2}/.test(k)) return;
  (window[set] ??= new Set()).add(k);
}

/* What we wrote into each node, and the English it held before, so EN can be put back exactly */
const origText = new WeakMap<Text, string>();
const ourText = new WeakMap<Text, string>();
const origAttr = new WeakMap<Element, Map<string, string>>();
const ourAttr = new WeakMap<Element, Map<string, string>>();
const touched = new Set<WeakRef<Node>>();

function skipped(el: Element | null) {
  return !el || !!el.closest(SKIP);
}

function doText(node: Text) {
  const cur = node.nodeValue ?? "";
  if (ourText.get(node) === cur) return;
  if (skipped(node.parentElement)) return;
  const sv = toSv(cur);
  if (sv == null) {
    if (/[A-Za-z]{2}/.test(cur)) track("__i18nMissing", cur);
    return;
  }
  const out = (cur.match(/^\s*/)?.[0] ?? "") + sv + (cur.match(/\s*$/)?.[0] ?? "");
  origText.set(node, cur);
  ourText.set(node, out);
  touched.add(new WeakRef(node));
  node.nodeValue = out;
}

function doAttrs(el: Element) {
  if (el.closest(SKIP)) return;
  for (const a of ATTRS) {
    const cur = el.getAttribute(a);
    if (cur == null) continue;
    if (ourAttr.get(el)?.get(a) === cur) continue;
    const sv = toSv(cur);
    if (sv == null) {
      if (/[A-Za-z]{2}/.test(cur)) track("__i18nMissing", cur);
      continue;
    }
    if (!origAttr.has(el)) origAttr.set(el, new Map());
    if (!ourAttr.has(el)) ourAttr.set(el, new Map());
    origAttr.get(el)!.set(a, cur);
    ourAttr.get(el)!.set(a, sv);
    touched.add(new WeakRef(el));
    el.setAttribute(a, sv);
  }
}

function translateTree(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) return doText(root as Text);
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
  if (root.nodeType === Node.ELEMENT_NODE) {
    if ((root as Element).closest(SKIP)) return;
    doAttrs(root as Element);
  }
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode: (n) => (n.nodeType === Node.ELEMENT_NODE && (n as Element).matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) doText(n as Text);
    else doAttrs(n as Element);
  }
}

function restoreAll() {
  for (const ref of touched) {
    const n = ref.deref();
    if (!n) continue;
    if (n.nodeType === Node.TEXT_NODE) {
      const t = n as Text;
      if (ourText.get(t) === t.nodeValue && origText.has(t)) t.nodeValue = origText.get(t)!;
      ourText.delete(t);
      origText.delete(t);
    } else {
      const el = n as Element;
      const ours = ourAttr.get(el);
      origAttr.get(el)?.forEach((v, a) => {
        if (ours?.get(a) === el.getAttribute(a)) el.setAttribute(a, v);
      });
      ourAttr.delete(el);
      origAttr.delete(el);
    }
  }
  touched.clear();
}

export default function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.documentElement.lang = l;
  }, []);

  useEffect(() => {
    if (lang !== "sv") return;
    translateTree(document.body);
    const title = document.querySelector("title");
    if (title) translateTree(title);
    const mo = new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === "characterData") doText(m.target as Text);
        else if (m.type === "attributes") doAttrs(m.target as Element);
        else m.addedNodes.forEach((n) => translateTree(n));
      }
    });
    const opts = { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] };
    mo.observe(document.body, opts);
    mo.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => {
      mo.disconnect();
      restoreAll();
    };
  }, [lang]);

  const t = useCallback(
    (s: string) => {
      if (typeof window !== "undefined") track("__i18nKeys", s);
      return lang === "sv" ? (toSv(s) ?? s) : s;
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
