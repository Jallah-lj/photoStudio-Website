'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, Sparkles, Sliders, Layers, Film, ArrowRight, ShieldCheck } from 'lucide-react';

export default function CraftPage() {
  const [sliderPos, setSliderPos] = useState<number>(50);

  const cameras = [
    {
      name: 'Hasselblad H6D-100c',
      sensor: '100-Megapixel Medium Format (53.4 × 40.0mm)',
      role: 'Fine Art Archival Prints & Studio Heritage',
      description: 'Captures 16-bit color depth with 15 stops of dynamic range, rendering microscopic skin textures without synthetic digital noise.',
    },
    {
      name: 'Leica M11 & M10 Monochrom',
      sensor: '60MP Full-Frame Dual Gain Sensor',
      role: 'Discreet Destination Weddings & Haute Couture',
      description: 'Ultra-silent mechanical shutters and legendary Leica micro-contrast that melts backgrounds into pure watercolor bokeh.',
    },
    {
      name: 'Contax 645 + Kodak Portra 400',
      sensor: '120mm Analog Film Emulsion',
      role: 'Tuscan Weddings & Lake Kivu Romance',
      description: 'Hand-developed in artisanal chemistry to yield the creamy pastel tones, soft highlight roll-off, and tactile grain of true film.',
    },
    {
      name: 'ARRI Alexa 35 (Cinema System)',
      sensor: 'Super 35 4.6K LogC4',
      role: '4K Anamorphic Video & Brand Manifestos',
      description: 'The global standard in Hollywood feature cinematography, offering 17 stops of exposure latitude and film-like highlight handling.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header Title */}
        <div className="max-w-3xl space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
            Analog Chemistry & Digital Color Science
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#FAF9F6] tracking-tight font-normal">
            The Studio Craft
          </h1>
          <p className="text-sm sm:text-base text-[#A7A096] font-light leading-relaxed">
            Explore how we merge vintage medium format optics, analog Kodak Portra film grain, and 12-color mineral pigment printmaking to preserve your moments with museum-grade permanence.
          </p>
        </div>

        {/* Interactive Before / After Split Slider */}
        <div className="bg-[#141414] border border-white/10 p-6 sm:p-10 rounded-sm space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#C6A66B]">
                Interactive Grading Comparison
              </span>
              <h3 className="font-serif text-2xl text-[#FAF9F6]">
                Raw Digital Sensor vs Signature Homie Color Profile
              </h3>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono text-[#A7A096]">
              <span className="text-[#A7A096]">← Left: Raw Flat Capture</span>
              <span className="text-[#C6A66B]">Right: Master Hand-Graded →</span>
            </div>
          </div>

          {/* Draggable Split Container */}
          <div className="relative w-full aspect-[16/9] max-h-[560px] bg-black overflow-hidden select-none border border-white/10">
            {/* Base Image (Graded) */}
            <Image
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85"
              alt="Homie Master Color Graded"
              fill
              className="object-cover"
            />

            {/* Overlaid Image (Raw Monochrome / Flat) clipped by slider position */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <div className="relative w-full h-full">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85"
                  alt="Raw Flat Capture"
                  fill
                  className="object-cover grayscale brightness-90 contrast-75"
                />
              </div>
            </div>

            {/* Dividing Line & Handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-[#C6A66B] shadow-2xl pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#C6A66B] text-[#0B0B0B] flex items-center justify-center shadow-xl">
                <Sliders className="w-4 h-4" />
              </div>
            </div>

            {/* Hidden Input Range for Dragging */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full"
            />
          </div>

          <p className="text-xs text-[#A7A096] italic text-center font-serif">
            Drag the slider horizontally to witness how our bespoke color grading sculpts depth, warmth, and organic skin tones.
          </p>
        </div>

        {/* Camera Systems & Optics Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
              The Gear Vault
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6]">Medium Format Camera Rigs</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cameras.map((cam, idx) => (
              <div key={idx} className="bg-[#141414] border border-white/10 p-8 space-y-3 shadow-xl">
                <div className="flex items-center gap-2 text-xs font-mono text-[#C6A66B]">
                  <Camera className="w-4 h-4" />
                  <span>{cam.role}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#FAF9F6]">{cam.name}</h3>
                <p className="text-xs text-[#C6A66B] font-mono">{cam.sensor}</p>
                <p className="text-xs text-[#A7A096] font-light leading-relaxed pt-1">
                  {cam.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Archival Paper & Ink Science */}
        <div className="p-8 sm:p-12 bg-gradient-to-r from-[#141414] via-[#181818] to-[#141414] border border-[#C6A66B]/30 rounded-sm space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#C6A66B]">
              Microscopic Permanence
            </span>
            <h3 className="font-serif text-3xl text-[#FAF9F6]">
              Why Hahnemühle 100% Cotton Rag Matters
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed max-w-3xl">
            Commercial photo papers are manufactured from wood pulp bleached with chlorine and acid, causing them to turn brittle and yellow within 15 years. Homie Studio exclusively utilizes 100% cotton fiber rag with zero optical brightening agents (OBAs), bonded with 12-color encapsulated mineral pigment inks.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-xs font-mono text-[#A7A096]">
            <div>
              <span className="text-[#C6A66B] block text-sm font-bold">100+ Years</span>
              <span>Lightfastness Rating</span>
            </div>
            <div>
              <span className="text-[#C6A66B] block text-sm font-bold">308 gsm</span>
              <span>Pure Cotton Weight</span>
            </div>
            <div>
              <span className="text-[#C6A66B] block text-sm font-bold">12 Colors</span>
              <span>Mineral Pigment Depth</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
