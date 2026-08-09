'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ArrowRight, ArrowDown, Sparkles, Film, Volume2, VolumeX } from 'lucide-react';

interface HeroSlide {
  image: string;
  category: string;
  tagline: string;
  location: string;
  camera: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=2000&q=90',
    category: 'High-Fashion & Editorial',
    tagline: 'The Sculpture of Atlantic Golden Hour',
    location: 'Sinkor Atlantic Daylight Loft, Monrovia',
    camera: 'Hasselblad H6D-100c',
  },
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=90',
    category: 'Liberian & Destination Weddings',
    tagline: 'Robertsport Cape Mount Vows on 35mm',
    location: 'Robertsport Oceanfront, Grand Cape Mount',
    camera: 'Contax 645 + Kodak Portra',
  },
  {
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=2000&q=90',
    category: 'Couples & Intimate Romance',
    tagline: 'The Marshall Beach Solitude at Dawn',
    location: 'Marshall Coastal Sanctuary, Margibi County',
    camera: 'Hasselblad 503CW Analog',
  },
  {
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=2000&q=90',
    category: 'Generational Heritage',
    tagline: 'Three Generations of Matriarchal Poise',
    location: 'Homie Sinkor Loft, Monrovia',
    camera: 'Leica M11 Rangefinder',
  },
];

export function CinematicHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance hero slides slowly
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0B0B0B] text-[#FAF9F6]">
      {/* Background Image Stage with slow cinematic zoom animation */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((item, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-105 transition-transform duration-[8000ms]' : 'opacity-0 scale-100 pointer-events-none'
            }`}
          >
            <Image
              src={item.image}
              alt={item.tagline}
              fill
              priority={index === 0}
              className="object-cover object-center brightness-[0.75]"
            />
          </div>
        ))}

        {/* Film grain texture & radial vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-[#0B0B0B]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(11,11,11,0.6)_100%)]" />
      </div>

      {/* Top spacing placeholder for header */}
      <div className="pt-32" />

      {/* Main Hero Statement */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-12">
        <div className="max-w-3xl space-y-6">
          {/* Subtitle / Discipline Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/40 border border-[#FAF9F6]/15 backdrop-blur-md text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#C6A66B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A66B] animate-ping" />
            <span>HOMIE IMAGE STUDIO • {slide.category}</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] text-[#FAF9F6] font-normal drop-shadow-lg">
            Stories, Framed <span className="italic font-serif text-[#C6A66B]">Forever.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="font-sans text-base sm:text-lg md:text-xl text-[#F4F0E8]/90 font-light max-w-2xl leading-relaxed">
            Photography and films crafted to make moments live beyond the moment. Editorial portraiture in Sinkor, coastal destination weddings in Robertsport, and archival fine art prints.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link
              href="/book"
              className="px-8 py-4 bg-[#C6A66B] text-[#0B0B0B] font-sans text-xs uppercase tracking-[0.25em] font-semibold hover:bg-[#FAF9F6] transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group"
            >
              <Calendar className="w-4 h-4 text-[#0B0B0B] group-hover:scale-110 transition-transform" />
              <span>Book a Session</span>
            </Link>

            <Link
              href="/portfolio"
              className="px-8 py-4 border border-[#FAF9F6]/30 bg-black/30 backdrop-blur-md text-[#FAF9F6] font-sans text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#FAF9F6] hover:text-[#0B0B0B] transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4 text-[#C6A66B] group-hover:text-[#0B0B0B] group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Controls, Metadata Strip & Scroll Indicator */}
      <div className="relative z-10 border-t border-[#FAF9F6]/10 bg-[#0B0B0B]/70 backdrop-blur-md py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          {/* Slide Indicator Buttons */}
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className="group flex items-center gap-2 py-1 focus:outline-none"
              >
                <div
                  className={`h-0.5 transition-all duration-500 rounded-full ${
                    idx === currentSlide ? 'w-10 bg-[#C6A66B]' : 'w-4 bg-white/20 group-hover:bg-white/50'
                  }`}
                />
                <span
                  className={`text-[10px] uppercase font-mono transition-colors hidden sm:inline ${
                    idx === currentSlide ? 'text-[#C6A66B]' : 'text-[#A7A096]'
                  }`}
                >
                  0{idx + 1}
                </span>
              </button>
            ))}
          </div>

          {/* Technical Camera & Location pill */}
          <div className="flex items-center gap-4 text-[#A7A096] text-[11px] font-mono">
            <span className="hidden md:inline">{slide.location}</span>
            <span className="hidden md:inline text-white/20">•</span>
            <span className="text-[#C6A66B]">{slide.camera}</span>
          </div>

          {/* Scroll to discover */}
          <a
            href="#intro"
            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#FAF9F6]/80 hover:text-[#C6A66B] transition-colors"
          >
            <span>Scroll to discover</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
