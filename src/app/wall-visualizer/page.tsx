'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Layers,
  Sparkles,
  ShoppingBag,
  RotateCcw,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Sliders,
  ChevronRight,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { PRODUCTS, SIZES, FRAMES, MATERIALS } from '@/data/products';
import { Product, ProductSize, FrameOption, ProductMaterial } from '@/types';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';

const ROOM_SETTINGS = [
  {
    id: 'living-room',
    name: 'Modern Living Room',
    subtitle: 'Over Minimalist Italian Sofa',
    benchHeight: 'sofa',
    bgImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'bedroom',
    name: 'Linen Sanctuary Bedroom',
    subtitle: 'Over Raw Oak Bed Headboard',
    benchHeight: 'bed',
    bgImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'salon',
    name: 'Dining Gallery Salon',
    subtitle: 'Over Hardwood Sideboard',
    benchHeight: 'credenza',
    bgImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
  },
];

const WALL_PAINTS = [
  { id: 'alabaster', name: 'Warm Alabaster', hex: '#F4F0E8' },
  { id: 'charcoal', name: 'Charcoal Noir', hex: '#1C1C1C' },
  { id: 'terracotta', name: 'Tuscan Terracotta', hex: '#8C513D' },
  { id: 'sage', name: 'Pine Forest Sage', hex: '#314438' },
  { id: 'navy', name: 'Midnight Navy', hex: '#1C2533' },
  { id: 'greige', name: 'Parisian Greige', hex: '#D2CCC4' },
];

