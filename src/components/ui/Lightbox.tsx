'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Share2, Camera, MapPin, Sparkles, ShoppingBag, Check } from 'lucide-react';
import { PortfolioItem } from '@/types';

interface LightboxProps {
  items: PortfolioItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ items, currentIndex, isOpen, onClose, onNavigate }: LightboxProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showMetadata, setShowMetadata] = useState(true);

  const currentItem = items[currentIndex];

  useEffect(() => {
    setIsZoomed(false);
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !currentItem) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070707]/98 backdrop-blur-2xl flex flex-col justify-between select-none animate-fade-in">
      {/* Top Bar */}
      <div className="p-4 sm:p-6 flex items-center justify-between border-b border-white/10 text-[#FAF9F6] z-10 bg-[#0B0B0B]/80">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            {currentItem.category} • {currentItem.year}
          </span>
          <h3 className="font-serif text-lg sm:text-xl text-[#FAF9F6] font-normal">
            {currentItem.title}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowMetadata(!showMetadata)}
            className="p-2 text-xs uppercase tracking-wider text-[#A7A096] hover:text-[#FAF9F6] bg-white/5 hover:bg-white/10 rounded-sm flex items-center gap-1.5"
            title="Toggle details"
          >
            <Camera className="w-3.5 h-3.5 text-[#C6A66B]" />
            <span className="hidden sm:inline">Details</span>
          </button>

          <button
            onClick={() => setIsZoomed(!isZoomed)}
            className="p-2 text-[#A7A096] hover:text-[#FAF9F6] bg-white/5 hover:bg-white/10 rounded-sm"
            title={isZoomed ? 'Zoom Out' : 'Zoom In'}
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>

          <button
            onClick={handleShare}
            className="p-2 text-[#A7A096] hover:text-[#FAF9F6] bg-white/5 hover:bg-white/10 rounded-sm flex items-center gap-1 text-xs"
            title="Share artwork"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Share2 className="w-4 h-4" />}
            {copied && <span className="text-[10px] text-green-400 hidden sm:inline">Copied!</span>}
          </button>

          <button
            onClick={onClose}
            className="p-2 text-[#A7A096] hover:text-[#FAF9F6] bg-white/5 hover:bg-white/10 rounded-sm"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden">
        {/* Previous Button */}
        <button
          onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
          className="absolute left-4 sm:left-8 z-20 p-3 bg-black/60 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-[#FAF9F6] rounded-full transition-colors backdrop-blur-md"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* The Image */}
        <div
          className={`relative max-w-5xl max-h-[75vh] w-full h-full flex items-center justify-center transition-transform duration-300 ${
            isZoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          <Image
            src={currentItem.image}
            alt={currentItem.title}
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Next Button */}
        <button
          onClick={() => onNavigate((currentIndex + 1) % items.length)}
          className="absolute right-4 sm:right-8 z-20 p-3 bg-black/60 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-[#FAF9F6] rounded-full transition-colors backdrop-blur-md"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Metadata Drawer / Overlay */}
      {showMetadata && (
        <div className="p-4 sm:p-6 bg-[#0c0c0c]/90 border-t border-white/10 text-xs text-[#A7A096] z-10 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            {/* Story & Location */}
            <div className="space-y-1 max-w-xl">
              <p className="flex items-center gap-1.5 text-[#FAF9F6] font-medium text-xs">
                <MapPin className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>{currentItem.location}</span>
                {currentItem.client && <span className="text-[#A7A096]">• Client: {currentItem.client}</span>}
              </p>
              <p className="text-[11px] text-[#A7A096] leading-relaxed line-clamp-2">
                {currentItem.story || currentItem.description}
              </p>
            </div>

            {/* Technical Camera Rig & Palette */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="text-[11px] space-y-0.5">
                <p className="text-[#FAF9F6] font-mono">{currentItem.camera}</p>
                <p className="text-[#A7A096]">{currentItem.lens} • {currentItem.filmStock}</p>
              </div>

              {/* Color Swatches */}
              {currentItem.colorPalette && (
                <div className="flex items-center gap-1.5">
                  {currentItem.colorPalette.map((color, idx) => (
                    <span
                      key={idx}
                      className="w-4 h-4 rounded-full border border-white/20 shadow-inner"
                      style={{ backgroundColor: color }}
                      title={`Palette swatch ${color}`}
                    />
                  ))}
                </div>
              )}

              {/* Print Purchase / Inquire Button */}
              {currentItem.printProductId ? (
                <Link
                  href={`/shop/${currentItem.printProductId}`}
                  onClick={onClose}
                  className="px-4 py-2 bg-[#C6A66B] text-[#0B0B0B] uppercase tracking-[0.2em] font-semibold text-[10px] hover:bg-[#FAF9F6] transition-colors flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-3 h-3" />
                  <span>Order Fine Art Print</span>
                </Link>
              ) : (
                <Link
                  href={`/book?service=portrait&inquiry=${currentItem.slug}`}
                  onClick={onClose}
                  className="px-4 py-2 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] uppercase tracking-[0.2em] font-semibold text-[10px] text-[#FAF9F6] transition-colors flex items-center gap-1.5"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Inquire Shoot Like This</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Index Counter */}
      <div className="absolute bottom-20 left-6 z-20 font-mono text-[10px] text-[#A7A096] bg-black/60 px-2 py-1 rounded-sm">
        {currentIndex + 1} / {items.length}
      </div>
    </div>
  );
}
