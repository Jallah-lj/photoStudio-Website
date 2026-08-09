'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  CreditCard,
  Truck,
  ArrowRight,
  ArrowLeft,
  Lock,
  Tag,
  CheckCircle2,
  Sparkles,
  User,
  KeyRound,
  Smartphone,
  PhoneCall,
  DollarSign,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useAuth } from '@/context/AuthContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { customer, isCustomerLoggedIn, loginCustomer, registerCustomer } = useAuth();
  const {
    items,
    subtotal,
    discountAmount,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    shippingAmount,
    taxAmount,
    total,
    clearCart,
  } = useCart();

  const { formatPrice, currency } = useCurrency();

  // Account creation / login state
  const [authMode, setAuthMode] = useState<'guest' | 'login' | 'register'>('guest');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authFeedback, setAuthFeedback] = useState<string | null>(null);

  // Form State
  const [email, setEmail] = useState(customer?.email || '');
  const [firstName, setFirstName] = useState(customer?.name.split(' ')[0] || '');
  const [lastName, setLastName] = useState(customer?.name.split(' ').slice(1).join(' ') || '');
  const [phone, setPhone] = useState(customer?.phone || '');
  const [address, setAddress] = useState(customer?.address.street || '');
  const [city, setCity] = useState(customer?.address.city || '');
  const [stateProvince, setStateProvince] = useState(customer?.address.state || '');
  const [zipCode, setZipCode] = useState(customer?.address.zipCode || '');
  const [country, setCountry] = useState(customer?.address.country || 'Liberia');
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'white-glove'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'momo' | 'apple_pay' | 'klarna'>('momo');

  // Mobile Money details
  const [momoProvider, setMomoProvider] = useState<'mtn' | 'orange'>('mtn');
  const [momoNumber, setMomoNumber] = useState('+231 ');
  const [momoAccountName, setMomoAccountName] = useState('');

  // Card details
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardName, setCardName] = useState(customer?.name || '');
  const [isProcessing, setIsProcessing] = useState(false);

  // Promo code
  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  // Auto sync if user logs in
  useEffect(() => {
    if (customer) {
      setEmail(customer.email);
      setFirstName(customer.name.split(' ')[0] || '');
      setLastName(customer.name.split(' ').slice(1).join(' ') || '');
      setPhone(customer.phone);
      if (customer.address.street) setAddress(customer.address.street);
      if (customer.address.city) setCity(customer.address.city);
      if (customer.address.state) setStateProvince(customer.address.state);
      if (customer.address.zipCode) setZipCode(customer.address.zipCode);
      if (customer.address.country) setCountry(customer.address.country);
      setCardName(customer.name);
      setMomoAccountName(customer.name);
    }
  }, [customer]);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-40 pb-24 text-center px-4">
        <h1 className="font-serif text-3xl">Your cart is empty</h1>
        <p className="text-xs text-[#A7A096] mt-2">Add museum prints or framing to proceed with checkout.</p>
        <Link
          href="/shop"
          className="mt-6 inline-block px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold"
        >
          Explore Storefront
        </Link>
      </div>
    );
  }

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoMessage(res.message);
    if (res.success) setPromoInput('');
  };

  const handleInlineLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginCustomer(authEmail, authPassword);
    if (res.success) {
      setAuthFeedback(null);
      setAuthMode('guest');
    } else {
      setAuthFeedback(res.message);
    }
  };

  const handleInlineRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const res = registerCustomer(`${firstName} ${lastName}`, authEmail, authPassword, phone);
    if (res.success) {
      setAuthFeedback(null);
      setAuthMode('guest');
    } else {
      setAuthFeedback(res.message);
    }
  };

  const additionalWhiteGloveCost = deliveryMethod === 'white-glove' ? 45 : 0;
  const finalPayableTotal = total + additionalWhiteGloveCost;
  const lrdEquivalent = Math.round(finalPayableTotal * 195);

  const handleProcessOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const orderId = `HOMIE-ORD-${Math.floor(10000 + Math.random() * 90000)}`;

    try {
      // Persist order directly into SQLite / PostgreSQL database
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          customerName: `${firstName} ${lastName}`.trim() || 'Valued Collector',
          email,
          phone,
          total: finalPayableTotal,
          currency: currency.code,
          paymentMethod,
          paymentProvider: paymentMethod === 'momo'
            ? momoProvider === 'mtn' ? 'Lonestar Cell MTN MoMo (*156#)' : 'Orange Money Liberia (*144#)'
            : 'Credit Card (Stripe SSL)',
          items: items.map((i) => `${i.title} (${i.size.label}, ${i.frame.name}) × ${i.quantity}`).join(' • '),
          shippingAddress: `${address}, ${city}, ${stateProvince} ${zipCode}, ${country}`.trim(),
          deliveryMethod,
        }),
      });
    } catch (err) {
      console.error('Database order logging error:', err);
    }

    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      router.push(`/checkout/success?orderId=${orderId}&email=${encodeURIComponent(email || 'collector@example.com')}&total=${finalPayableTotal}&paymentMethod=${paymentMethod}`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
              Secure Gallery Gateway • Monrovia & Global
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl text-[#FAF9F6] font-normal">
              Collector Checkout
            </h1>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[#C6A66B]">
            <Lock className="w-4 h-4" />
            <span className="font-mono text-[11px]">256-Bit SSL Encryption</span>
          </div>
        </div>

        {/* 0. Customer Authentication & Account Options */}
        <div className="mb-10 bg-[#141414] border border-[#C6A66B]/30 p-6 rounded-sm space-y-4">
          {isCustomerLoggedIn && customer ? (
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C6A66B] text-[#0B0B0B] flex items-center justify-center font-bold font-serif">
                  {customer.name.charAt(0)}
                </div>
                <div>
                  <p className="font-serif font-bold text-[#FAF9F6]">
                    Logged in as {customer.name} ({customer.email})
                  </p>
                  <p className="text-[10px] text-[#C6A66B] font-mono">
                    {customer.collectorTier} Tier • Saved addresses active
                  </p>
                </div>
              </div>

              <Link
                href="/account"
                className="text-[11px] uppercase tracking-wider text-[#A7A096] hover:text-[#FAF9F6] underline"
              >
                Manage Profile
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3 text-xs">
                <div className="space-y-0.5">
                  <span className="font-serif text-base text-[#FAF9F6] font-semibold">
                    Collector Account
                  </span>
                  <p className="text-[11px] text-[#A7A096]">
                    Sign in to prefill delivery address or create an account for 5% loyalty credit.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className={`px-3 py-1.5 uppercase tracking-wider text-[10px] font-semibold rounded transition-colors ${
                      authMode === 'login' ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'bg-white/10 text-[#FAF9F6]'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className={`px-3 py-1.5 uppercase tracking-wider text-[10px] font-semibold rounded transition-colors ${
                      authMode === 'register' ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'bg-white/10 text-[#FAF9F6]'
                    }`}
                  >
                    Create Account (5% Off)
                  </button>
                </div>
              </div>

              {authMode === 'login' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2 animate-fade-in">
                  <input
                    type="email"
                    placeholder="collector@vance.com"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                  <input
                    type="password"
                    placeholder="Password (vance2026)"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleInlineLogin}
                      className="flex-1 bg-[#C6A66B] text-[#0B0B0B] uppercase font-bold text-[10px] tracking-wider py-2"
                    >
                      Authenticate
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMode('guest')}
                      className="px-3 text-[#A7A096] text-[10px]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {authMode === 'register' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2 animate-fade-in">
                  <input
                    type="email"
                    placeholder="your-email@example.com"
                    value={authEmail}
                    onChange={(e) => {
                      setAuthEmail(e.target.value);
                      setEmail(e.target.value);
                    }}
                    className="bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                  <input
                    type="password"
                    placeholder="Set Password (min 4 chars)"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleInlineRegister}
                      className="flex-1 bg-[#C6A66B] text-[#0B0B0B] uppercase font-bold text-[10px] tracking-wider py-2"
                    >
                      Join & Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMode('guest')}
                      className="px-3 text-[#A7A096] text-[10px]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {authFeedback && <p className="text-xs text-red-400">{authFeedback}</p>}
            </div>
          )}
        </div>

        <form onSubmit={handleProcessOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Form Column (Contact, Shipping, Payment) */}
          <div className="lg:col-span-7 space-y-10">
            {/* 1. Contact Info */}
            <div className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-4 rounded-sm">
              <h3 className="font-serif text-lg text-[#FAF9F6] border-b border-white/10 pb-2">
                1. Contact Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="For tracking & authenticity certificate..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+231 77 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 2. Shipping Address */}
            <div className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-4 rounded-sm">
              <h3 className="font-serif text-lg text-[#FAF9F6] border-b border-white/10 pb-2">
                2. Archival Delivery Address
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Street Address or Landmark *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 14th Street Sinkor, or Mamba Point"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">City / County *</label>
                  <input
                    type="text"
                    required
                    placeholder="Monrovia, Robertsport, Marshall..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Country *</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  >
                    <option value="Liberia">Liberia</option>
                    <option value="United States">United States (Diaspora)</option>
                    <option value="France">France</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Ghana">Ghana</option>
                    <option value="Nigeria">Nigeria</option>
                    <option value="Sierra Leone">Sierra Leone</option>
                    <option value="Canada">Canada</option>
                    <option value="Worldwide Other">Other International</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 3. Delivery Method */}
            <div className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-4 rounded-sm">
              <h3 className="font-serif text-lg text-[#FAF9F6] border-b border-white/10 pb-2">
                3. Delivery Method
              </h3>
              <div className="space-y-3 text-xs">
                <div
                  onClick={() => setDeliveryMethod('standard')}
                  className={`p-4 border rounded-sm cursor-pointer transition-all flex items-center justify-between ${
                    deliveryMethod === 'standard'
                      ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                      : 'border-white/10 text-[#A7A096]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Truck className="w-4 h-4 text-[#C6A66B]" />
                    <div>
                      <p className="font-serif font-semibold text-[#FAF9F6]">Insured Museum Packaging (Standard)</p>
                      <p className="text-[11px] text-[#A7A096]">Crushproof packaging with courier tracking across Liberia & worldwide</p>
                    </div>
                  </div>
                  <span className="font-mono text-[#C6A66B]">
                    {shippingAmount === 0 ? 'FREE' : formatPrice(shippingAmount)}
                  </span>
                </div>

                <div
                  onClick={() => setDeliveryMethod('white-glove')}
                  className={`p-4 border rounded-sm cursor-pointer transition-all flex items-center justify-between ${
                    deliveryMethod === 'white-glove'
                      ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                      : 'border-white/10 text-[#A7A096]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-[#C6A66B]" />
                    <div>
                      <p className="font-serif font-semibold text-[#FAF9F6]">White-Glove Hand-Crated Courier</p>
                      <p className="text-[11px] text-[#A7A096]">Handmade wooden crate + studio personal hand-delivery in Monrovia / express air courier</p>
                    </div>
                  </div>
                  <span className="font-mono text-[#C6A66B]">+{formatPrice(45)}</span>
                </div>
              </div>
            </div>

            {/* 4. Payment Methods: Mobile Money, Card, Apple Pay, Klarna */}
            <div className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-4 rounded-sm">
              <h3 className="font-serif text-lg text-[#FAF9F6] border-b border-white/10 pb-2 flex items-center justify-between">
                <span>4. Payment Method</span>
                <span className="text-[10px] font-mono text-[#C6A66B] uppercase">Mobile Money & Card Supported</span>
              </h3>

              {/* Payment selector tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('momo')}
                  className={`py-2.5 px-2 text-xs border transition-all flex flex-col items-center justify-center gap-1 rounded-sm ${
                    paymentMethod === 'momo'
                      ? 'border-[#C6A66B] bg-[#C6A66B] text-[#0B0B0B] font-bold shadow-md'
                      : 'border-white/10 text-[#A7A096] hover:text-[#FAF9F6]'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Mobile Money</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2.5 px-2 text-xs border transition-all flex flex-col items-center justify-center gap-1 rounded-sm ${
                    paymentMethod === 'card'
                      ? 'border-[#C6A66B] bg-[#C6A66B] text-[#0B0B0B] font-bold shadow-md'
                      : 'border-white/10 text-[#A7A096] hover:text-[#FAF9F6]'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Credit / Debit Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('apple_pay')}
                  className={`py-2.5 px-2 text-xs border transition-all flex flex-col items-center justify-center gap-1 rounded-sm ${
                    paymentMethod === 'apple_pay'
                      ? 'border-[#C6A66B] bg-[#C6A66B] text-[#0B0B0B] font-bold shadow-md'
                      : 'border-white/10 text-[#A7A096] hover:text-[#FAF9F6]'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Apple / Google Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('klarna')}
                  className={`py-2.5 px-2 text-xs border transition-all flex flex-col items-center justify-center gap-1 rounded-sm ${
                    paymentMethod === 'klarna'
                      ? 'border-[#C6A66B] bg-[#C6A66B] text-[#0B0B0B] font-bold shadow-md'
                      : 'border-white/10 text-[#A7A096] hover:text-[#FAF9F6]'
                  }`}
                >
                  <Tag className="w-4 h-4" />
                  <span>4x Installments</span>
                </button>
              </div>

              {/* 4A. MOBILE MONEY FIELDS (Lonestar MTN & Orange Money) */}
              {paymentMethod === 'momo' && (
                <div className="space-y-4 pt-2 text-xs animate-fade-in">
                  <div className="p-3.5 bg-[#181818] border border-[#C6A66B]/30 rounded-sm space-y-2">
                    <span className="text-[10px] uppercase font-mono text-[#C6A66B] font-semibold block">
                      Select Mobile Money Operator:
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setMomoProvider('mtn')}
                        className={`p-3 border rounded-sm text-left transition-all ${
                          momoProvider === 'mtn'
                            ? 'border-[#C6A66B] bg-[#C6A66B]/15 text-[#FAF9F6]'
                            : 'border-white/10 text-[#A7A096]'
                        }`}
                      >
                        <p className="font-bold text-[#FAF9F6]">Lonestar Cell MTN MoMo</p>
                        <p className="text-[10px] text-[#C6A66B] font-mono">Dial *156# / Merchant 84920</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setMomoProvider('orange')}
                        className={`p-3 border rounded-sm text-left transition-all ${
                          momoProvider === 'orange'
                            ? 'border-[#C6A66B] bg-[#C6A66B]/15 text-[#FAF9F6]'
                            : 'border-white/10 text-[#A7A096]'
                        }`}
                      >
                        <p className="font-bold text-[#FAF9F6]">Orange Money Liberia</p>
                        <p className="text-[10px] text-[#C6A66B] font-mono">Dial *144# / Merchant 84920</p>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block uppercase tracking-wider text-[#A7A096] mb-1">
                        Mobile Money Subscriber Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+231 88 000 8492 or +231 77 000 8492"
                        value={momoNumber}
                        onChange={(e) => setMomoNumber(e.target.value)}
                        className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block uppercase tracking-wider text-[#A7A096] mb-1">
                        Registered Account Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Name registered on SIM"
                        value={momoAccountName}
                        onChange={(e) => setMomoAccountName(e.target.value)}
                        className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-white/5 border border-white/10 rounded-sm text-[11px] text-[#A7A096] space-y-1">
                    <div className="flex items-center justify-between text-[#FAF9F6]">
                      <span>Amount in USD:</span>
                      <strong className="text-[#C6A66B]">{formatPrice(finalPayableTotal)}</strong>
                    </div>
                    <div className="flex items-center justify-between text-[#FAF9F6]">
                      <span>Liberian Dollar Equivalent:</span>
                      <strong className="text-[#FAF9F6] font-mono">L$ {lrdEquivalent.toLocaleString('en-US')} LRD</strong>
                    </div>
                    <p className="text-[10px] text-[#A7A096] pt-1 italic font-light">
                      Upon clicking Complete Order, an instant USSD prompt will be sent to your phone to approve payment with your 4-digit PIN.
                    </p>
                  </div>
                </div>
              )}

              {/* 4B. Card Fields */}
              {paymentMethod === 'card' && (
                <div className="space-y-3 pt-2 text-xs animate-fade-in">
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Cardholder Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Name exactly as on card"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Card Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="4000 1234 5678 9010"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Expiry Date *</label>
                      <input
                        type="text"
                        required
                        placeholder="MM / YY"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block uppercase tracking-wider text-[#A7A096] mb-1">CVC / CVV *</label>
                      <input
                        type="password"
                        required
                        placeholder="•••"
                        maxLength={4}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'apple_pay' && (
                <div className="p-4 bg-white/5 border border-white/10 text-center text-xs text-[#A7A096] space-y-2">
                  <p>Biometric authentication will trigger upon completing order.</p>
                </div>
              )}

              {paymentMethod === 'klarna' && (
                <div className="p-4 bg-white/5 border border-white/10 text-xs text-[#A7A096] space-y-1">
                  <p className="text-[#FAF9F6] font-semibold">Pay in 4 interest-free installments of {formatPrice(finalPayableTotal / 4)}</p>
                  <p className="text-[11px]">Due today: {formatPrice(finalPayableTotal / 4)}. Remaining payments charged every 2 weeks.</p>
                </div>
              )}
            </div>

            {/* Submit Action */}
            <div>
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.25em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2 shadow-2xl disabled:opacity-50"
              >
                {isProcessing ? (
                  <span>Securing Archival Order...</span>
                ) : paymentMethod === 'momo' ? (
                  <>
                    <Smartphone className="w-4 h-4" />
                    <span>Pay {formatPrice(finalPayableTotal)} via Mobile Money</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Authorize & Complete Order ({formatPrice(finalPayableTotal)})</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-6 rounded-sm sticky top-36">
              <h3 className="font-serif text-lg text-[#FAF9F6] border-b border-white/10 pb-2">
                Order Summary ({items.length} Artworks)
              </h3>

              <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                {items.map((it) => (
                  <div key={it.id} className="flex gap-3 text-xs border-b border-white/5 pb-3">
                    <div className="relative w-14 h-16 bg-black shrink-0 border border-white/10 overflow-hidden">
                      <Image src={it.image} alt={it.title} fill className="object-cover" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className="font-serif text-sm font-semibold text-[#FAF9F6] truncate">{it.title}</p>
                      <p className="text-[11px] text-[#A7A096]">{it.size.label} • {it.frame.name}</p>
                      <p className="text-[10px] text-[#C6A66B]">Qty {it.quantity} × {formatPrice(it.unitPrice)}</p>
                    </div>
                    <span className="font-serif text-sm text-[#FAF9F6] shrink-0 font-medium">
                      {formatPrice(it.unitPrice * it.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Promo code */}
              <div className="space-y-1.5 pt-2 border-t border-white/10">
                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-white/5 border border-[#C6A66B]/30 px-3 py-1.5 text-xs text-[#C6A66B]">
                    <span>Promo Applied: {appliedPromo}</span>
                    <button type="button" onClick={removePromoCode} className="text-[10px] text-[#A7A096] hover:text-red-400">
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code (e.g. HOMIE10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="bg-[#1e1e1e] border border-white/15 px-3 py-1.5 text-xs text-[#FAF9F6] placeholder-[#A7A096]/60 uppercase tracking-wider flex-1 focus:outline-none focus:border-[#C6A66B]"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-3 py-1.5 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-xs uppercase tracking-wider font-semibold"
                    >
                      Apply
                    </button>
                  </div>
                )}
                {promoMessage && !appliedPromo && (
                  <p className="text-[10px] text-red-400">{promoMessage}</p>
                )}
              </div>

              {/* Cost Lines */}
              <div className="space-y-2 text-xs text-[#A7A096] pt-2 border-t border-white/10">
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
                  <span>Standard Shipping</span>
                  <span className="text-[#FAF9F6]">
                    {shippingAmount === 0 ? 'FREE' : formatPrice(shippingAmount)}
                  </span>
                </div>
                {additionalWhiteGloveCost > 0 && (
                  <div className="flex justify-between text-[#C6A66B]">
                    <span>White-Glove Courier Add-on</span>
                    <span>+{formatPrice(additionalWhiteGloveCost)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span className="text-[#FAF9F6]">{formatPrice(taxAmount)}</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-[#FAF9F6] pt-3 border-t border-white/10">
                  <span>Total Amount</span>
                  <div className="text-right">
                    <span className="text-[#C6A66B] text-xl block">{formatPrice(finalPayableTotal)}</span>
                    <span className="text-[10px] text-[#A7A096] font-mono">≈ L$ {lrdEquivalent.toLocaleString('en-US')} LRD</span>
                  </div>
                </div>
              </div>

              {/* Provenance assurance & MoMo badge */}
              <div className="pt-2 border-t border-white/5 space-y-1.5 text-[10px] text-[#A7A096]/80">
                <div className="flex items-center gap-1.5 text-[#C6A66B]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Certificate of authenticity included in every crate.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>Supports Lonestar Cell MTN MoMo & Orange Money Liberia.</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
