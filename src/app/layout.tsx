import type { Metadata } from "next";
import { Urbanist, Cormorant_Garamond, Newsreader } from "next/font/google";
import "./globals.css";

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
    <html lang="en">
      <body className={`${sans.variable} ${display.variable} ${serif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
