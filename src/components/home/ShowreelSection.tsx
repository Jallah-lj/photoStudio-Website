'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, Film, Sparkles, Volume2 } from 'lucide-react';
import { VideoPlayerModal } from '@/components/ui/VideoPlayerModal';

export function ShowreelSection() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section className="py-24 sm:py-32 bg-[#0B0B0B] text-[#FAF9F6] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Headline */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
            <Film className="w-3.5 h-3.5" />
            <span>4K Anamorphic Cinema</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#FAF9F6] tracking-tight font-normal">
            “Every frame has a heartbeat.”
          </h2>
          <p className="text-xs sm:text-sm text-[#A7A096] font-light max-w-lg mx-auto">
            Experience our 2026 cinematographic reel featuring ARRI Alexa footage from destination weddings and cultural expeditions.
          </p>
        </div>

        {/* Video Thumbnail Stage with Custom Play Button */}
        <div
          onClick={() => setVideoModalOpen(true)}
          className="relative w-full aspect-[16/9] max-h-[600px] bg-black overflow-hidden border border-white/15 shadow-2xl group cursor-pointer"
        >
          <Image
            src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2000&q=85"
            alt="Homie Studio Cinematic Reel"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-1000 brightness-75 group-hover:brightness-90"
          />

          {/* Letterbox & Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

          {/* Centered Pulsing Play Button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-[#C6A66B]/30 animate-ping" />
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#C6A66B] text-[#0B0B0B] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FAF9F6] transition-all duration-300 shadow-2xl">
                <Play className="w-8 h-8 sm:w-10 sm:h-10 ml-1.5 text-[#0B0B0B]" fill="#0B0B0B" />
              </div>
            </div>
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors drop-shadow-md">
              Play Showreel (5:20)
            </span>
          </div>

          {/* Bottom Technical Strip */}
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-[#A7A096] z-10">
            <span className="font-mono text-[11px] text-[#FAF9F6] bg-black/60 px-3 py-1 border border-white/10 backdrop-blur-md">
              Shot on ARRI Alexa 35 & Cooke Anamorphic Master Primes
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-[#C6A66B] font-mono text-[11px] bg-black/60 px-3 py-1 border border-white/10 backdrop-blur-md">
              <Volume2 className="w-3.5 h-3.5" />
              <span>Spatial Acoustic Mix</span>
            </span>
          </div>
        </div>
      </div>

      {/* Video Lightbox Player */}
      <VideoPlayerModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
      />
    </section>
  );
}
