import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import ContactSection from "@/components/ContactSection";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Webixus",
  description:
    "Whether you have a project in mind a question or simply want to explore ideas we would love to hear from you.",
};

export default function ContactPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Contact" />
      <InnerHero
        title="Your Next Big Move Starts Here."
        text="Whether you have a project in mind a question or simply want to explore ideas we would love to hear from you. Let us turn your vision into reality."
        titleWidth={612}
      />
      <ContactSection />
      <Faq />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
