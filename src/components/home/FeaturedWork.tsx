'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Camera, Filter } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '@/data/portfolio';
import { Lightbox } from '@/components/ui/Lightbox';
import { Category } from '@/types';

export function FeaturedWork() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(0);

  const categories: Category[] = [
    'All',
    'Portrait',
    'Wedding',
    'Couples',
    'Family',
    'Fashion',
    'Events',
    'Commercial',
    'Video',
  ];

  const filteredItems = activeCategory === 'All'
    ? PORTFOLIO_ITEMS.slice(0, 9)
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const openLightboxFor = (itemSlug: string) => {
    const idx = PORTFOLIO_ITEMS.findIndex((p) => p.slug === itemSlug);
    if (idx !== -1) {
      setActiveLightboxIndex(idx);
      setLightboxOpen(true);
    }
  };

  return (
    <section id="featured-work" className="py-24 sm:py-32 bg-[#0B0B0B] text-[#FAF9F6] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
              Selected Works • 2024 — 2026
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6] tracking-tight font-normal mt-2">
              Featured Portfolio
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C6A66B] hover:text-[#FAF9F6] font-semibold transition-colors group"
          >
            <span>View Full Archive ({PORTFOLIO_ITEMS.length} Works)</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-white/10 text-xs scrollbar-none">
          <Filter className="w-3.5 h-3.5 text-[#C6A66B] shrink-0 mr-2" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 uppercase tracking-[0.2em] transition-all whitespace-nowrap text-[11px] rounded-full ${
                activeCategory === cat
                  ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold shadow-md'
                  : 'text-[#A7A096] hover:text-[#FAF9F6] hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Gallery Grid Composition */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredItems.map((item, index) => {
            // Asymmetric col spans for editorial variety
            let colSpan = 'md:col-span-4';
            let heightClass = 'h-[440px]';
            if (index === 0) {
              colSpan = 'md:col-span-8';
              heightClass = 'h-[520px]';
            } else if (index === 1) {
              colSpan = 'md:col-span-4';
              heightClass = 'h-[520px]';
            } else if (index === 2 || index === 3) {
              colSpan = 'md:col-span-6';
              heightClass = 'h-[480px]';
            }

            return (
              <div
                key={item.id}
                onClick={() => openLightboxFor(item.slug)}
                className={`relative ${colSpan} ${heightClass} bg-[#141414] overflow-hidden border border-white/10 group cursor-pointer`}
              >
                {/* Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                />

                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Top Discipline Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md text-[10px] uppercase tracking-widest text-[#C6A66B] border border-white/10 font-mono">
                    {item.category}
                  </span>
                </div>

                {/* Bottom Title & Reveal Content */}
                <div className="absolute bottom-0 inset-x-0 p-6 z-10 flex flex-col justify-end transform transition-transform duration-300">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#A7A096]">
                      {item.location} • {item.year}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[11px] text-[#A7A096] font-mono">{item.camera}</span>
                    <span className="text-[11px] uppercase tracking-widest text-[#C6A66B] flex items-center gap-1">
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Global Fullscreen Lightbox */}
      <Lightbox
        items={PORTFOLIO_ITEMS}
        currentIndex={activeLightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setActiveLightboxIndex(idx)}
      />
    </section>
  );
}
