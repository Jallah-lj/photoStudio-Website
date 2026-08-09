'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ArrowRight, Camera, ShoppingBag, Sparkles, BookOpen } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { PORTFOLIO_ITEMS } from '@/data/portfolio';
import { SERVICES } from '@/data/services';
import { JOURNAL_POSTS } from '@/data/journal';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'products' | 'portfolio' | 'services' | 'journal'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K and Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open triggered by parent if wired
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchingProducts = PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.categoryLabel.toLowerCase().includes(q)
  );

  const matchingPortfolio = PORTFOLIO_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q))
  );

  const matchingServices = SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      s.subtitle.toLowerCase().includes(q) ||
      s.tag.toLowerCase().includes(q)
  );

  const matchingJournal = JOURNAL_POSTS.filter(
    (post) =>
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q))
  );

  const hasResults =
    matchingProducts.length > 0 ||
    matchingPortfolio.length > 0 ||
    matchingServices.length > 0 ||
    matchingJournal.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#0B0B0B]/85 backdrop-blur-xl animate-fade-in">
      <div className="bg-[#141414] border border-[#FAF9F6]/15 w-full max-w-3xl rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header Input */}
        <div className="relative border-b border-[#FAF9F6]/10 p-4 sm:p-5 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#C6A66B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search fine art prints, photography services, portfolio or essays..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-[#FAF9F6] text-base placeholder-[#A7A096]/60 focus:outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs uppercase text-[#A7A096] hover:text-[#FAF9F6] px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 text-[#A7A096] hover:text-[#FAF9F6] transition-colors rounded-sm ml-1"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="px-5 py-2.5 bg-[#0e0e0e] border-b border-[#FAF9F6]/5 flex items-center gap-2 overflow-x-auto text-xs">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
              filterType === 'all' ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterType('products')}
            className={`px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
              filterType === 'products' ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            Prints ({matchingProducts.length})
          </button>
          <button
            onClick={() => setFilterType('portfolio')}
            className={`px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
              filterType === 'portfolio' ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            Portfolio ({matchingPortfolio.length})
          </button>
          <button
            onClick={() => setFilterType('services')}
            className={`px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
              filterType === 'services' ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            Services ({matchingServices.length})
          </button>
          <button
            onClick={() => setFilterType('journal')}
            className={`px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
              filterType === 'journal' ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            Journal ({matchingJournal.length})
          </button>
        </div>

        {/* Results Container */}
        <div className="overflow-y-auto p-5 space-y-6">
          {!hasResults && query.trim() !== '' && (
            <div className="text-center py-12 space-y-3">
              <p className="font-serif text-xl text-[#FAF9F6]">No visual matches found for “{query}”</p>
              <p className="text-xs text-[#A7A096]">
                Try searching for <span className="text-[#C6A66B]">Portrait</span>, <span className="text-[#C6A66B]">Wedding</span>, <span className="text-[#C6A66B]">Golden Hour</span>, or <span className="text-[#C6A66B]">Hasselblad</span>.
              </p>
            </div>
          )}

          {/* Quick Suggestions when empty */}
          {!query && (
            <div className="space-y-4">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#C6A66B]">
                Curated Recommendations
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PRODUCTS.slice(0, 4).map((p) => (
                  <Link
                    key={p.id}
                    href={`/shop/${p.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 p-2.5 bg-[#1a1a1a] hover:bg-[#222] border border-white/5 transition-colors group"
                  >
                    <div className="relative w-12 h-12 shrink-0 bg-black overflow-hidden">
                      <Image src={p.images.primary} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-serif text-[#FAF9F6] truncate group-hover:text-[#C6A66B] transition-colors">{p.title}</p>
                      <p className="text-[11px] text-[#A7A096]">${p.basePrice} • {p.categoryLabel}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Products Results */}
          {(filterType === 'all' || filterType === 'products') && matchingProducts.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#C6A66B] uppercase tracking-[0.2em] font-semibold border-b border-white/10 pb-1.5">
                <span className="flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Fine Art Store ({matchingProducts.length})</span>
                </span>
                <Link href="/shop" onClick={onClose} className="hover:text-[#FAF9F6] text-[10px]">
                  All Prints →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingProducts.map((prod) => (
                  <Link
                    key={prod.id}
                    href={`/shop/${prod.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 p-2.5 bg-[#191919] hover:bg-[#202020] border border-white/5 transition-colors group"
                  >
                    <div className="relative w-12 h-14 shrink-0 bg-black overflow-hidden">
                      <Image src={prod.images.primary} alt={prod.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="overflow-hidden flex-1">
                      <p className="text-xs font-serif text-[#FAF9F6] truncate group-hover:text-[#C6A66B] transition-colors font-medium">
                        {prod.title}
                      </p>
                      <p className="text-[11px] text-[#A7A096]">${prod.basePrice} • {prod.categoryLabel}</p>
                      <span className="text-[9px] uppercase tracking-wider text-[#C6A66B]">{prod.edition}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#A7A096] group-hover:text-[#C6A66B] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Portfolio Results */}
          {(filterType === 'all' || filterType === 'portfolio') && matchingPortfolio.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#C6A66B] uppercase tracking-[0.2em] font-semibold border-b border-white/10 pb-1.5">
                <span className="flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Portfolio Gallery ({matchingPortfolio.length})</span>
                </span>
                <Link href="/portfolio" onClick={onClose} className="hover:text-[#FAF9F6] text-[10px]">
                  All Works →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingPortfolio.map((item) => (
                  <Link
                    key={item.id}
                    href={`/portfolio?item=${item.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 p-2.5 bg-[#191919] hover:bg-[#202020] border border-white/5 transition-colors group"
                  >
                    <div className="relative w-12 h-14 shrink-0 bg-black overflow-hidden">
                      <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="overflow-hidden flex-1">
                      <p className="text-xs font-serif text-[#FAF9F6] truncate group-hover:text-[#C6A66B] transition-colors font-medium">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#A7A096]">{item.category} • {item.location}</p>
                      <p className="text-[9px] text-[#C6A66B]">{item.camera}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#A7A096] group-hover:text-[#C6A66B] transition-colors shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Services Results */}
          {(filterType === 'all' || filterType === 'services') && matchingServices.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#C6A66B] uppercase tracking-[0.2em] font-semibold border-b border-white/10 pb-1.5">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Studio Services ({matchingServices.length})</span>
                </span>
                <Link href="/services" onClick={onClose} className="hover:text-[#FAF9F6] text-[10px]">
                  All Services →
                </Link>
              </div>
              <div className="space-y-2">
                {matchingServices.map((srv) => (
                  <Link
                    key={srv.id}
                    href={`/services/${srv.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between p-3 bg-[#191919] hover:bg-[#202020] border border-white/5 transition-colors group"
                  >
                    <div>
                      <p className="text-xs font-serif text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors font-semibold">
                        {srv.title}
                      </p>
                      <p className="text-[11px] text-[#A7A096]">{srv.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-[#C6A66B] font-serif">from ${srv.startingPrice}</span>
                      <p className="text-[9px] uppercase tracking-wider text-[#A7A096]">Explore Service →</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Journal Results */}
          {(filterType === 'all' || filterType === 'journal') && matchingJournal.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#C6A66B] uppercase tracking-[0.2em] font-semibold border-b border-white/10 pb-1.5">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Journal & Essays ({matchingJournal.length})</span>
                </span>
                <Link href="/journal" onClick={onClose} className="hover:text-[#FAF9F6] text-[10px]">
                  All Articles →
                </Link>
              </div>
              <div className="space-y-2">
                {matchingJournal.map((post) => (
                  <Link
                    key={post.id}
                    href={`/journal/${post.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between p-3 bg-[#191919] hover:bg-[#202020] border border-white/5 transition-colors group"
                  >
                    <div>
                      <p className="text-xs font-serif text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors font-semibold">
                        {post.title}
                      </p>
                      <p className="text-[11px] text-[#A7A096]">{post.readTime} • {post.category}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#A7A096] group-hover:text-[#C6A66B] transition-colors shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-5 py-3 bg-[#0d0d0d] border-t border-[#FAF9F6]/10 flex items-center justify-between text-[11px] text-[#A7A096]">
          <span>Tip: Press <kbd className="px-1.5 py-0.5 bg-black border border-white/20 text-[#FAF9F6] rounded">ESC</kbd> to exit</span>
          <span className="text-[#C6A66B]">HOMIE IMAGE STUDIO MASTER ARCHIVE</span>
        </div>
      </div>
    </div>
  );
}
