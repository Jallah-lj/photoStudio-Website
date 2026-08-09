'use client';

import React from 'react';
import Image from 'next/image';
import { Star, Quote, MapPin } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';

export function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#0E0E0E] text-[#FAF9F6] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            Collector & Client Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6] tracking-tight font-normal">
            Enduring Impressions
          </h2>
          <p className="text-sm text-[#A7A096] font-light">
            Read unvarnished words from clients who entrusted their weddings, portraits, and private gallery commissions to our studio.
          </p>
        </div>

        {/* Editorial Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-[#141414] border border-white/10 p-8 flex flex-col justify-between space-y-6 shadow-xl relative group hover:border-[#C6A66B]/40 transition-colors duration-300"
            >
              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-[#C6A66B]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C6A66B]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-serif text-base sm:text-lg text-[#FAF9F6] leading-relaxed italic">
                  “{item.quote}”
                </p>

                {/* Photographer Note */}
                <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-[#A7A096]">
                  <span>Studio Note: </span>
                  <span className="text-[#C6A66B]">{item.photographerNote}</span>
                </div>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/20 shrink-0 bg-black">
                  <Image src={item.image} alt={item.client} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-serif text-sm text-[#FAF9F6] font-semibold">{item.client}</h4>
                  <p className="text-xs text-[#A7A096]">{item.partner} • {item.location}</p>
                  <span className="text-[10px] uppercase tracking-wider text-[#C6A66B] font-mono">{item.sessionType}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