export default function WallVisualizerPage() {
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();

  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [selectedRoom, setSelectedRoom] = useState(ROOM_SETTINGS[0]);
  const [selectedWallPaint, setSelectedWallPaint] = useState(WALL_PAINTS[0]);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(SIZES[1]); // 12x16
  const [selectedFrame, setSelectedFrame] = useState<FrameOption>(FRAMES[1]); // Oak
  const [matWidth, setMatWidth] = useState<'none' | '2in' | '4in'>('2in');
  const [customPaintHex, setCustomPaintHex] = useState('#F4F0E8');

  // Matboard width modifier
  const matPriceModifier = matWidth === '4in' ? 25 : matWidth === '2in' ? 15 : 0;
  const currentMaterial = selectedProduct.materials[0];

  const totalCalculatedPrice =
    selectedProduct.basePrice +
    selectedSize.priceModifier +
    selectedFrame.priceModifier +
    matPriceModifier;

  // Visual scaling factors for room rendering
  const scaleMapping: Record<string, string> = {
    'size-8x10': 'w-36 sm:w-44 h-48 sm:h-56',
    'size-12x16': 'w-48 sm:w-60 h-64 sm:h-80',
    'size-16x20': 'w-56 sm:w-72 h-72 sm:h-96',
    'size-20x30': 'w-64 sm:w-84 h-84 sm:h-[420px]',
    'size-24x36': 'w-72 sm:w-96 h-96 sm:h-[480px]',
  };

  const currentScaleClass = scaleMapping[selectedSize.id] || 'w-56 h-72';

  const handleAddCustomConfigToCart = () => {
    addItem(selectedProduct, selectedSize, currentMaterial, selectedFrame, 1);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="max-w-3xl space-y-3">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Studio Tool</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF9F6] tracking-tight font-normal">
            Wall Art Visualizer & Room Designer
          </h1>
          <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
            Preview any fine art print to scale inside real interior settings. Test different European hardwoods, museum mat widths, and wall paint tones before commissioning your artwork.
          </p>
        </div>

        {/* Visualizer Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Stage (7 Columns) */}
          <div className="lg:col-span-8 space-y-4">
            {/* The Room Canvas Stage */}
            <div
              className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[580px] rounded-sm overflow-hidden border border-white/15 shadow-2xl flex flex-col items-center justify-center transition-colors duration-500"
              style={{ backgroundColor: selectedWallPaint.hex }}
            >
              {/* Room Background Ambience overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />

              {/* The Framed Artwork hanging on the wall */}
              <div
                className={`relative ${currentScaleClass} transition-all duration-500 shadow-[0_25px_60px_rgba(0,0,0,0.65)] flex items-center justify-center p-2 z-10`}
                style={{
                  backgroundColor: selectedFrame.colorHex,
                  border: selectedFrame.id === 'frame-none' ? 'none' : `6px solid ${selectedFrame.colorHex}`,
                }}
              >
                {/* Matboard wrapper */}
                <div
                  className={`relative w-full h-full flex items-center justify-center transition-all duration-300 ${
                    matWidth === '4in'
                      ? 'p-4 sm:p-6 bg-[#FAF9F6] shadow-inner'
                      : matWidth === '2in'
                      ? 'p-2 sm:p-3 bg-[#FAF9F6] shadow-inner'
                      : 'p-0 bg-transparent'
                  }`}
                >
                  <div className="relative w-full h-full overflow-hidden bg-black shadow-md">
                    <Image
                      src={selectedProduct.images.primary}
                      alt={selectedProduct.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Floor / Furniture Horizon Anchor Bar */}
              <div className="absolute bottom-0 inset-x-0 h-14 sm:h-20 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-between px-6 pb-4 text-xs text-[#FAF9F6]/80 font-mono">
                <span className="text-[10px] uppercase tracking-wider">
                  Room: {selectedRoom.name} • Paint: {selectedWallPaint.name}
                </span>
                <span className="text-[10px] text-[#C6A66B] uppercase tracking-wider">
                  Proportion: {selectedSize.label}
                </span>
              </div>
            </div>

            {/* Room Setting Switcher Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
              <span className="text-[10px] uppercase font-mono text-[#A7A096] mr-2">Interior:</span>
              {ROOM_SETTINGS.map((rm) => (
                <button
                  key={rm.id}
                  onClick={() => setSelectedRoom(rm)}
                  className={`px-3 py-1.5 rounded-sm border transition-all text-[11px] whitespace-nowrap ${
                    selectedRoom.id === rm.id
                      ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6] font-semibold'
                      : 'border-white/10 text-[#A7A096] hover:border-white/30'
                  }`}
                >
                  {rm.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right Configuration Controls (5 Columns) */}
          <div className="lg:col-span-4 bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-6 rounded-sm shadow-2xl">
            <div className="border-b border-white/10 pb-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A66B] font-mono">
                Studio Configuration
              </span>
              <h3 className="font-serif text-2xl text-[#FAF9F6] mt-0.5">{selectedProduct.title}</h3>
              <p className="text-xs text-[#A7A096] font-light">{selectedProduct.subtitle}</p>
            </div>

            {/* 1. Artwork Selector */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#FAF9F6] font-medium block">
                1. Select Artwork
              </label>
              <select
                value={selectedProduct.id}
                onChange={(e) => {
                  const found = PRODUCTS.find((p) => p.id === e.target.value);
                  if (found) setSelectedProduct(found);
                }}
                className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-xs text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
              >
                {PRODUCTS.map((prod) => (
                  <option key={prod.id} value={prod.id}>
                    {prod.title} (${prod.basePrice})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Wall Paint Swatches */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#FAF9F6] font-medium block">
                2. Wall Paint Tone
              </label>
              <div className="grid grid-cols-3 gap-2">
                {WALL_PAINTS.map((wp) => (
                  <button
                    key={wp.id}
                    onClick={() => setSelectedWallPaint(wp)}
                    className={`p-2 border text-left text-xs transition-all flex items-center gap-2 rounded-sm ${
                      selectedWallPaint.id === wp.id
                        ? 'border-[#C6A66B] bg-white/10 text-[#FAF9F6]'
                        : 'border-white/10 text-[#A7A096] hover:border-white/30'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                      style={{ backgroundColor: wp.hex }}
                    />
                    <span className="truncate text-[10px]">{wp.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Scale / Size Options */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label className="uppercase tracking-wider text-[#FAF9F6] font-medium">3. Scale & Size</label>
                <span className="text-[#A7A096] text-[11px] font-mono">{selectedSize.dimensions}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SIZES.map((sz) => (
                  <button
                    key={sz.id}
                    onClick={() => setSelectedSize(sz)}
                    className={`p-2 text-xs border text-center transition-all ${
                      selectedSize.id === sz.id
                        ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6] font-semibold'
                        : 'border-white/10 text-[#A7A096] hover:border-white/30'
                    }`}
                  >
                    <p className="text-[11px]">{sz.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Frame Hardwood Finish */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#FAF9F6] font-medium block">
                4. Hardwood Frame Profile
              </label>
              <div className="grid grid-cols-2 gap-2">
                {FRAMES.map((fr) => (
                  <button
                    key={fr.id}
                    onClick={() => setSelectedFrame(fr)}
                    className={`p-2 border text-left text-xs transition-all flex items-center gap-2 ${
                      selectedFrame.id === fr.id
                        ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                        : 'border-white/10 text-[#A7A096] hover:border-white/30'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: fr.colorHex }}
                    />
                    <span className="truncate text-[10px]">{fr.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Matboard Border */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#FAF9F6] font-medium block">
                5. Museum Matboard Border
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <button
                  onClick={() => setMatWidth('none')}
                  className={`p-2 border text-center transition-all ${
                    matWidth === 'none'
                      ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6] font-semibold'
                      : 'border-white/10 text-[#A7A096]'
                  }`}
                >
                  No Mat
                </button>
                <button
                  onClick={() => setMatWidth('2in')}
                  className={`p-2 border text-center transition-all ${
                    matWidth === '2in'
                      ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6] font-semibold'
                      : 'border-white/10 text-[#A7A096]'
                  }`}
                >
                  2" Mat (+{formatPrice(15)})
                </button>
                <button
                  onClick={() => setMatWidth('4in')}
                  className={`p-2 border text-center transition-all ${
                    matWidth === '4in'
                      ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6] font-semibold'
                      : 'border-white/10 text-[#A7A096]'
                  }`}
                >
                  4" Gallery (+{formatPrice(25)})
                </button>
              </div>
            </div>

            {/* Price & Add to Cart */}
            <div className="pt-4 border-t border-white/10 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-wider text-[#A7A096]">Custom Price</span>
                <span className="font-serif text-3xl text-[#C6A66B] font-bold">
                  {formatPrice(totalCalculatedPrice)}
                </span>
              </div>

              <button
                onClick={handleAddCustomConfigToCart}
                className="w-full py-4 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2 shadow-2xl"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add This Setup to Cart</span>
              </button>

              <div className="text-[10px] text-[#A7A096] flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>Includes Hahnemühle 100-Year Paper Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
