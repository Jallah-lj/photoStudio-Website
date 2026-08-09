'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Filter, ShoppingBag, Eye, Heart, X, Sparkles, SlidersHorizontal, ArrowUpDown, ShieldCheck } from 'lucide-react';
import { PRODUCTS, SIZES, FRAMES } from '@/data/products';
import { Product, ProductOrientation } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCurrency } from '@/context/CurrencyContext';
import { QuickViewModal } from '@/components/ui/QuickViewModal';

export default function ShopPage() {
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedOrientation, setSelectedOrientation] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedFrame, setSelectedFrame] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Catalog' },
    { id: 'fine-art-prints', label: 'Fine Art Prints' },
    { id: 'framed-photography', label: 'Framed Photography' },
    { id: 'canvas-editions', label: 'Canvas Editions' },
    { id: 'photo-packages', label: 'Photo Packages' },
    { id: 'video-services', label: 'Video Services' },
    { id: 'digital-collections', label: 'Digital Licensing' },
  ];

  const orientations = [
    { id: 'all', label: 'All' },
    { id: 'portrait', label: 'Portrait (Vertical)' },
    { id: 'landscape', label: 'Landscape (Horizontal)' },
    { id: 'square', label: 'Square' },
    { id: 'cinematic', label: 'Cinematic 16:9' },
  ];

  // Filtering & Sorting
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchSub = p.subtitle.toLowerCase().includes(q);
        const matchTag = p.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchTitle && !matchSub && !matchTag) return false;
      }

      // Category
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }

      // Orientation
      if (selectedOrientation !== 'all' && p.orientation !== selectedOrientation) {
        return false;
      }

      // Max price
      if (p.basePrice > maxPrice) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.basePrice - b.basePrice;
      if (sortBy === 'price-desc') return b.basePrice - a.basePrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [searchQuery, selectedCategory, selectedOrientation, maxPrice, sortBy]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedOrientation('all');
    setSelectedSize('all');
    setSelectedFrame('all');
    setMaxPrice(2000);
    setSortBy('featured');
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'all' ||
    selectedOrientation !== 'all' ||
    maxPrice < 2000;

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Storefront Header */}
        <div className="max-w-3xl mb-12 space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            Archival Print & Session Storefront
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF9F6] tracking-tight font-normal">
            Fine Art Store
          </h1>
          <p className="text-sm sm:text-base text-[#A7A096] font-light leading-relaxed">
            Printed on 100% cotton rag Hahnemühle paper, mounted with solid European hardwood, and sealed with museum anti-reflective glass. Delivered worldwide with insured white-glove packaging.
          </p>
        </div>

        {/* Top Control Bar: Search, Category Quick Pills & Mobile Filter Button */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Live Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#C6A66B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by title, style, or film camera..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#141414] border border-white/10 pl-10 pr-4 py-2.5 text-xs text-[#FAF9F6] placeholder-[#A7A096]/60 focus:outline-none focus:border-[#C6A66B] font-sans rounded-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A7A096] hover:text-[#FAF9F6]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Dropdown & Filter Trigger */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-[#141414] border border-white/10 px-3 py-2 text-xs rounded-sm">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#C6A66B]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-[#FAF9F6] focus:outline-none cursor-pointer text-xs uppercase tracking-wider"
                >
                  <option value="featured" className="bg-[#141414]">Sort: Featured Curations</option>
                  <option value="price-asc" className="bg-[#141414]">Sort: Price Low to High</option>
                  <option value="price-desc" className="bg-[#141414]">Sort: Price High to Low</option>
                  <option value="rating" className="bg-[#141414]">Sort: Collector Rating</option>
                </select>
              </div>

              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="md:hidden flex items-center gap-1.5 px-3 py-2 bg-[#141414] border border-white/10 text-xs text-[#C6A66B]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Category Horizontal Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs scrollbar-none border-b border-white/10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 uppercase tracking-[0.2em] whitespace-nowrap text-[10px] sm:text-[11px] rounded-full transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold shadow-md'
                    : 'text-[#A7A096] hover:text-[#FAF9F6] hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Active Filters Chips */}
          {hasActiveFilters && (
            <div className="flex items-center gap-2 flex-wrap text-xs pt-1">
              <span className="text-[10px] uppercase tracking-wider text-[#A7A096]">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-white/10 text-[#FAF9F6] rounded-full text-[10px]">
                  <span>“{searchQuery}”</span>
                  <button onClick={() => setSearchQuery('')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-white/10 text-[#FAF9F6] rounded-full text-[10px]">
                  <span>Category: {selectedCategory}</span>
                  <button onClick={() => setSelectedCategory('all')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedOrientation !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-white/10 text-[#FAF9F6] rounded-full text-[10px]">
                  <span>Orientation: {selectedOrientation}</span>
                  <button onClick={() => setSelectedOrientation('all')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {maxPrice < 2000 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-white/10 text-[#FAF9F6] rounded-full text-[10px]">
                  <span>Max: {formatPrice(maxPrice)}</span>
                  <button onClick={() => setMaxPrice(2000)}><X className="w-3 h-3" /></button>
                </span>
              )}
              <button
                onClick={clearAllFilters}
                className="text-[10px] uppercase tracking-widest text-[#C6A66B] hover:underline ml-2"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Main Store Layout (Sidebar Filters on Desktop + Product Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden md:block md:col-span-3 space-y-8 bg-[#121212] border border-white/10 p-6 rounded-sm self-start">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Refine Works</span>
              </span>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="text-[10px] uppercase tracking-wider text-[#A7A096] hover:text-[#FAF9F6]"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Orientation Filter */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#FAF9F6] font-medium">
                Orientation
              </label>
              <div className="space-y-1">
                {orientations.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setSelectedOrientation(o.id)}
                    className={`w-full text-left px-2.5 py-1.5 text-xs transition-colors rounded-sm flex items-center justify-between ${
                      selectedOrientation === o.id
                        ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold'
                        : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                    }`}
                  >
                    <span>{o.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="uppercase tracking-wider text-[#FAF9F6]">Max Investment</span>
                <span className="text-[#C6A66B] font-semibold font-serif">{formatPrice(maxPrice)}</span>
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="25"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#C6A66B] bg-white/10"
              />
              <div className="flex justify-between text-[10px] text-[#A7A096]">
                <span>{formatPrice(50)}</span>
                <span>{formatPrice(2000)}+</span>
              </div>
            </div>

            {/* Frame Hardwood Options preview */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <label className="text-xs uppercase tracking-wider text-[#FAF9F6] font-medium">
                Framing Materials
              </label>
              <div className="space-y-1.5 text-xs text-[#A7A096]">
                {FRAMES.map((f) => (
                  <div key={f.id} className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: f.colorHex }}
                    />
                    <span className="truncate">{f.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Archival Note */}
            <div className="p-4 bg-white/5 border border-white/10 rounded-sm text-[11px] text-[#A7A096] space-y-1.5">
              <div className="flex items-center gap-1.5 text-[#C6A66B]">
                <ShieldCheck className="w-4 h-4" />
                <span className="font-semibold uppercase tracking-wider">Gallery Standard</span>
              </div>
              <p className="font-light leading-relaxed">
                All fine art photographs include signed certificates of authenticity and lightfast guarantee.
              </p>
            </div>
          </aside>

          {/* Right Product Grid */}
          <main className="md:col-span-9 space-y-6">
            <div className="flex items-center justify-between text-xs text-[#A7A096]">
              <span>Showing {filteredProducts.length} collector pieces</span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 bg-[#121212] border border-white/10 p-8 space-y-4">
                <p className="font-serif text-2xl text-[#FAF9F6]">No fine art prints matched your criteria</p>
                <p className="text-xs text-[#A7A096] max-w-sm mx-auto">
                  Try adjusting your price range, orientation, or search keywords.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const isFavorited = isInWishlist(product.id);

                  return (
                    <div
                      key={product.id}
                      className="bg-[#141414] border border-white/10 overflow-hidden flex flex-col group transition-all duration-300 hover:border-[#C6A66B]/50 shadow-xl relative"
                    >
                      {/* Image Stage with hover flip to room mockup */}
                      <div className="relative w-full aspect-[4/5] bg-black overflow-hidden">
                        <Link href={`/shop/${product.slug}`} className="absolute inset-0">
                          <Image
                            src={product.images.primary}
                            alt={product.title}
                            fill
                            className="object-cover transition-opacity duration-500 group-hover:opacity-0"
                          />
                          <Image
                            src={product.images.roomMockup || product.images.primary}
                            alt={`${product.title} Room Mockup`}
                            fill
                            className="object-cover transition-opacity duration-500 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                          />
                        </Link>

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 pointer-events-none">
                          <span className="bg-black/80 backdrop-blur-md px-2 py-0.5 text-[8px] uppercase tracking-widest text-[#C6A66B] border border-white/10 font-mono">
                            {product.categoryLabel}
                          </span>
                          {product.edition && (
                            <span className="bg-black/60 backdrop-blur-md px-2 py-0.5 text-[8px] uppercase tracking-widest text-[#FAF9F6] border border-white/10">
                              {product.edition}
                            </span>
                          )}
                        </div>

                        {/* Wishlist Button */}
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-colors ${
                            isFavorited
                              ? 'bg-[#C6A66B] text-[#0B0B0B]'
                              : 'bg-black/60 text-[#FAF9F6] hover:bg-black hover:text-[#C6A66B]'
                          }`}
                          title="Save to wishlist"
                          aria-label="Wishlist"
                        >
                          <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-[#0B0B0B]' : ''}`} />
                        </button>

                        {/* Quick View Button on Hover */}
                        <div className="absolute bottom-3 inset-x-3 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            onClick={() => {
                              setQuickViewProduct(product);
                              setQuickViewOpen(true);
                            }}
                            className="w-full py-2 bg-black/90 hover:bg-[#C6A66B] text-[#FAF9F6] hover:text-[#0B0B0B] text-[9px] uppercase tracking-[0.2em] font-semibold backdrop-blur-md transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Eye className="w-3 h-3" />
                            <span>Quick View</span>
                          </button>
                        </div>
                      </div>

                      {/* Product Content & Direct Add */}
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-baseline justify-between gap-1">
                            <Link
                              href={`/shop/${product.slug}`}
                              className="font-serif text-base text-[#FAF9F6] hover:text-[#C6A66B] transition-colors truncate font-medium"
                            >
                              {product.title}
                            </Link>
                            <span className="font-serif text-sm text-[#C6A66B] font-semibold shrink-0">
                              {formatPrice(product.basePrice)}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#A7A096] truncate mt-0.5">{product.subtitle}</p>
                        </div>

                        <div className="pt-2 border-t border-white/5 flex gap-2">
                          <button
                            onClick={() => {
                              addItem(product, product.sizes[0], product.materials[0], product.frames[0], 1);
                            }}
                            className="w-full py-2 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-[#FAF9F6] text-[9px] uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-1.5"
                          >
                            <ShoppingBag className="w-3 h-3" />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </div>
  );
}
