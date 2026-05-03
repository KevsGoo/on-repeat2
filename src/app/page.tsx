"use client"

import Header from "@/components/sections/header";
import HeroSection from "@/components/sections/hero";
import IntroText from "@/components/sections/intro-text";
import MusicHighlightsCarousel from "@/components/sections/intern-highlights-carousel";
import DoMoreIntro from "@/components/sections/do-more-intro";
import ExperiencePillars from "@/components/sections/experience-pillars";
import FAQAccordion from "@/components/sections/faq-accordion";
import ConnectCollaborateSection from "@/components/sections/connect-collaborate-section";
import HomeMagazinesSection from "@/components/sections/home-magazines-section";
import Footer from "@/components/sections/footer";
import { SocialMediaSection } from "@/components/sections/social-media";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      
        <div className="relative z-10">
          <IntroText />
          <MusicHighlightsCarousel />
          <HomeMagazinesSection />
          <DoMoreIntro />
          <ExperiencePillars />
          <ConnectCollaborateSection />
          <SocialMediaSection />
          <Footer />
        </div>
    </main>
  );
}
