'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Clock, Camera, Film, Globe } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-[#080808] text-[#FAF9F6] border-t border-[#FAF9F6]/10 pt-20 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Studio Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#FAF9F6]/10">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-medium">
              Join The Studio Gazette
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF9F6] tracking-tight leading-snug">
              Stories, new work and limited print releases.
            </h3>
            <p className="text-sm text-[#A7A096] font-light max-w-lg leading-relaxed">
              We send thoughtful dispatches on West African visual culture, private print invitations, and behind-the-scenes essays. No commercial spam, ever.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-3 text-sm text-[#C6A66B] bg-white/5 p-4 border border-[#C6A66B]/30 max-w-md">
                <CheckCircle2 className="w-5 h-5 text-[#C6A66B] shrink-0" />
                <span>You are on our private dispatch list. Welcome to the Homie circle.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#141414] border border-[#FAF9F6]/15 px-4 py-3 text-sm text-[#FAF9F6] placeholder-[#A7A096]/60 focus:outline-none focus:border-[#C6A66B] flex-1 font-sans"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#C6A66B] text-[#0B0B0B] font-sans text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors shrink-0 flex items-center justify-center gap-2"
                >
                  <span>Subscribe</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Studio Visiting Hours & Locations */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
                <MapPin className="w-4 h-4" />
                <span>Flagship Atelier</span>
              </div>
              <p className="text-sm text-[#FAF9F6] font-serif leading-relaxed">
                14th Street & Tubman Blvd, Sinkor<br />
                Monrovia, Liberia
              </p>
              <div className="text-xs text-[#A7A096] space-y-1">
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>Mon – Sat: 08:30 — 18:30</span>
                </p>
                <p className="text-[11px] text-[#A7A096]/80">Private gallery viewings by appointment.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
                <MapPin className="w-4 h-4" />
                <span>Coastal Sanctuary</span>
              </div>
              <p className="text-sm text-[#FAF9F6] font-serif leading-relaxed">
                Robertsport Atlantic Point<br />
                Grand Cape Mount, Liberia
              </p>
              <div className="text-xs text-[#A7A096] space-y-1">
                <p className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>studio@homieimagestudio.com</span>
                </p>
                <p className="text-[11px] text-[#A7A096]/80">Concierge line: +231 77 000 8492</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-8 py-16 text-xs">
          <div className="space-y-3">
            <h4 className="uppercase tracking-[0.25em] text-[#C6A66B] font-semibold">Portfolio</h4>
            <ul className="space-y-2 text-[#A7A096]">
              <li><Link href="/portfolio?category=Portrait" className="hover:text-[#FAF9F6] transition-colors">Portraits & Poise</Link></li>
              <li><Link href="/portfolio?category=Wedding" className="hover:text-[#FAF9F6] transition-colors">Liberian Weddings</Link></li>
              <li><Link href="/portfolio?category=Couples" className="hover:text-[#FAF9F6] transition-colors">Coastal Romance</Link></li>
              <li><Link href="/portfolio?category=Fashion" className="hover:text-[#FAF9F6] transition-colors">Fashion & Haute Couture</Link></li>
              <li><Link href="/portfolio?category=Video" className="hover:text-[#FAF9F6] transition-colors">Cinematic 4K Films</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="uppercase tracking-[0.25em] text-[#C6A66B] font-semibold">Services</h4>
            <ul className="space-y-2 text-[#A7A096]">
              <li><Link href="/services/portrait" className="hover:text-[#FAF9F6] transition-colors">Portrait Photography</Link></li>
              <li><Link href="/services/wedding" className="hover:text-[#FAF9F6] transition-colors">Wedding Photography</Link></li>
              <li><Link href="/services/couples" className="hover:text-[#FAF9F6] transition-colors">Couples & Engagements</Link></li>
              <li><Link href="/services/family" className="hover:text-[#FAF9F6] transition-colors">Family & Heritage</Link></li>
              <li><Link href="/services/commercial" className="hover:text-[#FAF9F6] transition-colors">Commercial & Architecture</Link></li>
              <li><Link href="/services/video" className="hover:text-[#FAF9F6] transition-colors">Video Production</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="uppercase tracking-[0.25em] text-[#C6A66B] font-semibold">Print Store</h4>
            <ul className="space-y-2 text-[#A7A096]">
              <li><Link href="/shop?category=fine-art-prints" className="hover:text-[#FAF9F6] transition-colors">Fine Art Prints</Link></li>
              <li><Link href="/shop?category=framed-photography" className="hover:text-[#FAF9F6] transition-colors">Framed Masterpieces</Link></li>
              <li><Link href="/shop?category=canvas-editions" className="hover:text-[#FAF9F6] transition-colors">Canvas Editions</Link></li>
              <li><Link href="/shop?category=photo-packages" className="hover:text-[#FAF9F6] transition-colors">Photo Packages</Link></li>
              <li><Link href="/wall-visualizer" className="hover:text-[#FAF9F6] transition-colors">Wall Art Visualizer</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="uppercase tracking-[0.25em] text-[#C6A66B] font-semibold">Studio & Tools</h4>
            <ul className="space-y-2 text-[#A7A096]">
              <li><Link href="/about" className="hover:text-[#FAF9F6] transition-colors">About & Philosophy</Link></li>
              <li><Link href="/craft" className="hover:text-[#FAF9F6] transition-colors">Film & Darkroom Craft</Link></li>
              <li><Link href="/portal" className="hover:text-[#FAF9F6] transition-colors">Client Proofing Vault</Link></li>
              <li><Link href="/gift-cards" className="hover:text-[#FAF9F6] transition-colors">Gift Vouchers</Link></li>
              <li><Link href="/reviews" className="hover:text-[#FAF9F6] transition-colors">Collector Reviews</Link></li>
              <li><Link href="/contact" className="hover:text-[#FAF9F6] transition-colors">Contact & Inquiries</Link></li>
            </ul>
          </div>

          <div className="space-y-3 col-span-2 sm:col-span-4 lg:col-span-1">
            <h4 className="uppercase tracking-[0.25em] text-[#C6A66B] font-semibold">Connect</h4>
            <div className="flex items-center gap-3 text-[#FAF9F6]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-[#141414] hover:bg-[#C6A66B] hover:text-[#0B0B0B] transition-colors rounded-sm"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-[#141414] hover:bg-[#C6A66B] hover:text-[#0B0B0B] transition-colors rounded-sm"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href="mailto:studio@homieimagestudio.com"
                className="p-2.5 bg-[#141414] hover:bg-[#C6A66B] hover:text-[#0B0B0B] transition-colors rounded-sm"
                aria-label="Email Studio"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[11px] text-[#A7A096] pt-2">
              International & Diaspora inquiries:<br />
              <span className="text-[#FAF9F6]">concierge@homieimagestudio.com</span>
            </p>
          </div>
        </div>

        {/* Oversized Brand Typography */}
        <div className="py-12 select-none border-t border-[#FAF9F6]/10">
          <h2 className="font-serif text-[12vw] leading-none text-center font-bold tracking-tight text-[#FAF9F6]/15 hover:text-[#FAF9F6]/25 transition-colors duration-700">
            HOMIE IMAGE STUDIO
          </h2>
        </div>

        {/* Bottom Credits & Legal */}
        <div className="pt-6 border-t border-[#FAF9F6]/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#A7A096] gap-4">
          <p>© {new Date().getFullYear()} HOMIE IMAGE STUDIO • Monrovia, Liberia. All photographic masterworks reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#FAF9F6] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#FAF9F6] transition-colors">Terms of Commission</Link>
            <Link href="/shipping" className="hover:text-[#FAF9F6] transition-colors">Archival Shipping & Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
