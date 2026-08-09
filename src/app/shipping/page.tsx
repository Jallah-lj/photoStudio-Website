'use client';

import React from 'react';
import Link from 'next/link';
import { Truck, ShieldCheck, RotateCcw, Package, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ShippingAndReturnsPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A7A096] hover:text-[#C6A66B] transition-colors font-mono"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Studio Home</span>
          </Link>
        </div>

        <div className="space-y-4 border-b border-white/10 pb-8">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5" />
            <span>Museum Logistics & Collector Care</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF9F6] tracking-tight font-normal">
            Archival Shipping & Returns
          </h1>
          <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
            Every fine art print dispatched from our Sinkor darkroom is encased in custom crushproof packaging and backed by our 30-day gallery guarantee.
          </p>
        </div>

        <div className="space-y-10 text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
          {/* Packaging Section */}
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">1. Museum Packaging Standards</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#141414] border border-white/10 space-y-2 rounded-sm">
                <p className="font-serif font-bold text-[#FAF9F6] text-base">Unframed Fine Art Prints</p>
                <p className="text-xs text-[#A7A096]">
                  Wrapped in acid-free archival glassine paper to prevent surface abrasion, secured with cotton ribbon, and shipped inside 4-ply rigid crushproof timber tubes or flat corrugated boards.
                </p>
              </div>

              <div className="p-4 bg-[#141414] border border-white/10 space-y-2 rounded-sm">
                <p className="font-serif font-bold text-[#FAF9F6] text-base">Framed Hardwood Editions</p>
                <p className="text-xs text-[#A7A096]">
                  Constructed in custom wooden shipping crates with shock-absorbent corner guards and Tru Vue anti-shatter glass protection.
                </p>
              </div>
            </div>
          </section>

          {/* Transit Times */}
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">2. Estimated Delivery Windows</h2>
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-[#141414] border border-white/5 flex items-center justify-between">
                <div>
                  <strong className="text-[#FAF9F6]">Monrovia & Greater Liberia:</strong>
                  <span className="text-[#A7A096] ml-2">Sinkor, Mamba Point, Paynesville, Robertsport, Buchanan</span>
                </div>
                <span className="text-[#C6A66B] font-mono shrink-0">1 — 3 Business Days</span>
              </div>

              <div className="p-3 bg-[#141414] border border-white/5 flex items-center justify-between">
                <div>
                  <strong className="text-[#FAF9F6]">West Africa Regional (ECOWAS):</strong>
                  <span className="text-[#A7A096] ml-2">Ghana, Nigeria, Sierra Leone, Ivory Coast via DHL Express</span>
                </div>
                <span className="text-[#C6A66B] font-mono shrink-0">3 — 5 Business Days</span>
              </div>

              <div className="p-3 bg-[#141414] border border-white/5 flex items-center justify-between">
                <div>
                  <strong className="text-[#FAF9F6]">United States & European Diaspora:</strong>
                  <span className="text-[#A7A096] ml-2">Insured air courier with real-time tracking</span>
                </div>
                <span className="text-[#C6A66B] font-mono shrink-0">4 — 7 Business Days</span>
              </div>
            </div>
          </section>

          {/* 30-Day Guarantee */}
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">3. 30-Day Gallery Return Guarantee</h2>
            <p>
              We want you to love the presence of the artwork on your wall. If you are not completely enchanted with the paper tone or framing finish, you may return the artwork in its original archival packaging within 30 days for a full refund or exchange.
            </p>
            <p>
              In the rare event that a courier damages a frame in transit, we will immediately produce and dispatch a priority replacement print at zero cost to you.
            </p>
          </section>

          <div className="p-6 bg-[#141414] border border-white/10 rounded-sm space-y-2 text-xs">
            <h3 className="font-serif text-lg text-[#FAF9F6]">Logistics & Tracking Desk</h3>
            <p className="text-[#A7A096]">
              Have questions regarding white-glove courier delivery in Monrovia or international tracking?<br />
              Email: <span className="text-[#C6A66B]">shipping@homieimagestudio.com</span> • Tel: +231 77 000 8492
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
