import type { Metadata } from "next";
import { Urbanist, Cormorant_Garamond, Newsreader, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import LangProvider from "@/components/i18n/LangProvider";
import GrowthCheck from "@/components/GrowthCheck";
import Walkthrough from "@/components/Walkthrough";
import VoiceAgent from "@/components/VoiceAgent";

/** Talk to Webi (the voice guide) appears only once the Cartesia voice agent is set up (src/app/api/voice/route.ts) */
const VOICE_ON = Boolean(process.env.CARTESIA_API_KEY && process.env.CARTESIA_AGENT_ID);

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

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "500"] });
// The logo wordmark is set in Didot. Didot is a system font on Apple devices only, so Bodoni Moda (the same Didone
// style, free) is loaded for every other device.
const didot = Bodoni_Moda({ subsets: ["latin"], variable: "--font-didot", weight: ["500"], display: "swap" });

export const metadata: Metadata = {
  title: "Webixus | AI Company and AI Production Studio",
  description:
    "Webixus is the AI company for people who work for themselves. We map where you want to go and build the AI that gets you found on Google and ChatGPT and books the right clients.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" data-voice={VOICE_ON ? "on" : undefined}>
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
        className={`${sans.variable} ${display.variable} ${serif.variable} ${didot.variable} antialiased`}
      >
        <MotionProvider />
        <LangProvider>
          {children}
          <GrowthCheck />
          <Walkthrough />
          {VOICE_ON && <VoiceAgent />}
        </LangProvider>
      </body>
    </html>
  );
}
