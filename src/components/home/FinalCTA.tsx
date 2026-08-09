'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ShoppingBag, ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="relative py-32 sm:py-40 bg-black text-[#FAF9F6] overflow-hidden">
      {/* Background full-bleed cinematic photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=85"
          alt="Homie Studio Master Finale"
          fill
          className="object-cover object-center brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <span className="inline-block px-3 py-1 bg-black/60 border border-white/20 backdrop-blur-md text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold font-mono">
          HOMIE IMAGE STUDIO
        </span>

        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#FAF9F6] tracking-tight leading-[1.1] font-normal">
          “Your story deserves more than a snapshot.”
        </h2>

        <p className="font-sans text-sm sm:text-base md:text-lg text-[#F4F0E8]/80 font-light max-w-xl mx-auto leading-relaxed">
          Whether documenting your destination wedding, a milestone family portrait, or commissioning an archival print for your home—we are ready to frame your legacy.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/book"
            className="w-full sm:w-auto px-8 py-4 bg-[#C6A66B] text-[#0B0B0B] font-sans text-xs uppercase tracking-[0.25em] font-semibold hover:bg-[#FAF9F6] transition-all duration-300 shadow-2xl flex items-center justify-center gap-2 group"
          >
            <Calendar className="w-4 h-4 text-[#0B0B0B] group-hover:scale-110 transition-transform" />
            <span>Book Your Session</span>
          </Link>

          <Link
            href="/shop"
            className="w-full sm:w-auto px-8 py-4 border border-[#FAF9F6]/30 bg-black/40 backdrop-blur-md text-[#FAF9F6] font-sans text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#FAF9F6] hover:text-[#0B0B0B] transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <ShoppingBag className="w-4 h-4 text-[#C6A66B] group-hover:text-[#0B0B0B] transition-colors" />
            <span>Shop Prints</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
