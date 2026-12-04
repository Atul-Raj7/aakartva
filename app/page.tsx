"use client";

import { WordsPreloader } from "@/components/ui/words-preloader";
import { AakartvaLogo } from "@/components/aakartva-logo";
import { NoiseOverlay } from "@/components/blueprint/noise-overlay";
import { Navbar } from "@/components/blueprint/navbar";
import { HeroVideo } from "@/components/blueprint/hero-video";
import { HeroBlueprint } from "@/components/blueprint/hero-blueprint";
import { ServicesSection } from "@/components/blueprint/services-section";
import { CtaSection } from "@/components/blueprint/cta-section";
import { Footer } from "@/components/blueprint/footer";

export default function Home() {
  return (
    <div className="relative min-h-dvh w-full bg-surface text-ink selection:bg-brand-accent selection:text-white overflow-x-hidden">
      {/* Words preloader component (Skiper8 recreation) */}
      <WordsPreloader className="font-syne" />

      {/* Subtle grain overlay */}
      <NoiseOverlay />

      {/* Fixed Top Navigation with Book a Call CTA */}
      <Navbar />

      {/* Hero Section — AAKARTVA Logo untouched (font-syne, size, white) over rotating video */}
      <header className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pt-16 text-center">
        <HeroVideo />
        <div className="relative z-10">
          <AakartvaLogo />
        </div>
      </header>

      {/* Homepage Content */}
      <main className="relative z-10 mx-auto w-full max-w-7xl flex-grow px-6">
        {/* <HeroBlueprint /> */}
        <ServicesSection />
        <CtaSection />
      </main>

      {/* Footer with Restored CrowdCanvas */}
      <Footer iconClassName="h-6 w-6" />
    </div>
  );
}
