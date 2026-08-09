'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Heart,
  Calendar,
  Menu,
  X,
  Globe,
  Sparkles,
  Sliders,
  Lock,
  Gift,
  Film,
  ChevronDown,
  MessageSquare,
  MapPin,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCurrency, CURRENCIES } from '@/context/CurrencyContext';
import { CurrencyCode } from '@/types';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const [atelierDropdownOpen, setAtelierDropdownOpen] = useState(false);

  const { itemCount, openCart, toastMessage } = useCart();
  const { wishlistCount, openWishlist } = useWishlist();
  const { currencyCode, setCurrencyCode } = useCurrency();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setAtelierDropdownOpen(false);
    setCurrencyDropdownOpen(false);
  }, [pathname]);

  const primaryNavLinks = [
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Services', href: '/services' },
    { label: 'Shop Prints', href: '/shop' },
    { label: 'Journal', href: '/journal' },
    { label: 'About', href: '/about' },
  ];

  const atelierLinks = [
    { label: 'Wall Art Visualizer', href: '/wall-visualizer', icon: Sliders, desc: 'Preview prints to scale on custom wall paints' },
    { label: 'Film & Darkroom Craft', href: '/craft', icon: Film, desc: 'Compare raw digital vs 35mm Portra grain' },
    { label: 'Client Proofing Vault', href: '/portal', icon: Lock, desc: 'Password-protected proofing & master downloads' },
    { label: 'Fine Art Gift Vouchers', href: '/gift-cards', icon: Gift, desc: 'Gold-foiled printable presentation cards' },
    { label: 'Collector Reviews', href: '/reviews', icon: Sparkles, desc: 'Verified client impressions & ratings' },
    { label: 'Contact & Atelier Visit', href: '/contact', icon: MapPin, desc: 'Sinkor, Monrovia & Robertsport suites' },
  ];

  return (
    <>
      {/* Toast Notification for Cart Actions */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 animate-bounce-in">
          <div className="bg-[#141414] border border-[#C6A66B]/50 text-[#FAF9F6] px-5 py-3.5 shadow-2xl rounded-sm flex items-center gap-3 backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-[#C6A66B] animate-pulse" />
            <p className="text-xs font-sans tracking-wide">{toastMessage}</p>
            <button
              onClick={openCart}
              className="ml-2 text-xs uppercase tracking-widest text-[#C6A66B] hover:text-[#FAF9F6] underline underline-offset-4"
            >
              View Cart
            </button>
          </div>
        </div>
      )}

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0B0B0B]/90 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-gradient-to-b from-[#0B0B0B]/90 via-[#0B0B0B]/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* 1. Left Brand Wordmark */}
          <Link href="/" className="group flex flex-col items-start focus:outline-none shrink-0">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors duration-300 font-bold leading-tight">
              HOMIE
            </span>
            <span className="font-sans text-[8px] sm:text-[9px] tracking-[0.4em] text-[#A7A096] uppercase font-light -mt-0.5 group-hover:text-[#FAF9F6] transition-colors">
              IMAGE STUDIO
            </span>
          </Link>

          {/* 2. Center Clean Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {primaryNavLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[11px] uppercase tracking-[0.22em] transition-all duration-300 relative py-1 whitespace-nowrap ${
                    isActive
                      ? 'text-[#C6A66B] font-semibold'
                      : 'text-[#FAF9F6]/80 hover:text-[#FAF9F6]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-[#C6A66B] rounded-full animate-fade-in" />
                  )}
                </Link>
              );
            })}

            {/* Atelier & Tools Flyout Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAtelierDropdownOpen(true)}
              onMouseLeave={() => setAtelierDropdownOpen(false)}
            >
              <button
                onClick={() => setAtelierDropdownOpen(!atelierDropdownOpen)}
                className={`text-[11px] uppercase tracking-[0.22em] py-1 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  atelierDropdownOpen || ['/wall-visualizer', '/craft', '/portal', '/gift-cards', '/reviews', '/contact'].includes(pathname)
                    ? 'text-[#C6A66B] font-semibold'
                    : 'text-[#FAF9F6]/80 hover:text-[#FAF9F6]'
                }`}
              >
                <span>Atelier</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${atelierDropdownOpen ? 'rotate-180 text-[#C6A66B]' : ''}`} />
              </button>

              {atelierDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-[#121212] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-2 z-50 rounded-sm animate-fade-in backdrop-blur-2xl">
                  <div className="space-y-1">
                    {atelierLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setAtelierDropdownOpen(false)}
                          className="flex items-start gap-3 p-2.5 hover:bg-white/5 transition-colors rounded-sm group"
                        >
                          <Icon className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                          <div className="space-y-0.5">
                            <p className="text-xs font-serif text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors font-medium">
                              {item.label}
                            </p>
                            <p className="text-[10px] text-[#A7A096] font-light leading-snug line-clamp-1">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* 3. Right Action Suite */}
          <div className="flex items-center space-x-3 sm:space-x-4 shrink-0">
            {/* Global Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#FAF9F6]/80 hover:text-[#C6A66B] transition-colors rounded-full hover:bg-white/5 focus:outline-none"
              title="Search Studio (Cmd+K)"
              aria-label="Search Studio"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Currency Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] text-[#A7A096] hover:text-[#FAF9F6] transition-colors focus:outline-none uppercase tracking-wider border border-white/10 hover:border-white/25 rounded-sm"
                title="Select Currency"
              >
                <Globe className="w-3 h-3 text-[#C6A66B]" />
                <span className="font-mono">{currencyCode}</span>
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-[#141414] border border-white/15 shadow-2xl py-1 z-50 rounded-sm backdrop-blur-xl">
                  {Object.values(CURRENCIES).map((c) => (
                    <button
                      key={c.code}
                      onClick={() => {
                        setCurrencyCode(c.code as CurrencyCode);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs tracking-wider transition-colors flex items-center justify-between ${
                        currencyCode === c.code
                          ? 'text-[#C6A66B] bg-white/5 font-semibold'
                          : 'text-[#FAF9F6]/80 hover:bg-white/5 hover:text-[#FAF9F6]'
                      }`}
                    >
                      <span>{c.code}</span>
                      <span className="text-[#A7A096] text-[11px] font-mono">{c.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Wishlist Button */}
            <button
              onClick={openWishlist}
              className="relative p-2 text-[#FAF9F6]/80 hover:text-[#C6A66B] transition-colors rounded-full hover:bg-white/5 focus:outline-none"
              title="Saved Artworks"
              aria-label="Saved Artworks"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-[#C6A66B] text-[#0B0B0B] text-[8px] font-bold rounded-full flex items-center justify-center font-mono">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={openCart}
              className="relative p-2 text-[#FAF9F6]/80 hover:text-[#C6A66B] transition-colors rounded-full hover:bg-white/5 focus:outline-none"
              title="Shopping Cart"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-[#C6A66B] text-[#0B0B0B] text-[8px] font-bold rounded-full flex items-center justify-center font-mono animate-scale-up">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Sleek Editorial Book Session CTA */}
            <Link
              href="/book"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#0B0B0B] bg-[#C6A66B] hover:bg-[#FAF9F6] transition-all duration-300 shadow-md group rounded-sm"
            >
              <Calendar className="w-3.5 h-3.5 text-[#0B0B0B] group-hover:rotate-12 transition-transform duration-300" />
              <span>Book Session</span>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#FAF9F6] hover:text-[#C6A66B] transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Fullscreen Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#0B0B0B]/98 backdrop-blur-2xl flex flex-col pt-24 px-6 pb-8 overflow-y-auto lg:hidden">
          <div className="flex flex-col space-y-3 mb-6">
            {primaryNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-serif text-2xl tracking-wide text-[#FAF9F6] hover:text-[#C6A66B] transition-colors border-b border-white/5 pb-2.5 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-[10px] text-[#A7A096] font-sans tracking-widest uppercase font-mono">Explore</span>
              </Link>
            ))}
          </div>

          <div className="space-y-2 border-t border-white/10 pt-4 mb-6">
            <span className="text-[10px] uppercase font-mono text-[#C6A66B] tracking-widest block mb-1">
              Atelier & Tools
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {atelierLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-2.5 bg-white/5 border border-white/10 rounded-sm text-[#FAF9F6] hover:text-[#C6A66B] hover:border-[#C6A66B]/40 transition-colors"
                >
                  <p className="font-serif text-xs font-semibold">{item.label}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-white/10 space-y-4">
            <Link
              href="/book"
              className="w-full flex items-center justify-center gap-2 py-3.5 text-center text-xs uppercase tracking-[0.2em] font-semibold bg-[#C6A66B] text-[#0B0B0B]"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Photography Session</span>
            </Link>

            <div className="flex items-center justify-between text-xs text-[#A7A096] pt-1">
              <span className="uppercase tracking-wider font-mono text-[10px]">Currency:</span>
              <div className="flex gap-2">
                {Object.values(CURRENCIES).map((c) => (
                  <button
                    key={c.code}
                    onClick={() => setCurrencyCode(c.code as CurrencyCode)}
                    className={`px-2 py-1 text-xs uppercase font-mono ${
                      currencyCode === c.code ? 'text-[#C6A66B] font-bold border-b border-[#C6A66B]' : 'text-[#A7A096]'
                    }`}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
