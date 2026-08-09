'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, Eye, ArrowLeft, Mail } from 'lucide-react';

export default function PrivacyPolicyPage() {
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
            <Lock className="w-3.5 h-3.5" />
            <span>Legal & Data Security</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF9F6] tracking-tight font-normal">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
            Effective Date: August 2026 • Homie Image Studio (Monrovia, Liberia & Worldwide)
          </p>
        </div>

        <div className="space-y-10 text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">1. Photographic Likeness & Image Privacy</h2>
            <p>
              At Homie Image Studio, we treat client portraiture, wedding documentation, and family archives with the utmost discretion. Unreleased raw files and client proofs remain in encrypted offline studio vaults.
            </p>
            <p>
              We will never sell, license, or publish your personal, intimate, or wedding photographs for commercial third-party marketing without your explicit, written signed consent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">2. Information We Collect</h2>
            <p>
              When you book a session, commission a fine art print, or order gift vouchers, we collect essential operational data:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>Full Name, Contact Email, Phone / WhatsApp number.</li>
              <li>Archival Shipping Address and special delivery instructions.</li>
              <li>Session creative brief details, preferred locations, and wardrobe moodboards.</li>
              <li>Payment verification tokens (via Lonestar Cell MTN MoMo, Orange Money, or Stripe 256-bit SSL encryption). We never store raw credit card numbers on our servers.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">3. Payment & Mobile Money Security</h2>
            <p>
              All digital transactions are processed through verified financial gateways. Mobile Money payments via Lonestar Cell MTN and Orange Money Liberia use encrypted USSD push notifications and carrier security channels.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#FAF9F6] font-normal">4. Data Retention & The Right to Be Forgotten</h2>
            <p>
              High-resolution proofing galleries are maintained in our digital vault for a minimum of 24 months. You may request complete deletion of your online gallery or contact records at any time by contacting our data officer at <strong className="text-[#FAF9F6]">privacy@homieimagestudio.com</strong>.
            </p>
          </section>

          <div className="p-6 bg-[#141414] border border-white/10 rounded-sm space-y-2 text-xs">
            <h3 className="font-serif text-lg text-[#FAF9F6]">Data Officer Contact</h3>
            <p className="text-[#A7A096]">
              Homie Image Studio • 14th Street & Tubman Blvd, Sinkor, Monrovia, Liberia<br />
              Email: <span className="text-[#C6A66B]">privacy@homieimagestudio.com</span> • Tel: +231 77 000 8492
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
