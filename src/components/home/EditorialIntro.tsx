'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Sparkles, ArrowRight } from 'lucide-react';

export function EditorialIntro() {
  return (
    <section id="intro" className="py-24 sm:py-32 bg-[#0E0E0E] text-[#FAF9F6] border-b border-[#FAF9F6]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tag */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#C6A66B] font-semibold mb-6">
          <Sparkles className="w-4 h-4" />
          <span>The Homie Philosophy</span>
        </div>

        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Large Statement */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#FAF9F6] tracking-tight leading-[1.15] font-normal">
              “We don’t just take pictures. We preserve personalities, relationships, celebrations and stories.”
            </h2>

            <div className="space-y-4 text-[#A7A096] text-sm sm:text-base font-light leading-relaxed max-w-2xl">
              <p>
                Founded on the conviction that real emotion cannot be staged, Homie Image Studio merges European editorial rigor with intimate human storytelling.
              </p>
              <p>
                From medium-format portraits sculpted by natural northern skylight to 3-day destination wedding weekends documented on 35mm analog film, our imagery resists sterile trends in favor of enduring heirloom beauty.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C6A66B] hover:text-[#FAF9F6] font-semibold transition-colors group"
              >
                <span>Read Studio Origin & Philosophy</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Layered Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] bg-[#1a1a1a] overflow-hidden border border-white/15 shadow-2xl group">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85"
                alt="Studio Chiaroscuro Portrait"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A66B] font-mono">
                  ARCHIVAL MASTER STUDY
                </span>
                <p className="font-serif text-lg text-[#FAF9F6] mt-0.5">
                  Natural Daylight Loft • Hasselblad H6D
                </p>
              </div>
            </div>

            {/* Overlapping Floating Detail Card */}
            <div className="absolute -bottom-8 -left-6 sm:-left-8 bg-[#141414]/95 border border-[#C6A66B]/30 p-4 sm:p-5 backdrop-blur-xl shadow-2xl max-w-[240px] hidden sm:block">
              <div className="flex items-center gap-2 text-xs text-[#C6A66B] font-mono">
                <Award className="w-4 h-4" />
                <span>Kinfolk Editorial Pick</span>
              </div>
              <p className="text-[11px] text-[#A7A096] mt-1.5 leading-snug">
                “A masterclass in organic light and quiet vulnerability.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
