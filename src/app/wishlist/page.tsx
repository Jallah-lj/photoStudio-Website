'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function WishlistPage() {
  const { wishlistProducts, toggleWishlist, wishlistCount } = useWishlist();
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            Private Gallery Collection
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF9F6] tracking-tight font-normal">
            Saved Artworks ({wishlistCount})
          </h1>
          <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
            Your curated collection of limited edition fine art prints and session packages.
          </p>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-24 bg-[#141414] border border-white/10 p-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-[#A7A096]">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-2xl text-[#FAF9F6]">Your wishlist is currently empty</h2>
            <p className="text-xs text-[#A7A096] max-w-sm mx-auto">
              Explore our fine art storefront and click the heart icon on any artwork to save it here.
            </p>
            <Link
              href="/shop"
              className="inline-block px-8 py-3 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors"
            >
              Explore Storefront
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="bg-[#141414] border border-white/10 overflow-hidden flex flex-col group hover:border-[#C6A66B]/50 transition-all duration-300 shadow-xl relative"
              >
                <div className="relative w-full aspect-[4/5] bg-black overflow-hidden">
                  <Link href={`/shop/${product.slug}`} className="absolute inset-0">
                    <Image
                      src={product.images.primary}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </Link>

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-[#C6A66B] hover:text-red-400 backdrop-blur-md transition-colors"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <Link
                        href={`/shop/${product.slug}`}
                        className="font-serif text-lg text-[#FAF9F6] hover:text-[#C6A66B] transition-colors font-medium truncate"
                      >
                        {product.title}
                      </Link>
                      <span className="font-serif text-base text-[#C6A66B] font-semibold shrink-0">
                        {formatPrice(product.basePrice)}
                      </span>
                    </div>
                    <p className="text-xs text-[#A7A096] truncate mt-0.5">{product.subtitle}</p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex gap-2">
                    <button
                      onClick={() => {
                        addItem(product, product.sizes[0], product.materials[0], product.frames[0], 1);
                      }}
                      className="flex-1 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Add to Cart</span>
                    </button>
                    <Link
                      href={`/shop/${product.slug}`}
                      className="p-2.5 border border-white/10 hover:border-white/30 text-[#FAF9F6] transition-colors flex items-center justify-center"
                      title="Configure"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
