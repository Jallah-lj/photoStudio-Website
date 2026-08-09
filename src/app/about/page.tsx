'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Camera, ShieldCheck, Sparkles, MapPin, ArrowRight, Heart } from 'lucide-react';

export default function AboutPage() {
  const publications = [
    'Vogue Living',
    'Kinfolk Gallery Issue',
    'Architectural Digest',
    'Cereal Magazine',
    'Harper’s Bazaar Weddings',
    'West African Arts Salon',
  ];

  const milestones = [
    { year: '2014', title: 'Studio Inception', desc: 'Founded as an independent analog laboratory dedicated to medium-format documentary art and coastal light.' },
    { year: '2018', title: 'The Sinkor Loft Opened', desc: 'Inauguration of our 1,400 sq ft natural northern skylight studio on 14th Street & Tubman Blvd, Sinkor, Monrovia.' },
    { year: '2022', title: 'Robertsport Coastal Atelier', desc: 'Establishment of our oceanfront sanctuary in Grand Cape Mount for destination weddings and surf retreats.' },
    { year: '2025', title: '100-Year Archival Guarantee', desc: 'Full certification with Hahnemühle FineArt and Epson UltraChrome PRO mineral pigment standards.' },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            Origin & Artistic Vision • Monrovia, Liberia
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#FAF9F6] tracking-tight font-normal">
            Homie Image Studio
          </h1>
          <p className="font-serif text-lg sm:text-2xl text-[#F4F0E8] italic leading-relaxed">
            “We don’t simply take photographs—we turn moments into art.”
          </p>
        </div>

        {/* Hero Split Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-sm text-[#A7A096] font-light leading-relaxed">
            <p className="text-base text-[#FAF9F6] font-serif">
              In a culture that produces trillions of disposable phone selfies every year, Homie Image Studio was founded in Monrovia, Liberia, with the opposing obsession: permanence.
            </p>
            <p>
              We believe a portrait should not merely be a record of what someone wore on a Tuesday afternoon. It should be a window into their intellect, vulnerability, laughter, and cultural heritage.
            </p>
            <p>
              By combining slow medium-format camera bodies (Hasselblad H6D-100c, Phase One, Leica M11) with unhurried natural northern skylight in Sinkor and the Atlantic golden hour in Robertsport, we create visual heirlooms designed to hang on your wall for 100 years.
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] bg-black overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85"
                alt="Studio Principal Artist Portrait"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#C6A66B]">
                  Lead Visual Artist & Founder
                </span>
                <p className="font-serif text-xl text-[#FAF9F6]">Homie Studio Art Directors • Monrovia</p>
              </div>
            </div>
          </div>
        </div>

        {/* Creative Philosophy Pillars */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
              Foundational Principles
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6]">Our Core Pillars</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#141414] border border-white/10 p-8 space-y-4 shadow-xl">
              <span className="font-serif text-3xl text-[#C6A66B] font-bold">01</span>
              <h3 className="font-serif text-xl text-[#FAF9F6]">Authenticity Over Perfection</h3>
              <p className="text-xs text-[#A7A096] leading-relaxed font-light">
                We refuse sterile plastic skin blurring and synthetic digital filtering. We honor the delicate laugh lines, traditional Liberian textiles, and the natural grain of real film emulsion.
              </p>
            </div>

            <div className="bg-[#141414] border border-white/10 p-8 space-y-4 shadow-xl">
              <span className="font-serif text-3xl text-[#C6A66B] font-bold">02</span>
              <h3 className="font-serif text-xl text-[#FAF9F6]">Light as Emotion</h3>
              <p className="text-xs text-[#A7A096] leading-relaxed font-light">
                We study the natural arc of the sun over the Atlantic. Rather than blasting harsh strobe boxes, we sculpt shadows with black wool flags to create timeless chiaroscuro.
              </p>
            </div>

            <div className="bg-[#141414] border border-white/10 p-8 space-y-4 shadow-xl">
              <span className="font-serif text-3xl text-[#C6A66B] font-bold">03</span>
              <h3 className="font-serif text-xl text-[#FAF9F6]">Archival Craftsmanship</h3>
              <p className="text-xs text-[#A7A096] leading-relaxed font-light">
                Every print dispatched from our darkroom is created with 12-color mineral pigment inks on 100% cotton rag paper, sealed with European white oak and museum UV glass.
              </p>
            </div>
          </div>
        </div>

        {/* Studio Spaces Tour */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
              The Ateliers
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6]">Studio Spaces</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#141414] border border-white/10 overflow-hidden group">
              <div className="relative h-64 bg-black overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"
                  alt="The Sinkor Daylight Loft"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 space-y-2">
                <h4 className="font-serif text-lg text-[#FAF9F6]">The Sinkor Daylight Loft</h4>
                <p className="text-xs text-[#A7A096] font-light">
                  1,400 sq ft on 14th Street with northern skylights, polished concrete, and raw linen backdrops.
                </p>
              </div>
            </div>

            <div className="bg-[#141414] border border-white/10 overflow-hidden group">
              <div className="relative h-64 bg-black overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=85"
                  alt="The Pigment Darkroom"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 space-y-2">
                <h4 className="font-serif text-lg text-[#FAF9F6]">The Pigment Darkroom</h4>
                <p className="text-xs text-[#A7A096] font-light">
                  Calibrated color science stations and large-format Epson PRO printers for museum cotton rag production.
                </p>
              </div>
            </div>

            <div className="bg-[#141414] border border-white/10 overflow-hidden group">
              <div className="relative h-64 bg-black overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85"
                  alt="The Robertsport Coastal Suite"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 space-y-2">
                <h4 className="font-serif text-lg text-[#FAF9F6]">The Robertsport Coastal Suite</h4>
                <p className="text-xs text-[#A7A096] font-light">
                  An oceanfront sanctuary overlooking the Atlantic surf for intimate couples and wedding sessions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Timeline */}
        <div className="bg-[#141414] border border-white/10 p-8 sm:p-12 space-y-8 rounded-sm">
          <div className="space-y-2 border-b border-white/10 pb-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
              Heritage Milestones
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6]">A Decade of Visual Rigor</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m) => (
              <div key={m.year} className="space-y-2 border-l border-[#C6A66B]/50 pl-4">
                <span className="font-serif text-2xl text-[#C6A66B] font-bold">{m.year}</span>
                <h4 className="font-serif text-base text-[#FAF9F6]">{m.title}</h4>
                <p className="text-xs text-[#A7A096] font-light leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final Work Together CTA */}
        <div className="p-8 sm:p-12 bg-gradient-to-r from-[#141414] via-[#1a1a1a] to-[#141414] border border-[#C6A66B]/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6]">
              Commission a portrait or wedding story with us.
            </h3>
            <p className="text-xs text-[#A7A096] font-light">
              We accept a limited number of commissions each season in Monrovia and destination locations.
            </p>
          </div>

          <Link
            href="/book"
            className="px-8 py-4 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.25em] font-semibold hover:bg-[#FAF9F6] transition-colors shrink-0"
          >
            Inquire About Session
          </Link>
        </div>
      </div>
    </div>
  );
}
