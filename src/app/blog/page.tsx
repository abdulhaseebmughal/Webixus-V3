import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import BlogList from "@/components/BlogList";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Blog | Webixus",
  description:
    "Expert insights, practical strategies, and fresh perspectives on branding, web design, AI, and digital marketing.",
};

export default function BlogPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Blog" />
      <InnerHero
        title="Ideas That Move Your Business Forward."
        text="Explore expert insights, practical strategies, and fresh perspectives on branding, web design, AI, and digital marketing to help your business grow."
      />
      <BlogList />
      <Faq />
      <Footer email="abdulhaseebmughal2006@gmail.com" logo="full" />
    </main>
  );
}
