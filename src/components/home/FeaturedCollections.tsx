'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';

export function FeaturedCollections() {
  const { formatPrice } = useCurrency();

  const collections = [
    {
      title: 'Fine Art Prints',
      tagline: 'Museum Cotton Rag & Archival Pigments',
      description: 'Hand-pulled prints on 308gsm Hahnemühle cotton rag, numbered editions with certificates of authenticity.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85',
      startingPrice: 85,
      href: '/shop?category=fine-art-prints',
      cta: 'Explore Prints',
    },
    {
      title: 'Portrait Collections',
      tagline: 'Studio Daylight & Personal Poise',
      description: 'Intimate editorial sessions designed for artists, authors, founders, and private individuals.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
      startingPrice: 250,
      href: '/services/portrait',
      cta: 'View Packages',
    },
    {
      title: 'Wedding Stories',
      tagline: 'Destination & Bespoke Celebrations',
      description: 'Documentary photojournalism blended with editorial lyricism across Europe, Africa, and the Mediterranean.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      startingPrice: 1850,
      href: '/services/wedding',
      cta: 'Explore Weddings',
    },
    {
      title: 'Limited Editions',
      tagline: 'Hand-Signed & Numbered Series',
      description: 'Strictly capped print runs with bespoke European white oak framing and anti-reflective UV glass.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
      startingPrice: 165,
      href: '/shop?category=framed-photography',
      cta: 'View Editions',
    },
    {
      title: 'Digital Photography',
      tagline: 'High-Res 100MP Master Vault',
      description: 'Direct instant digital downloads with full personal and commercial print reproduction licenses.',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
      startingPrice: 180,
      href: '/shop?category=digital-collections',
      cta: 'Explore Digital',
    },
    {
      title: 'Cinematic Films',
      tagline: '4K Anamorphic & Spatial Sound',
      description: 'Motion pictures filmed on ARRI Alexa and RED cinema systems with custom acoustic audio scoring.',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85',
      startingPrice: 950,
      href: '/services/video',
      cta: 'Discover Cinema',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#0E0E0E] text-[#FAF9F6] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            Curated Disciplines
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6] tracking-tight font-normal">
            Featured Collections
          </h2>
          <p className="text-sm text-[#A7A096] font-light">
            Every collection is produced according to rigorous gallery standards and archival craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((col, idx) => (
            <div
              key={idx}
              className="bg-[#141414] border border-white/10 overflow-hidden flex flex-col group hover:border-[#C6A66B]/40 transition-all duration-300 shadow-xl"
            >
              {/* Photo Banner */}
              <div className="relative w-full h-64 overflow-hidden bg-black">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                />
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-2.5 py-1 text-[11px] font-serif text-[#C6A66B] border border-white/10">
                  from {formatPrice(col.startingPrice)}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#A7A096] font-mono">
                    {col.tagline}
                  </span>
                  <h3 className="font-serif text-xl text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors font-medium">
                    {col.title}
                  </h3>
                  <p className="text-xs text-[#A7A096] leading-relaxed font-light">
                    {col.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <Link
                    href={col.href}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A66B] group-hover:text-[#FAF9F6] font-semibold transition-colors"
                  >
                    <span>{col.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
