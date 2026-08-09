'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Calendar,
  Sparkles,
  MessageSquare,
} from 'lucide-react';

export default function ContactPage() {
  const [inquiryType, setInquiryType] = useState('Portrait');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('$500 — $2,000');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const inquiryCategories = [
    'Portrait',
    'Liberian Wedding',
    'Robertsport Beach',
    'Commercial',
    'Video & Film',
    'Print Order',
    'Private Studio Visit',
    'Other',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    try {
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: name,
          email,
          phone,
          category: inquiryType,
          datePreference: eventDate,
          location,
          budget,
          message,
        }),
      });
    } catch (err) {
      console.error('Inquiry sync error:', err);
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header Title */}
        <div className="max-w-3xl space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            Inquiries & Studio Commissions
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#FAF9F6] tracking-tight font-normal">
            Connect with the Atelier
          </h1>
          <p className="text-sm sm:text-base text-[#A7A096] font-light leading-relaxed">
            Whether inquiring about a coastal wedding in Robertsport, an editorial portrait session in our Sinkor daylight loft, or scheduling a private viewing of fine art prints in Monrovia—our team responds within 3 business hours.
          </p>
        </div>

        {/* Main Grid: Left Form, Right Contact & Map Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Form */}
          <div className="lg:col-span-7 bg-[#141414] border border-white/10 p-8 sm:p-10 shadow-2xl rounded-sm">
            {submitted ? (
              <div className="text-center py-16 space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-[#C6A66B]/20 text-[#C6A66B] flex items-center justify-center mx-auto border border-[#C6A66B]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl text-[#FAF9F6]">Message Dispatched</h3>
                <p className="text-xs text-[#A7A096] max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>. Our visual director has received your inquiry for <strong>{inquiryType}</strong> and will contact you at <strong>{email}</strong> shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 text-xs">
                {/* Category Selection */}
                <div className="space-y-2">
                  <label className="block uppercase tracking-wider text-[#FAF9F6] font-medium">
                    Inquiry Category *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {inquiryCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setInquiryType(cat)}
                        className={`px-3 py-1.5 uppercase tracking-wider text-[11px] rounded-sm border transition-all ${
                          inquiryType === cat
                            ? 'border-[#C6A66B] bg-[#C6A66B] text-[#0B0B0B] font-semibold'
                            : 'border-white/10 text-[#A7A096] hover:border-white/30'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Varney Sherman"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="varney@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Phone & Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="+231 77 000 8492"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Preferred Date / Season</label>
                    <input
                      type="text"
                      placeholder="e.g. October 2026 or Dry Season 2027"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Location & Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Location / Venue</label>
                    <input
                      type="text"
                      placeholder="e.g. Sinkor Loft, Robertsport, Mamba Point, Marshall"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Investment Expectation</label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    >
                      <option value="$250 — $500">$250 — $500 (Studio Solo / Fine Art Print)</option>
                      <option value="$500 — $2,000">$500 — $2,000 (Editorial Portrait & Couples)</option>
                      <option value="$2,000 — $5,000">$2,000 — $5,000 (Full Wedding & Commercial)</option>
                      <option value="$5,000+">$5,000+ (Multi-Day Destination Weekend)</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Creative Notes / Vision Details *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about the personalities, aesthetic inspirations, or specific timing..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.25em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2 shadow-xl"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry to Studio</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Information & Locations */}
          <div className="lg:col-span-5 space-y-8">
            {/* Flagship Studio Card */}
            <div className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-4 rounded-sm">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C6A66B] font-mono font-semibold">
                <MapPin className="w-4 h-4" />
                <span>Flagship Studio & Darkroom</span>
              </div>
              <h3 className="font-serif text-2xl text-[#FAF9F6]">Monrovia Atelier</h3>
              <p className="text-xs text-[#A7A096] leading-relaxed font-light">
                14th Street & Tubman Blvd, Sinkor<br />
                Monrovia, Liberia
              </p>

              <div className="space-y-2 text-xs text-[#A7A096] pt-2 border-t border-white/10 font-mono">
                <p className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>Mon – Sat: 08:30 — 18:30</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>+231 77 000 8492 / +231 88 600 8492</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>studio@homieimagestudio.com</span>
                </p>
              </div>
            </div>

            {/* Coastal Suite */}
            <div className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-4 rounded-sm">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C6A66B] font-mono font-semibold">
                <MapPin className="w-4 h-4" />
                <span>Coastal Ocean Suite</span>
              </div>
              <h3 className="font-serif text-2xl text-[#FAF9F6]">Robertsport Atlantic Point</h3>
              <p className="text-xs text-[#A7A096] leading-relaxed font-light">
                Robertsport Surf Sanctuary<br />
                Grand Cape Mount County, Liberia
              </p>
              <p className="text-[11px] text-[#A7A096] italic">
                By appointment for destination wedding celebrations and ocean sunset portraiture.
              </p>
            </div>

            {/* Quick response badge */}
            <div className="p-4 bg-white/5 border border-white/10 rounded-sm text-xs text-[#A7A096] space-y-1">
              <span className="text-[#C6A66B] font-semibold uppercase tracking-wider block">
                Typical Response Speed
              </span>
              <p className="font-light">
                Our concierge desk replies within 3 hours during studio operating windows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
