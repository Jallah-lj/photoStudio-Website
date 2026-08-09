'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ShoppingBag, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { Product, ProductSize, ProductMaterial, FrameOption } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCurrency } from '@/context/CurrencyContext';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<ProductMaterial | null>(null);
  const [selectedFrame, setSelectedFrame] = useState<FrameOption | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');

  // Sync default options when product changes
  React.useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedMaterial(product.materials[0]);
      setSelectedFrame(product.frames[0]);
      setActiveImage(product.images.primary);
    }
  }, [product]);

  if (!isOpen || !product || !selectedSize || !selectedMaterial || !selectedFrame) return null;

  const currentPrice = product.basePrice + selectedSize.priceModifier + selectedMaterial.priceModifier + selectedFrame.priceModifier;
  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedMaterial, selectedFrame, 1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0B0B]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-[#141414] border border-white/15 w-full max-w-4xl rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        {/* Left: Gallery preview */}
        <div className="md:w-1/2 bg-black flex flex-col justify-between p-6 relative border-b md:border-b-0 md:border-r border-white/10">
          <div className="relative w-full h-72 sm:h-96 overflow-hidden">
            <Image
              src={activeImage || product.images.primary}
              alt={product.title}
              fill
              className="object-contain"
            />
          </div>

          {/* Alternate angle thumbnails */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveImage(product.images.primary)}
              className={`relative w-14 h-14 shrink-0 border transition-all ${
                activeImage === product.images.primary ? 'border-[#C6A66B]' : 'border-white/10 opacity-70'
              }`}
            >
              <Image src={product.images.primary} alt="Primary" fill className="object-cover" />
            </button>
            {product.images.roomMockup && (
              <button
                onClick={() => setActiveImage(product.images.roomMockup)}
                className={`relative w-14 h-14 shrink-0 border transition-all ${
                  activeImage === product.images.roomMockup ? 'border-[#C6A66B]' : 'border-white/10 opacity-70'
                }`}
              >
                <Image src={product.images.roomMockup} alt="Room" fill className="object-cover" />
              </button>
            )}
            {product.images.detail && (
              <button
                onClick={() => setActiveImage(product.images.detail)}
                className={`relative w-14 h-14 shrink-0 border transition-all ${
                  activeImage === product.images.detail ? 'border-[#C6A66B]' : 'border-white/10 opacity-70'
                }`}
              >
                <Image src={product.images.detail} alt="Detail" fill className="object-cover" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Configurator */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A66B] font-semibold">
                  {product.categoryLabel} • {product.edition}
                </span>
                <h3 className="font-serif text-2xl text-[#FAF9F6] mt-1 font-normal">
                  {product.title}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-[#A7A096] hover:text-[#FAF9F6] transition-colors rounded-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Price display */}
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl text-[#FAF9F6] font-semibold">
                {formatPrice(currentPrice)}
              </span>
              <span className="text-xs text-[#A7A096]">
                {product.inStock ? 'In Studio Stock • Ready to Craft' : 'Custom Print Order'}
              </span>
            </div>

            {/* Size Selector */}
            <div className="space-y-2 pt-2">
              <label className="text-xs uppercase tracking-wider text-[#A7A096] flex justify-between">
                <span>Select Dimensions</span>
                <span className="text-[#FAF9F6] font-medium">{selectedSize.dimensions}</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSize(s)}
                    className={`py-2 px-2 text-xs border text-center transition-all ${
                      selectedSize.id === s.id
                        ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6] font-semibold'
                        : 'border-white/10 text-[#A7A096] hover:border-white/30'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Material Selector */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#A7A096]">
                Archival Paper & Medium
              </label>
              <div className="space-y-1.5">
                {product.materials.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMaterial(m)}
                    className={`w-full text-left p-2.5 border transition-all text-xs flex justify-between items-center ${
                      selectedMaterial.id === m.id
                        ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                        : 'border-white/10 text-[#A7A096] hover:border-white/30'
                    }`}
                  >
                    <span className="font-medium">{m.name}</span>
                    <span className="text-[#C6A66B]">
                      {m.priceModifier > 0 ? `+${formatPrice(m.priceModifier)}` : 'Included'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Frame Finish Selector */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#A7A096]">
                Handcrafted Hardwood Framing
              </label>
              <div className="grid grid-cols-2 gap-2">
                {product.frames.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFrame(f)}
                    className={`p-2 border text-left text-xs transition-all flex items-center gap-2 ${
                      selectedFrame.id === f.id
                        ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                        : 'border-white/10 text-[#A7A096] hover:border-white/30'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                      style={{ backgroundColor: f.colorHex }}
                    />
                    <span className="truncate">{f.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Collector Cart</span>
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3.5 border border-white/15 transition-colors ${
                  isFavorited ? 'text-[#C6A66B] bg-[#C6A66B]/10' : 'text-[#A7A096] hover:text-[#FAF9F6]'
                }`}
                title={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-[#C6A66B]' : ''}`} />
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-[#A7A096]">
              <Link
                href={`/shop/${product.slug}`}
                onClick={onClose}
                className="hover:text-[#FAF9F6] underline underline-offset-4 flex items-center gap-1"
              >
                <span>Full Artwork Story & Technical Specs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="flex items-center gap-1 text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>100-Year Paper Guarantee</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
