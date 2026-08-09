'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';

export function WishlistDrawer() {
  const { isWishlistOpen, closeWishlist, wishlistProducts, toggleWishlist, wishlistCount } = useWishlist();
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-[#0B0B0B]/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeWishlist}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#121212] border-l border-[#FAF9F6]/10 text-[#FAF9F6] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-[#FAF9F6]/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#C6A66B] fill-[#C6A66B]" />
              <h2 className="font-serif text-xl tracking-wide text-[#FAF9F6]">
                Saved Artworks ({wishlistCount})
              </h2>
            </div>
            <button
              onClick={closeWishlist}
              className="p-1.5 text-[#A7A096] hover:text-[#FAF9F6] transition-colors rounded-sm"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-white/5 flex items-center justify-center text-[#A7A096]">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg text-[#FAF9F6]">No saved artworks yet</h3>
                <p className="text-xs text-[#A7A096] max-w-xs mx-auto">
                  Click the heart icon on any fine art print or portfolio item to save it for your private collection.
                </p>
                <Link
                  href="/shop"
                  onClick={closeWishlist}
                  className="inline-block px-5 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors"
                >
                  Explore Storefront
                </Link>
              </div>
            ) : (
              wishlistProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="p-3.5 bg-[#181818] border border-white/5 flex gap-3.5 relative group"
                >
                  <Link
                    href={`/shop/${prod.slug}`}
                    onClick={closeWishlist}
                    className="relative w-18 h-24 bg-black shrink-0 overflow-hidden border border-white/10"
                  >
                    <Image src={prod.images.primary} alt={prod.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                  </Link>

                  <div className="flex-1 overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/shop/${prod.slug}`}
                          onClick={closeWishlist}
                          className="font-serif text-sm text-[#FAF9F6] hover:text-[#C6A66B] transition-colors truncate"
                        >
                          {prod.title}
                        </Link>
                        <button
                          onClick={() => toggleWishlist(prod.id)}
                          className="text-[#A7A096] hover:text-red-400 p-1"
                          title="Remove from favorites"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#A7A096]">{prod.categoryLabel}</p>
                      <p className="text-xs font-serif text-[#C6A66B] mt-1">{formatPrice(prod.basePrice)}</p>
                    </div>

                    <div className="pt-2 border-t border-white/5 flex gap-2">
                      <button
                        onClick={() => {
                          addItem(prod, prod.sizes[0], prod.materials[0], prod.frames[0], 1);
                        }}
                        className="flex-1 py-1.5 px-2 bg-[#C6A66B] text-[#0B0B0B] text-[10px] uppercase tracking-wider font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-1.5"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Quick Add</span>
                      </button>
                      <Link
                        href={`/shop/${prod.slug}`}
                        onClick={closeWishlist}
                        className="p-1.5 bg-white/5 hover:bg-white/10 text-[#FAF9F6] text-[10px] uppercase tracking-wider transition-colors flex items-center justify-center"
                        title="Configure size and framing"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlistProducts.length > 0 && (
            <div className="p-5 border-t border-[#FAF9F6]/10 bg-[#0e0e0e] space-y-2">
              <Link
                href="/shop"
                onClick={closeWishlist}
                className="w-full block text-center py-3 bg-white/10 hover:bg-[#FAF9F6] hover:text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                Browse More Works
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
