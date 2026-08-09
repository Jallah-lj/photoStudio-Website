'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, ShieldCheck, Download, Package, Truck, ArrowRight, Printer, Sparkles, Smartphone } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams?.get('orderId') || 'HOMIE-ORD-84920';
  const email = searchParams?.get('email') || 'collector@example.com';
  const total = Number(searchParams?.get('total') || '145');
  const paymentMethod = searchParams?.get('paymentMethod') || 'momo';

  const { formatPrice } = useCurrency();

  const printReceipt = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header Celebration */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#C6A66B]/20 text-[#C6A66B] flex items-center justify-center mx-auto border border-[#C6A66B]">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
          Archival Order Confirmed
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6] font-normal">
          Thank you for your commission.
        </h1>
        <p className="text-xs sm:text-sm text-[#A7A096] max-w-md mx-auto font-light leading-relaxed">
          Your print order <strong className="text-[#FAF9F6]">{orderId}</strong> has been transmitted to our master darkroom in Sinkor.
        </p>

        {paymentMethod === 'momo' && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#C6A66B]/15 border border-[#C6A66B]/30 rounded-sm text-xs font-mono text-[#C6A66B]">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Paid via Mobile Money (Lonestar Cell MTN / Orange Money)</span>
          </div>
        )}
      </div>

      {/* Certificate of Authenticity Preview Card */}
      <div className="p-8 bg-[#141414] border border-[#C6A66B]/40 rounded-sm space-y-6 relative shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 font-serif text-8xl pointer-events-none select-none">
          HOMIE
        </div>

        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="space-y-0.5">
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono">
              Official Provenance Document • Monrovia
            </span>
            <h3 className="font-serif text-xl text-[#FAF9F6]">Certificate of Authenticity</h3>
          </div>
          <div className="w-10 h-10 rounded-full border border-[#C6A66B] bg-[#C6A66B]/10 flex items-center justify-center text-[9px] font-mono text-[#C6A66B]">
            SEAL
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-[#A7A096]">
          <div>
            <span className="block text-[10px] uppercase text-[#C6A66B]">Order Serial</span>
            <span className="text-[#FAF9F6]">{orderId}</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase text-[#C6A66B]">Paper Standard</span>
            <span className="text-[#FAF9F6]">Hahnemühle 308gsm</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase text-[#C6A66B]">Pigment Inks</span>
            <span className="text-[#FAF9F6]">Epson UltraChrome</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase text-[#C6A66B]">Lightfastness</span>
            <span className="text-[#FAF9F6]">100+ Years</span>
          </div>
        </div>

        <p className="text-[11px] text-[#A7A096] italic font-serif leading-relaxed border-t border-white/5 pt-4">
          This document certifies that the artwork produced under serial {orderId} is a genuine edition crafted by Homie Image Studio under museum pigment standards and inspected by our lead printmaker in Sinkor, Monrovia.
        </p>
      </div>

      {/* Production & Courier Timeline */}
      <div className="p-6 bg-[#121212] border border-white/10 rounded-sm space-y-4 text-xs">
        <h4 className="font-serif text-base text-[#FAF9F6]">Production & Delivery Milestones</h4>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2 font-mono text-[11px]">
          <div className="p-3 bg-white/5 border border-[#C6A66B]/40 space-y-1">
            <span className="text-[#C6A66B] font-bold">1. Pigment Print</span>
            <p className="text-[10px] text-[#A7A096]">Printing in 12-color mineral ink (24-48h)</p>
          </div>
          <div className="p-3 bg-white/5 border border-white/5 space-y-1">
            <span className="text-[#FAF9F6] font-bold">2. Hand Framing</span>
            <p className="text-[10px] text-[#A7A096]">Hardwood assembly & UV glass mount (48h)</p>
          </div>
          <div className="p-3 bg-white/5 border border-white/5 space-y-1">
            <span className="text-[#FAF9F6] font-bold">3. Crated Courier</span>
            <p className="text-[10px] text-[#A7A096]">Insured dispatch with tracking</p>
          </div>
          <div className="p-3 bg-white/5 border border-white/5 space-y-1">
            <span className="text-[#FAF9F6] font-bold">4. Home Delivery</span>
            <p className="text-[10px] text-[#A7A096]">Arrival at your destination</p>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
        <button
          onClick={printReceipt}
          className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/20 text-[#FAF9F6] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4 text-[#C6A66B]" />
          <span>Print Collector Invoice</span>
        </button>

        <Link
          href="/portfolio"
          className="w-full sm:w-auto px-8 py-3 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] text-center"
        >
          Return to Portfolio Archive
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <Suspense fallback={<div className="text-center py-20 text-[#A7A096]">Loading Order Receipt...</div>}>
        <CheckoutSuccessContent />
      </Suspense>
    </div>
  );
}
