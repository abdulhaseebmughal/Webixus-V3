import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CoreValue from "@/components/CoreValue";
import Services from "@/components/Services";
import ClientStories from "@/components/ClientStories";
import WhyChoose from "@/components/WhyChoose";
import Faq from "@/components/Faq";
import Work from "@/components/Work";
import BuiltToMake from "@/components/BuiltToMake";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar />
      <Hero />
      <About />
      <CoreValue />
      <Services />
      <ClientStories />
      <WhyChoose />
      <Faq />
      <Work />
      <BuiltToMake />
      <Footer />
    </main>
  );
}
