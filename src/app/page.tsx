import Navbar from "@/components/Navbar";
// The first hero (black with the green glow) is kept. The second one is on trial: swap back by restoring <Hero />
// import Hero from "@/components/Hero";
import HeroTwo from "@/components/HeroTwo";
import About from "@/components/About";
import WhoWeWorkWith from "@/components/WhoWeWorkWith";
import GrowthSystem from "@/components/GrowthSystem";
// Secondary for now: the older service areas as folders, with their mascot guide
// import ServicesFolders from "@/components/ServicesFolders";
import HomeServices from "@/components/HomeServices";
import ClientStories from "@/components/ClientStories";
import WhyChooseCrowd from "@/components/WhyChooseCrowd";
import Faq from "@/components/Faq";
import { HOME_FAQ } from "@/data/faq";
import ProjectsGallery from "@/components/ProjectsGallery";
// The earlier closing section (AI Growth System and the Growth Plan in two blocks) is kept in BuiltToMake.tsx
// import BuiltToMake from "@/components/BuiltToMake";
import StartCTA from "@/components/StartCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar />
      {/* <Hero /> */}
      <HeroTwo />
      <About />
      <WhoWeWorkWith />
      <GrowthSystem />
      <ClientStories />
      <ProjectsGallery />
      {/* <ServicesFolders /> */}
      <HomeServices />
      {/* Services and Why read as one dark block: plain black between them, no line */}
      <div aria-hidden className="relative z-[1] -my-px h-[30px] bg-black" />
      <WhyChooseCrowd joined />
      {/* Five questions here; all of them on Resources */}
      <Faq items={HOME_FAQ} more={{ href: "/resources#faq", label: "See all questions" }} />
      {/* <BuiltToMake /> */}
      <StartCTA />
      <Footer />
    </main>
  );
}
