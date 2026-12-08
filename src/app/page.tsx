import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import GrowthSystem from "@/components/GrowthSystem";
import ServicesFolders from "@/components/ServicesFolders";
import ClientStories from "@/components/ClientStories";
import WhyChooseCrowd from "@/components/WhyChooseCrowd";
import Faq from "@/components/Faq";
import ProjectsGallery from "@/components/ProjectsGallery";
import BuiltToMake from "@/components/BuiltToMake";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar />
      <Hero />
      <About />
      <GrowthSystem />
      <ClientStories />
      <ProjectsGallery />
      <ServicesFolders />
      {/* Solutions and Why read as one dark block, with a running green line between them */}
      <div aria-hidden className="relative z-[1] -my-px bg-black px-6 md:px-10 lg:px-[100px]">
        <div className="flow-divider">
          <div className="flow-line" />
        </div>
      </div>
      <WhyChooseCrowd joined />
      <Faq />
      <BuiltToMake />
      <Footer />
    </main>
  );
}
