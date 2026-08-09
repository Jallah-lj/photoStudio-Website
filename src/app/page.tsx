'use client';

import React from 'react';
import { CinematicHero } from '@/components/home/CinematicHero';
import { EditorialIntro } from '@/components/home/EditorialIntro';
import { FeaturedWork } from '@/components/home/FeaturedWork';
import { FeaturedCollections } from '@/components/home/FeaturedCollections';
import { ShowreelSection } from '@/components/home/ShowreelSection';
import { ShopFeatured } from '@/components/home/ShopFeatured';
import { StudioExperience } from '@/components/home/StudioExperience';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { JournalPreview } from '@/components/home/JournalPreview';
import { FinalCTA } from '@/components/home/FinalCTA';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[#0B0B0B] text-[#FAF9F6]">
      {/* 1. Cinematic Full-Viewport Hero */}
      <CinematicHero />

      {/* 2. Editorial Split Introduction */}
      <EditorialIntro />

      {/* 3. Featured Work / Asymmetric Gallery */}
      <FeaturedWork />

      {/* 4. Featured Collections */}
      <FeaturedCollections />

      {/* 5. Immersive Showreel & Video Section */}
      <ShowreelSection />

      {/* 6. Shop Featured Products */}
      <ShopFeatured />

      {/* 7. Studio Experience / Process Roadmap */}
      <StudioExperience />

      {/* 8. Editorial Testimonials */}
      <TestimonialsSection />

      {/* 9. Journal & Behind The Scenes */}
      <JournalPreview />

      {/* 10. Final Full-Bleed CTA */}
      <FinalCTA />
    </div>
  );
}
