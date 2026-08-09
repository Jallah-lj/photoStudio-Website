'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';

export default function TermsOfCommissionPage() {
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
            <FileText className="w-3.5 h-3.5" />
            <span>Artist & Client Agreement</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF9F6] tracking-tight font-normal">
            Terms of Commission
          </h1>
          <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
            Standard Commission Agreement & Copyright Protocols • Homie Image Studio (Liberia & Worldwide)
          </p>
        </div>

        <div className="space-y-10 text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">1. Reservation & Deposit Policy</h2>
            <p>
              To secure a specific calendar date for portraiture, wedding coverage, or commercial filming, a non-refundable reservation retainer (as outlined in each package tier) is due at booking.
            </p>
            <p>
              The remaining balance is payable prior to or on the date of the shoot via Mobile Money (Lonestar MTN / Orange Money), Credit Card, or Bank Wire.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">2. Rescheduling & Weather Accommodations</h2>
            <p>
              We understand that coastal tropical weather in Robertsport and Monrovia can be unpredictable. Outdoor sessions impacted by severe weather conditions may be rescheduled to an alternate daylight window at zero penalty.
            </p>
            <p>
              Clients may reschedule their session with at least 7 days advance notice without forfeiting their deposit.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">3. Copyright & Usage Rights</h2>
            <p>
              <strong>Personal & Family Commissions:</strong> Clients receive perpetual, unrestricted personal print and digital reproduction rights. You may share high-resolution files on social media, print personal albums, and create home wall art.
            </p>
            <p>
              <strong>Commercial & Editorial Campaigns:</strong> Commercial packages include worldwide advertising, press, billboard, and web licensing as defined in your commercial brief.
            </p>
            <p>
              <strong>Artist Moral Rights:</strong> Homie Image Studio retains the moral authorship rights to the underlying creative works.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">4. Production & Delivery Turnaround</h2>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li><strong>Sneak Peek Highlights:</strong> Curated teaser files delivered within 48 hours.</li>
              <li><strong>Complete Master Digital Vault:</strong> Delivered within 2 to 3 weeks following color grading.</li>
              <li><strong>Archival Physical Prints & Framing:</strong> Handcrafted and crated within 7 to 14 business days.</li>
            </ul>
          </section>

          <div className="p-6 bg-[#141414] border border-white/10 rounded-sm space-y-2 text-xs">
            <h3 className="font-serif text-lg text-[#FAF9F6]">Commission Concierge</h3>
            <p className="text-[#A7A096]">
              Questions regarding bespoke contracts or international travel riders?<br />
              Email: <span className="text-[#C6A66B]">concierge@homieimagestudio.com</span> • Tel: +231 77 000 8492
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
