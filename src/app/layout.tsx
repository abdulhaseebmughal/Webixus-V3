import type { Metadata } from "next";
import { Urbanist, Cormorant_Garamond, Newsreader } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";

// Gilroy and CS Mireka are licensed fonts that are not available here.
// Urbanist (body) and Cormorant Garamond (display) are the closest free substitutes.
const sans = Urbanist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});
const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500"],
});

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", weight: ["500"] });

export const metadata: Metadata = {
  title: "Webixus",
  description:
    "We build distinctive brands, high-performing websites, intelligent digital products and growth systems.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/* Enables the scroll-reveal hidden state only when JS runs; falls back to visible if the app never loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('js');" +
              "function z(){var w=d.clientWidth||window.innerWidth;d.style.setProperty('--canvas-zoom',String(w/1920))}" +
              "z();window.addEventListener('resize',z);if(window.ResizeObserver)new ResizeObserver(z).observe(d);" +
              "setTimeout(function(){if(!window.__motion)d.classList.add('reveal-fallback')},3000)})();",
          }}
        />
      </head>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before React loads. */}
      <body
        suppressHydrationWarning
        className={`${sans.variable} ${display.variable} ${serif.variable} antialiased`}
      >
        <MotionProvider />
        {children}
      </body>
    </html>
  );
}
