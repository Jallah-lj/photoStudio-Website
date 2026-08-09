'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Gift, ShoppingBag, Sparkles, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { PRODUCTS } from '@/data/products';

const DENOMINATIONS = [100, 250, 500, 1000, 2500];

export default function GiftCardsPage() {
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();

  const [selectedAmount, setSelectedAmount] = useState<number>(250);
  const [recipientName, setRecipientName] = useState('Elena Vance');
  const [senderName, setSenderName] = useState('Julian Delacroix');
  const [personalMessage, setPersonalMessage] = useState(
    'For your upcoming milestone. May this frame moments that live beyond the moment.'
  );

  const voucherProduct = PRODUCTS[0];

  const handleAddVoucherToCart = () => {
    // Add voucher to cart
    addItem(
      voucherProduct,
      { id: `voucher-${selectedAmount}`, label: `Gift Voucher ($${selectedAmount})`, dimensions: 'Digital + Luxury Foil Presentation Box', priceModifier: selectedAmount - voucherProduct.basePrice },
      voucherProduct.materials[0],
      voucherProduct.frames[0],
      1
    );
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5" />
            <span>Studio Heirlooms & Commissions</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#FAF9F6] tracking-tight font-normal">
            Fine Art Gift Vouchers
          </h1>
          <p className="text-sm sm:text-base text-[#A7A096] font-light leading-relaxed">
            Give the enduring gift of museum-grade fine art prints or an intimate editorial portrait session. Delivered instantly via digital certificate and optional gold-embossed presentation box.
          </p>
        </div>

        {/* Interactive Voucher Configurator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Real-Time Foil Certificate Preview (6 Columns) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-8 sm:p-12 bg-gradient-to-br from-[#181818] via-[#121212] to-[#0A0A0A] border-2 border-[#C6A66B]/50 rounded-sm shadow-2xl space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 font-serif text-8xl text-white/5 pointer-events-none select-none font-bold">
                HOMIE
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="font-serif text-xl tracking-[0.2em] text-[#FAF9F6] font-bold">HOMIE</span>
                  <span className="text-[9px] tracking-[0.3em] text-[#A7A096] uppercase block">IMAGE STUDIO</span>
                </div>
                <span className="font-serif text-3xl text-[#C6A66B] font-bold">
                  {formatPrice(selectedAmount)}
                </span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-mono text-[#A7A096]">Presented To</span>
                  <p className="font-serif text-2xl text-[#FAF9F6] mt-0.5">{recipientName || 'Recipient Name'}</p>
                </div>

                <p className="font-serif text-sm text-[#FAF9F6] italic leading-relaxed pt-2 border-t border-white/5">
                  “{personalMessage || 'Your message here...'}”
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/10 text-[10px] font-mono text-[#A7A096]">
                  <span>From: <strong className="text-[#FAF9F6]">{senderName || 'Sender'}</strong></span>
                  <span className="text-[#C6A66B]">VALID FOR ALL PRINTS & SESSIONS</span>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-[#A7A096] text-center italic font-serif">
              Includes physical gold-foil embossed certificate sent via express courier or instant digital vault delivery.
            </p>
          </div>

          {/* Right: Denomination & Personalization Form (6 Columns) */}
          <div className="lg:col-span-6 bg-[#141414] border border-white/10 p-8 sm:p-10 space-y-6 rounded-sm shadow-2xl">
            {/* Amount Buttons */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#FAF9F6] font-medium block">
                Select Voucher Amount
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {DENOMINATIONS.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setSelectedAmount(amt)}
                    className={`py-3 text-xs border text-center transition-all rounded-sm ${
                      selectedAmount === amt
                        ? 'border-[#C6A66B] bg-[#C6A66B] text-[#0B0B0B] font-bold shadow-md'
                        : 'border-white/10 text-[#A7A096] hover:border-white/30'
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipient & Sender */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Recipient Name</label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Your Name (Sender)</label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>
            </div>

            {/* Custom Message */}
            <div className="text-xs">
              <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Personal Message</label>
              <textarea
                rows={3}
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
              />
            </div>

            {/* Add to Cart */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <button
                onClick={handleAddVoucherToCart}
                className="w-full py-4 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2 shadow-2xl"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Voucher to Cart ({formatPrice(selectedAmount)})</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#A7A096]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>Never Expires • Valid for Prints, Framing & Studio Sessions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
