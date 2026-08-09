'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    discountAmount,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    shippingAmount,
    freeShippingThreshold,
    amountAwayFromFreeShipping,
    taxAmount,
    total,
    itemCount,
  } = useCart();

  const { formatPrice } = useCurrency();
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ success: boolean; message: string } | null>(null);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.success) {
      setPromoInput('');
    }
  };

  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0B0B0B]/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#121212] border-l border-[#FAF9F6]/10 text-[#FAF9F6] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-[#FAF9F6]/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C6A66B]" />
              <h2 className="font-serif text-xl tracking-wide text-[#FAF9F6]">
                Your Collector Cart ({itemCount})
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 text-[#A7A096] hover:text-[#FAF9F6] transition-colors rounded-sm"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-[#181818] px-5 py-3 border-b border-[#FAF9F6]/5">
            {amountAwayFromFreeShipping > 0 ? (
              <div className="space-y-1.5">
                <p className="text-xs text-[#A7A096]">
                  Add <span className="text-[#C6A66B] font-semibold">{formatPrice(amountAwayFromFreeShipping)}</span> more for{' '}
                  <span className="text-[#FAF9F6] font-medium">Free Worldwide Insured Shipping</span>
                </p>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#C6A66B] h-full transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-[#C6A66B]">
                <ShieldCheck className="w-4 h-4 text-[#C6A66B]" />
                <span className="font-medium">You’ve unlocked Free Worldwide Insured Shipping!</span>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-white/5 flex items-center justify-center text-[#A7A096]">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg text-[#FAF9F6]">Your cart is currently empty</h3>
                <p className="text-xs text-[#A7A096] max-w-xs mx-auto">
                  Explore our limited edition museum prints, framing collections, or book an editorial studio session.
                </p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="inline-block px-5 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors"
                >
                  Explore Storefront
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 bg-[#181818] border border-white/5 flex gap-3.5 relative group"
                >
                  <div className="relative w-16 h-20 bg-black shrink-0 overflow-hidden border border-white/10">
                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                  </div>

                  <div className="flex-1 overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-sm text-[#FAF9F6] truncate">{item.title}</h4>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[#A7A096] hover:text-red-400 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#A7A096] mt-0.5">
                        {item.size.label} • {item.frame.name}
                      </p>
                      <p className="text-[10px] text-[#C6A66B] uppercase tracking-wider">{item.material.name}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-white/10 bg-black/40">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-[#A7A096] hover:text-[#FAF9F6] transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-sans text-[#FAF9F6]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-[#A7A096] hover:text-[#FAF9F6] transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-serif text-sm text-[#FAF9F6]">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Calculations & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#FAF9F6]/10 bg-[#0e0e0e] space-y-4">
              {/* Promo Code Input */}
              <div className="space-y-1.5">
                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-white/5 border border-[#C6A66B]/30 px-3 py-1.5 text-xs text-[#C6A66B]">
                    <div className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" />
                      <span>Code applied: <strong className="uppercase">{appliedPromo}</strong></span>
                    </div>
                    <button
                      onClick={removePromoCode}
                      className="text-[10px] uppercase tracking-widest text-[#A7A096] hover:text-red-400"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code (e.g. HOMIE10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="bg-[#181818] border border-white/10 px-3 py-1.5 text-xs text-[#FAF9F6] placeholder-[#A7A096]/60 uppercase tracking-wider flex-1 focus:outline-none focus:border-[#C6A66B]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-xs font-sans uppercase tracking-wider transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {promoFeedback && !appliedPromo && (
                  <p className={`text-[10px] ${promoFeedback.success ? 'text-green-400' : 'text-red-400'}`}>
                    {promoFeedback.message}
                  </p>
                )}
              </div>

              {/* Price Line Breakdown */}
              <div className="space-y-1.5 text-xs text-[#A7A096]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#FAF9F6]">{formatPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#C6A66B]">
                    <span>Collector Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insured Packaging & Shipping</span>
                  <span className="text-[#FAF9F6]">
                    {shippingAmount === 0 ? 'FREE' : formatPrice(shippingAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Gallery Tax</span>
                  <span className="text-[#FAF9F6]">{formatPrice(taxAmount)}</span>
                </div>
                <div className="flex justify-between text-sm font-serif text-[#FAF9F6] pt-2 border-t border-white/10 font-semibold">
                  <span>Estimated Total</span>
                  <span className="text-[#C6A66B] text-base">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Checkout Action Button */}
              <div className="space-y-2 pt-2">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors"
                >
                  <span>Proceed to Gallery Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full text-center text-xs uppercase tracking-widest text-[#A7A096] hover:text-[#FAF9F6] py-1"
                >
                  Continue Browsing
                </button>
              </div>

              {/* Archival Security Badge */}
              <div className="flex items-center justify-center gap-2 text-[10px] text-[#A7A096]/80 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>100-Year Archival Guarantee • Insured Transit</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
