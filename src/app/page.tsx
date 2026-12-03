import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CoreValue from "@/components/CoreValue";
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
      <CoreValue />
      <ServicesFolders />
      <ClientStories />
      <WhyChooseCrowd />
      <Faq />
      <ProjectsGallery />
      <BuiltToMake />
      <Footer />
    </main>
  );
}
