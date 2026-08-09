'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Calendar, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { useCurrency } from '@/context/CurrencyContext';

export default function ServicesPage() {
  const { formatPrice } = useCurrency();

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Title Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            Photography & Video Commissions
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#FAF9F6] tracking-tight font-normal">
            Studio Services
          </h1>
          <p className="text-sm sm:text-base text-[#A7A096] font-light leading-relaxed">
            From intimate natural light studio portraits to 3-day European destination wedding celebrations and 4K anamorphic brand cinema. Every commission is treated as a bespoke visual legacy.
          </p>
        </div>

        {/* Services List Grid */}
        <div className="space-y-16">
          {SERVICES.map((srv, index) => (
            <div
              key={srv.id}
              className="bg-[#121212] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-2xl group hover:border-[#C6A66B]/50 transition-all duration-300"
            >
              {/* Photo Showcase (Alternating left/right on desktop) */}
              <div
                className={`lg:col-span-6 relative min-h-[380px] lg:min-h-[480px] bg-black overflow-hidden ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <Image
                  src={srv.coverImage}
                  alt={srv.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-black/70 backdrop-blur-md text-[10px] uppercase font-mono tracking-widest text-[#C6A66B] border border-white/10">
                    {srv.tag}
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-serif text-sm sm:text-base text-[#FAF9F6] italic">
                    {srv.heroQuote}
                  </p>
                </div>
              </div>

              {/* Service Details & Tier Packages Overview */}
              <div
                className={`lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#A7A096] font-mono">
                      {srv.subtitle}
                    </span>
                    <span className="font-serif text-base text-[#C6A66B] font-semibold">
                      from {formatPrice(srv.startingPrice)}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6] font-normal">
                    {srv.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
                    {srv.description}
                  </p>

                  {/* Highlights from Packages */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[10px] uppercase tracking-wider text-[#FAF9F6] font-mono block">
                      Available Package Tiers ({srv.packages.length}):
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {srv.packages.map((pkg) => (
                        <div
                          key={pkg.id}
                          className="p-3 bg-[#181818] border border-white/5 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[#FAF9F6] font-serif">{pkg.name}</span>
                            <span className="text-[#C6A66B] font-mono">{formatPrice(pkg.price)}</span>
                          </div>
                          <p className="text-[10px] text-[#A7A096] truncate">{pkg.duration} • {pkg.deliverables}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    href={`/services/${srv.slug}`}
                    className="flex-1 py-3 bg-white/10 hover:bg-[#FAF9F6] hover:text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-medium transition-colors text-center"
                  >
                    View In-Depth Packages & FAQs
                  </Link>

                  <Link
                    href={`/book?service=${srv.slug}`}
                    className="py-3 px-6 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#0B0B0B]" />
                    <span>Book Session</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
