'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  ChevronDown,
  Clock,
  Plus,
} from 'lucide-react';
import { SERVICES } from '@/data/services';
import { useCurrency } from '@/context/CurrencyContext';

export default function ServiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const service = SERVICES.find((s) => s.slug === slug);
  const { formatPrice } = useCurrency();

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!service) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-40 pb-24 text-center px-4">
        <h1 className="font-serif text-3xl">Service Not Found</h1>
        <Link href="/services" className="mt-6 inline-block px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold">
          Return to Services
        </Link>
      </div>
    );
  }

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Cinematic Hero */}
        <div className="relative w-full aspect-[16/9] max-h-[550px] bg-black overflow-hidden border border-white/15 shadow-2xl flex flex-col justify-end p-6 sm:p-12">
          <Image
            src={service.coverImage}
            alt={service.title}
            fill
            priority
            className="object-cover brightness-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-[10px] uppercase font-mono tracking-widest text-[#C6A66B] border border-white/10">
              {service.tag}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#FAF9F6] font-normal leading-tight">
              {service.title}
            </h1>
            <p className="font-serif text-base sm:text-lg text-[#F4F0E8] italic">
              {service.heroQuote}
            </p>
          </div>
        </div>

        {/* Philosophy & Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
              The Homie Discipline
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF9F6]">
              {service.subtitle}
            </h2>
            <p className="text-sm sm:text-base text-[#A7A096] font-light leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {service.galleryImages.slice(0, 4).map((img, idx) => (
              <div key={idx} className="relative aspect-square bg-black overflow-hidden border border-white/10">
                <Image src={img} alt={`Gallery view ${idx + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>

        {/* 3 Tiered Transparent Packages */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
              Investment & Inclusions
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6] font-normal">
              Package Tiers
            </h2>
            <p className="text-xs sm:text-sm text-[#A7A096] font-light">
              Clear, transparent pricing with no hidden overtime penalties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`bg-[#141414] border p-8 flex flex-col justify-between space-y-8 rounded-sm shadow-xl relative transition-all duration-300 ${
                  pkg.popular
                    ? 'border-[#C6A66B] shadow-[0_0_40px_rgba(198,166,107,0.15)] bg-[#181818]'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#C6A66B] text-[#0B0B0B] text-[9px] uppercase tracking-[0.25em] font-bold px-3 py-1">
                    Signature Choice
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl text-[#FAF9F6]">{pkg.name}</h3>
                    <p className="text-xs text-[#A7A096] mt-1 font-light">{pkg.tagline}</p>
                  </div>

                  <div className="py-4 border-y border-white/10">
                    <span className="font-serif text-4xl text-[#FAF9F6] font-semibold">
                      {formatPrice(pkg.price)}
                    </span>
                    <span className="text-xs text-[#A7A096] block mt-1">
                      Deposit to reserve: {formatPrice(pkg.deposit)}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-[#C6A66B] font-mono">
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{pkg.duration}</span>
                    </p>
                    <p className="text-[#FAF9F6]">{pkg.deliverables}</p>
                  </div>

                  <ul className="space-y-2.5 pt-2 text-xs text-[#A7A096]">
                    {pkg.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5" />
                        <span className="leading-snug">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <Link
                    href={`/book?service=${service.slug}&package=${pkg.id}`}
                    className={`w-full py-3.5 text-center text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 ${
                      pkg.popular
                        ? 'bg-[#C6A66B] text-[#0B0B0B] hover:bg-[#FAF9F6]'
                        : 'bg-white/10 text-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#0B0B0B]'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Select & Book Date</span>
                  </Link>

                  <p className="text-[10px] text-center text-[#A7A096] font-mono">
                    Ideal for: {pkg.idealFor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bespoke Add-Ons */}
        {service.addOns.length > 0 && (
          <div className="bg-[#121212] border border-white/10 p-8 sm:p-10 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
              Enhance Your Experience
            </span>
            <h3 className="font-serif text-2xl text-[#FAF9F6]">Optional Creative Add-Ons</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.addOns.map((add) => (
                <div key={add.id} className="p-4 bg-[#181818] border border-white/5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-serif font-semibold text-[#FAF9F6]">{add.name}</p>
                    <p className="text-[11px] text-[#A7A096] font-light leading-snug">{add.description}</p>
                  </div>
                  <span className="text-xs font-serif text-[#C6A66B] font-semibold shrink-0">
                    +{formatPrice(add.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step-by-Step Roadmap */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
              The Journey
            </span>
            <h3 className="font-serif text-3xl text-[#FAF9F6]">Step-by-Step Workflow</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((stp) => (
              <div key={stp.step} className="p-6 bg-[#141414] border border-white/10 space-y-3 relative">
                <span className="font-serif text-3xl text-[#C6A66B] font-bold block">{stp.step}</span>
                <span className="text-[9px] uppercase tracking-widest text-[#A7A096] font-mono">{stp.timing}</span>
                <h4 className="font-serif text-base text-[#FAF9F6]">{stp.title}</h4>
                <p className="text-xs text-[#A7A096] leading-relaxed font-light">{stp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated FAQs */}
        {service.faqs.length > 0 && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
                Questions Answered
              </span>
              <h3 className="font-serif text-3xl text-[#FAF9F6]">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-3">
              {service.faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#141414] border border-white/10 rounded-sm overflow-hidden">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 text-left flex items-center justify-between text-xs sm:text-sm font-serif text-[#FAF9F6] hover:text-[#C6A66B] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C6A66B] transition-transform duration-300 ${
                        openFaqIndex === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaqIndex === idx && (
                    <div className="p-4 pt-0 text-xs text-[#A7A096] font-light leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Booking Trigger */}
        <div className="p-8 sm:p-12 bg-gradient-to-r from-[#141414] via-[#1a1a1a] to-[#141414] border border-[#C6A66B]/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6]">
              Ready to frame your story with {service.title}?
            </h3>
            <p className="text-xs text-[#A7A096] font-light">
              Dates fill 3 to 6 months in advance. Secure your preferred timeline today.
            </p>
          </div>

          <Link
            href={`/book?service=${service.slug}`}
            className="px-8 py-4 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.25em] font-semibold hover:bg-[#FAF9F6] transition-colors shrink-0 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Launch Booking Workflow</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
