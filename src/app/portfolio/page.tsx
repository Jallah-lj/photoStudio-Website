'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Filter, Grid, LayoutGrid, Columns, Film, ArrowUpRight, Camera, ShoppingBag } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '@/data/portfolio';
import { Lightbox } from '@/components/ui/Lightbox';
import { Category } from '@/types';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [layoutMode, setLayoutMode] = useState<'masonry' | 'grid' | 'two-col'>('masonry');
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
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setActiveLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title & Editorial Header */}
        <div className="max-w-3xl mb-12 space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            Visual Archive • 2024 — 2026
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#FAF9F6] tracking-tight font-normal">
            Immersive Portfolio
          </h1>
          <p className="text-sm sm:text-base text-[#A7A096] font-light leading-relaxed">
            Every photograph is an authentic encounter between natural light, quiet vulnerability, and medium format glass. Click any piece to inspect technical camera data, color palettes, and print availability.
          </p>
        </div>

        {/* Filter Bar & Layout Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 mb-8 border-y border-white/10">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 text-xs scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 uppercase tracking-[0.2em] transition-all whitespace-nowrap text-[10px] sm:text-[11px] rounded-full ${
                  activeCategory === cat
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold'
                    : 'text-[#A7A096] hover:text-[#FAF9F6] hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Layout Mode Switcher */}
          <div className="flex items-center gap-2 text-xs text-[#A7A096]">
            <span className="hidden sm:inline uppercase tracking-widest text-[10px]">Layout:</span>
            <button
              onClick={() => setLayoutMode('masonry')}
              className={`p-1.5 rounded-sm transition-colors ${
                layoutMode === 'masonry' ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'hover:bg-white/5 text-[#A7A096]'
              }`}
              title="Editorial Masonry"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayoutMode('grid')}
              className={`p-1.5 rounded-sm transition-colors ${
                layoutMode === 'grid' ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'hover:bg-white/5 text-[#A7A096]'
              }`}
              title="Uniform 3-Column"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayoutMode('two-col')}
              className={`p-1.5 rounded-sm transition-colors ${
                layoutMode === 'two-col' ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'hover:bg-white/5 text-[#A7A096]'
              }`}
              title="High-Impact 2-Column"
            >
              <Columns className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div
          className={
            layoutMode === 'two-col'
              ? 'grid grid-cols-1 md:grid-cols-2 gap-8'
              : layoutMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6'
          }
        >
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="relative bg-[#141414] overflow-hidden border border-white/10 group cursor-pointer break-inside-avoid shadow-xl"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  layoutMode === 'two-col'
                    ? 'h-[480px] sm:h-[600px]'
                    : layoutMode === 'grid'
                    ? 'h-[420px]'
                    : item.aspect === 'landscape'
                    ? 'h-64'
                    : item.aspect === 'square'
                    ? 'h-80'
                    : 'h-[480px]'
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 bg-black/70 backdrop-blur-md text-[9px] uppercase tracking-widest text-[#C6A66B] border border-white/10 font-mono">
                    {item.category}
                  </span>
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-0 inset-x-0 p-5 z-10 flex flex-col justify-end">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#A7A096] font-mono">
                    {item.location}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors mt-0.5 font-medium">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-white/10 text-[10px] text-[#A7A096]">
                    <span className="font-mono">{item.camera}</span>
                    <span className="text-[#C6A66B] flex items-center gap-1 uppercase tracking-wider">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        items={filteredItems}
        currentIndex={activeLightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setActiveLightboxIndex(idx)}
      />
    </div>
  );
}
