'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export function StudioExperience() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Connect & Vision Inquiry',
      desc: 'We begin with a personalized creative discovery call or questionnaire to decode your aesthetic expectations, wardrobe styling, lighting mood, and emotional goals.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85',
      tagline: 'Discovery & Consultation',
    },
    {
      num: '02',
      title: 'Create & Direction Plan',
      desc: 'We curate bespoke moodboards, scout natural daylight angles or architectural locations, and establish an unhurried shoot timeline with our styling team.',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85',
      tagline: 'Art Direction & Styling',
    },
    {
      num: '03',
      title: 'Capture with Poise',
      desc: 'On shoot day, we create a calm, music-filled atmosphere. Gentle guidance replaces rigid poses, capturing your natural vulnerability, laughter, and aura.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
      tagline: 'Shoot Day & Analog Grain',
    },
    {
      num: '04',
      title: 'Deliver & Archival Craft',
      desc: 'Every photograph is individually master-graded by hand. High-res digital files are delivered to your private 4K vault alongside hand-signed Hahnemühle prints.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      tagline: 'Color Grading & Museum Prints',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#0B0B0B] text-[#FAF9F6] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            The Studio Experience
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6] tracking-tight font-normal">
            How We Craft Your Heirlooms
          </h2>
          <p className="text-sm text-[#A7A096] font-light">
            A seamless four-stage process designed to put you at total ease from inquiry to final museum delivery.
          </p>
        </div>

        {/* Interactive Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Step selectors */}
          <div className="lg:col-span-6 space-y-4">
            {steps.map((s, idx) => (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-6 border transition-all duration-300 cursor-pointer ${
                  activeStep === idx
                    ? 'border-[#C6A66B] bg-[#141414] shadow-2xl'
                    : 'border-white/5 bg-[#0e0e0e] hover:border-white/20'
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`font-serif text-2xl font-bold transition-colors ${
                      activeStep === idx ? 'text-[#C6A66B]' : 'text-[#A7A096]'
                    }`}
                  >
                    {s.num}
                  </span>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A66B] font-mono">
                      {s.tagline}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl text-[#FAF9F6]">
                      {s.title}
                    </h3>
                    <p className="text-xs text-[#A7A096] leading-relaxed pt-1 font-light">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Matched Photography stage */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/5] bg-black overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src={steps[activeStep].image}
                alt={steps[activeStep].title}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs">
                <span className="font-serif text-lg text-[#FAF9F6]">
                  {steps[activeStep].title}
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A66B] font-mono">
                  STAGE {steps[activeStep].num}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
