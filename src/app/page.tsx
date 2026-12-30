"use client";

import BrandNav from "@/components/brand/BrandNav";
import BrandFooter from "@/components/brand/BrandFooter";
import { SkipLink } from "@/components/brand/SkipLink";
import HeroSection from "@/components/sections/hero";
import PassportSections from "@/components/sections/passport";

export default function Home() {
  return (
    <div className="onrepeat min-h-screen bg-white text-[var(--rb-ink)]">
      <SkipLink />
      <BrandNav />

      <main id="main">
        <HeroSection />

        {/* Pasaporte Sellado: the approved comp carries the home chapters now.
            Hero and footer stay exactly as they were. */}
        <PassportSections />
      </main>

      <BrandFooter />
    </div>
  );
}
