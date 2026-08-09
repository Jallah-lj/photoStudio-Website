'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, CheckCircle2, Award, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';

export default function ReviewsPage() {
  const [filterType, setFilterType] = useState('All');
  const [writeReviewOpen, setWriteReviewOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [sessionType, setSessionType] = useState('Portrait Session');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filterOptions = ['All', 'Wedding', 'Portrait', 'Couples', 'Fine Art Print'];

  const filteredReviews = filterType === 'All'
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) =>
        t.sessionType.toLowerCase().includes(filterType.toLowerCase())
      );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setWriteReviewOpen(false);
      setSubmitted(false);
      setAuthor('');
      setLocation('');
      setComment('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold font-mono">
              Verified Collector Impressions
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF9F6] tracking-tight font-normal">
              Client & Collector Reviews
            </h1>
            <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
              Read uncensored feedback from couples, art architects, novelists, and patrons who commissioned our darkroom and lenses.
            </p>
          </div>

          {/* Aggregate Rating Score Card */}
          <div className="p-6 bg-[#141414] border border-[#C6A66B]/30 rounded-sm text-right space-y-1 shrink-0">
            <div className="flex items-center justify-end gap-1 text-[#C6A66B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#C6A66B]" />
              ))}
            </div>
            <span className="font-serif text-3xl text-[#FAF9F6] font-bold">4.98 / 5.0</span>
            <p className="text-[10px] text-[#A7A096] font-mono">450+ Verified Global Commissions</p>
          </div>
        </div>

        {/* Filters & Write Review Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 text-xs scrollbar-none">
            {filterOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setFilterType(opt)}
                className={`px-4 py-2 uppercase tracking-widest text-[11px] rounded-full transition-all ${
                  filterType === opt
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-semibold'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <button
            onClick={() => setWriteReviewOpen(true)}
            className="px-6 py-2.5 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold transition-colors shrink-0"
          >
            Submit Collector Review
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((item) => (
            <div
              key={item.id}
              className="bg-[#141414] border border-white/10 p-8 flex flex-col justify-between space-y-6 shadow-xl relative group hover:border-[#C6A66B]/50 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#C6A66B]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C6A66B]" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase font-mono text-[#A7A096]">{item.date}</span>
                </div>

                <p className="font-serif text-lg text-[#FAF9F6] leading-relaxed italic">
                  “{item.quote}”
                </p>

                <div className="p-3 bg-white/5 border border-white/5 text-[11px] font-mono text-[#A7A096]">
                  <span>Photographer Note: </span>
                  <span className="text-[#C6A66B]">{item.photographerNote}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/20 bg-black shrink-0">
                  <Image src={item.image} alt={item.client} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-serif text-sm text-[#FAF9F6] font-semibold">{item.client}</h4>
                  <p className="text-xs text-[#A7A096]">{item.partner} • {item.location}</p>
                  <span className="text-[10px] uppercase font-mono text-[#C6A66B]">{item.sessionType}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Write Review Modal */}
        {writeReviewOpen && (
          <div className="fixed inset-0 z-50 bg-[#0B0B0B]/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#141414] border border-white/15 p-8 max-w-lg w-full rounded-sm shadow-2xl space-y-4 text-xs">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">Submit Collector Review</h3>
              {submitted ? (
                <div className="p-4 bg-[#C6A66B]/10 border border-[#C6A66B] text-[#C6A66B] text-center">
                  Thank you! Your verified collector review has been recorded.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="e.g. Marc Laurent"
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">City, Country</label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Paris, France"
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Commission Type</label>
                    <select
                      value={sessionType}
                      onChange={(e) => setSessionType(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    >
                      <option value="Portrait Session">Editorial Portrait Session</option>
                      <option value="Destination Wedding">Destination Wedding</option>
                      <option value="Fine Art Print">Fine Art Archival Print</option>
                      <option value="Couples Session">Couples & Engagement</option>
                      <option value="Commercial Campaign">Commercial Campaign</option>
                    </select>
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Your Review</label>
                    <textarea
                      rows={4}
                      required
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Describe your session experience or the presence of the print in your home..."
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setWriteReviewOpen(false)}
                      className="px-4 py-2 text-[#A7A096] hover:text-[#FAF9F6]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] font-semibold uppercase tracking-widest"
                    >
                      Submit Review
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
