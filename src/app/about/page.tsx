import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import AboutProofStrip from "@/components/about/AboutProofStrip";
import AboutFounder from "@/components/about/AboutFounder";
import AboutServices from "@/components/about/AboutServices";
import AboutSteps from "@/components/about/AboutSteps";
import TeamSection from "@/components/TeamSection";
import AboutResults from "@/components/about/AboutResults";
import AboutCta from "@/components/about/AboutCta";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About | Webixus",
  description:
    "Webixus builds AI for people who work for themselves. Meet the founder and the team and see what we do and how we work and what our clients say.",
};

/**
 * About: eight sections and each answers one question with its own layout. Hero (am I in the right place), proof strip
 * (is this real), founder (who is behind this), what we do, how we work, the team, results and the final call to action.
 * The hero is the same as on the other inner pages. Backgrounds change from one section to the next so no lines are needed. Facts Abdul has not confirmed stay hidden
 * (src/data/about.ts). The page AI in the hero knows all of it.
 */
export default function AboutPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="About" />
      {/* The same hero as the other inner pages: black with the moving background and the page AI */}
      <InnerHero
        bot="about"
        title="The Team You Never Had."
        text="We build AI for people who work for themselves. It gets you found and answers your visitors in your own voice and books the right clients."
        ctaHref="#results"
        ctaLabel="See Our Results"
      />
      <AboutProofStrip />
      <AboutFounder />
      <AboutServices />
      <AboutSteps />
      <TeamSection />
      <AboutResults />
      <AboutCta />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
