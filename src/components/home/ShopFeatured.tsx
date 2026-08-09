'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShoppingBag, Eye, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCurrency } from '@/context/CurrencyContext';
import { QuickViewModal } from '@/components/ui/QuickViewModal';

export function ShopFeatured() {
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const featuredList = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setQuickViewOpen(true);
  };

  return (
    <section className="py-24 sm:py-32 bg-[#0E0E0E] text-[#FAF9F6] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
              The E-Commerce Storefront
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6] tracking-tight font-normal mt-2">
              Featured Prints & Editions
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C6A66B] hover:text-[#FAF9F6] font-semibold transition-colors group"
          >
            <span>Explore All Prints & Packages</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredList.map((product) => {
            const isFavorited = isInWishlist(product.id);

            return (
              <div
                key={product.id}
                className="bg-[#141414] border border-white/10 overflow-hidden flex flex-col group transition-all duration-300 hover:border-[#C6A66B]/50 shadow-xl relative"
              >
                {/* Image Stage with hover flip to room mockup */}
                <div className="relative w-full aspect-[4/5] bg-black overflow-hidden">
                  <Link href={`/shop/${product.slug}`} className="absolute inset-0">
                    {/* Primary Image */}
                    <Image
                      src={product.images.primary}
                      alt={product.title}
                      fill
                      className="object-cover transition-opacity duration-500 group-hover:opacity-0"
                    />
                    {/* Secondary Room Mockup on Hover */}
                    <Image
                      src={product.images.roomMockup || product.images.primary}
                      alt={`${product.title} In-Room Mockup`}
                      fill
                      className="object-cover transition-opacity duration-500 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                    />
                  </Link>

                  {/* Badges */}
                  <div className="absolute top-3.5 left-3.5 flex flex-col gap-1 z-10 pointer-events-none">
                    <span className="bg-black/80 backdrop-blur-md px-2.5 py-1 text-[9px] uppercase tracking-widest text-[#C6A66B] border border-white/10 font-mono">
                      {product.categoryLabel}
                    </span>
                    {product.bestseller && (
                      <span className="bg-[#C6A66B] px-2 py-0.5 text-[8px] uppercase tracking-widest text-[#0B0B0B] font-bold">
                        Collector Favorite
                      </span>
                    )}
                  </div>

                  {/* Top Right Wishlist button */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`absolute top-3.5 right-3.5 z-10 p-2 rounded-full backdrop-blur-md transition-colors ${
                      isFavorited
                        ? 'bg-[#C6A66B] text-[#0B0B0B]'
                        : 'bg-black/60 text-[#FAF9F6] hover:bg-black hover:text-[#C6A66B]'
                    }`}
                    title={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
                    aria-label="Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isFavorited ? 'fill-[#0B0B0B]' : ''}`} />
                  </button>

                  {/* Quick View Button on Image hover */}
                  <div className="absolute bottom-4 inset-x-4 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => handleQuickView(product)}
                      className="flex-1 py-2.5 bg-black/90 hover:bg-[#C6A66B] text-[#FAF9F6] hover:text-[#0B0B0B] text-[10px] uppercase tracking-[0.2em] font-semibold backdrop-blur-md transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                {/* Content & Direct Add to Cart */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <Link
                        href={`/shop/${product.slug}`}
                        className="font-serif text-lg text-[#FAF9F6] hover:text-[#C6A66B] transition-colors truncate font-medium"
                      >
                        {product.title}
                      </Link>
                      <span className="font-serif text-base text-[#C6A66B] font-semibold shrink-0">
                        {formatPrice(product.basePrice)}
                      </span>
                    </div>
                    <p className="text-xs text-[#A7A096] truncate">{product.subtitle}</p>
                    <p className="text-[10px] uppercase tracking-wider text-[#A7A096]/80 pt-1 font-mono">
                      {product.edition}
                    </p>
                  </div>

                  {/* Quick Add Button */}
                  <div className="pt-3 border-t border-white/5 flex gap-2">
                    <button
                      onClick={() => {
                        addItem(product, product.sizes[0], product.materials[0], product.frames[0], 1);
                      }}
                      className="w-full py-2.5 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-[#FAF9F6] text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart • {formatPrice(product.basePrice)}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </section>
  );
}
