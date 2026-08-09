'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  Download,
  ShieldCheck,
  Phone,
  Mail,
  User,
} from 'lucide-react';
import { SERVICES } from '@/data/services';
import { useCurrency } from '@/context/CurrencyContext';

function BookingContent() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams?.get('service') || 'portrait';
  const preselectedPackage = searchParams?.get('package') || '';

  const { formatPrice } = useCurrency();

  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [selectedServiceSlug, setSelectedServiceSlug] = useState(preselectedService);
  const [selectedPackageId, setSelectedPackageId] = useState(preselectedPackage);
  const [selectedDate, setSelectedDate] = useState('2026-09-18');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('Golden Hour (16:30 — 18:30)');
  const [locationType, setLocationType] = useState('studio');
  const [customLocation, setCustomLocation] = useState('');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [creativeVision, setCreativeVision] = useState('');
  const [moodboardLink, setMoodboardLink] = useState('');

  // Confirmation state
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // Resolve service & package
  const activeService = SERVICES.find((s) => s.slug === selectedServiceSlug) || SERVICES[0];
  const activePackage =
    activeService.packages.find((p) => p.id === selectedPackageId) || activeService.packages[0];

  useEffect(() => {
    if (preselectedService) {
      setSelectedServiceSlug(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!selectedPackageId && activeService.packages.length > 0) {
      setSelectedPackageId(activeService.packages[0].id);
    }
  }, [activeService, selectedPackageId]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addOnsTotal = selectedAddOnIds.reduce((sum, id) => {
    const found = activeService.addOns.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const estimatedTotal = activePackage.price + addOnsTotal;
  const depositAmount = activePackage.deposit;

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `HOMIE-BK-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingRef: ref,
          clientName: clientName || 'Valued Client',
          email: clientEmail,
          phone: clientPhone,
          serviceTitle: activeService.title,
          packageTitle: activePackage.name,
          date: selectedDate,
          timeSlot: selectedTimeSlot,
          location: locationType === 'studio' ? 'The Homie Daylight Loft, Sinkor, Monrovia' : customLocation || 'On Location',
          totalEstimated: estimatedTotal,
          depositPaid: depositAmount,
          depositStatus: 'paid',
          notes: creativeVision || 'Aesthetic: Natural coastal daylight.',
          assignedStaff: 'Tamba Warner (Principal)',
        }),
      });
    } catch (err) {
      console.error('Booking sync error:', err);
    }

    setBookingRef(ref);
    setBookingConfirmed(true);
    setCurrentStep(8);
  };

  const downloadIcs = () => {
    const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Homie Image Studio//Session Booking//EN
BEGIN:VEVENT
SUMMARY:Homie Image Studio Session: ${activeService.title}
DESCRIPTION:Reference: ${bookingRef}\\nPackage: ${activePackage.name}\\nTime Slot: ${selectedTimeSlot}\\nLocation: ${locationType === 'studio' ? 'Homie Daylight Loft, Sinkor, Monrovia' : customLocation}
LOCATION:${locationType === 'studio' ? '14th Street & Tubman Blvd, Sinkor, Monrovia, Liberia' : customLocation}
DTSTART:${selectedDate.replace(/-/g, '')}T160000Z
DTEND:${selectedDate.replace(/-/g, '')}T180000Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${bookingRef}-Session.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const timeSlots = [
    'Morning Light (08:30 — 10:30)',
    'Midday Studio (11:30 — 13:30)',
    'Afternoon Soft Sun (14:30 — 16:30)',
    'Golden Hour (16:30 — 18:30)',
    'Twilight / Blue Hour (18:30 — 20:00)',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header Title */}
      <div className="text-center space-y-3">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
          Studio Reservations & Commissions
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6] font-normal">
          Book a Photography Session
        </h1>
        <p className="text-xs sm:text-sm text-[#A7A096] max-w-lg mx-auto font-light">
          Select your discipline, package tier, preferred calendar date, and creative preferences.
        </p>
      </div>

      {/* Step Indicator Progress Bar */}
      {!bookingConfirmed && (
        <div className="bg-[#141414] border border-white/10 p-4 rounded-sm">
          <div className="flex items-center justify-between text-[11px] text-[#A7A096] font-mono mb-2">
            <span className="text-[#C6A66B] font-semibold">Step {currentStep} of 7</span>
            <span>
              {currentStep === 1 && '1. Choose Discipline'}
              {currentStep === 2 && '2. Select Package'}
              {currentStep === 3 && '3. Date & Time'}
              {currentStep === 4 && '4. Location & Venue'}
              {currentStep === 5 && '5. Optional Extras'}
              {currentStep === 6 && '6. Vision & Contact'}
              {currentStep === 7 && '7. Review & Reserve'}
            </span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#C6A66B] h-full transition-all duration-300 rounded-full"
              style={{ width: `${(currentStep / 7) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Step Form Containers */}
      <div className="bg-[#121212] border border-white/10 p-6 sm:p-10 shadow-2xl rounded-sm">
        {/* STEP 1: SERVICE DISCIPLINE */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">1. Select Photography Service</h3>
              <p className="text-xs text-[#A7A096]">Choose the creative discipline that fits your vision.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES.map((srv) => (
                <button
                  key={srv.slug}
                  onClick={() => {
                    setSelectedServiceSlug(srv.slug);
                    setSelectedPackageId(srv.packages[0].id);
                  }}
                  className={`p-4 text-left border rounded-sm transition-all flex items-start justify-between ${
                    selectedServiceSlug === srv.slug
                      ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                      : 'border-white/10 text-[#A7A096] hover:border-white/30'
                  }`}
                >
                  <div>
                    <p className="font-serif text-base font-semibold text-[#FAF9F6]">{srv.title}</p>
                    <p className="text-[11px] text-[#A7A096] mt-0.5">{srv.subtitle}</p>
                  </div>
                  <span className="text-xs text-[#C6A66B] font-mono shrink-0">
                    from {formatPrice(srv.startingPrice)}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-8 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center gap-2"
              >
                <span>Continue to Packages</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PACKAGE TIER */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">2. Choose Package for {activeService.title}</h3>
              <p className="text-xs text-[#A7A096]">All tiers include full color-graded files and personal print rights.</p>
            </div>

            <div className="space-y-3">
              {activeService.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`p-5 border rounded-sm transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    selectedPackageId === pkg.id
                      ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                      : 'border-white/10 text-[#A7A096] hover:border-white/30'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-lg font-semibold text-[#FAF9F6]">{pkg.name}</span>
                      {pkg.popular && (
                        <span className="bg-[#C6A66B] text-[#0B0B0B] text-[8px] uppercase tracking-widest px-1.5 py-0.5 font-bold">
                          Signature
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#A7A096]">{pkg.tagline}</p>
                    <p className="text-[11px] text-[#C6A66B] font-mono">{pkg.duration} • {pkg.deliverables}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-serif text-2xl text-[#FAF9F6] font-semibold">{formatPrice(pkg.price)}</span>
                    <p className="text-[10px] text-[#A7A096]">Deposit: {formatPrice(pkg.deposit)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-6 py-3 border border-white/10 text-xs uppercase tracking-wider text-[#A7A096] hover:text-[#FAF9F6]"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="px-8 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center gap-2"
              >
                <span>Select Date & Time</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: DATE & TIME */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">3. Preferred Date & Daylight Slot</h3>
              <p className="text-xs text-[#A7A096]">We optimize shooting windows around optimal natural sun angles.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#FAF9F6] mb-2 font-medium">
                  Calendar Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-sm text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
                <p className="text-[10px] text-[#A7A096] mt-2">
                  Rescheduling is complimentary up to 7 days prior.
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-[#FAF9F6] font-medium">
                  Daylight & Studio Time Slot
                </label>
                <div className="space-y-1.5">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`w-full text-left p-2.5 text-xs border rounded-sm transition-all flex items-center justify-between ${
                        selectedTimeSlot === slot
                          ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6] font-semibold'
                          : 'border-white/10 text-[#A7A096] hover:border-white/30'
                      }`}
                    >
                      <span>{slot}</span>
                      <Clock className="w-3.5 h-3.5 text-[#C6A66B]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 border border-white/10 text-xs uppercase tracking-wider text-[#A7A096] hover:text-[#FAF9F6]"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                className="px-8 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center gap-2"
              >
                <span>Specify Location</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: LOCATION & VENUE */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">4. Shoot Location & Atmosphere</h3>
              <p className="text-xs text-[#A7A096]">Tell us where the documentation will take place.</p>
            </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setLocationType('studio')}
                  className={`p-4 text-left border rounded-sm transition-all ${
                    locationType === 'studio'
                      ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                      : 'border-white/10 text-[#A7A096] hover:border-white/30'
                  }`}
                >
                  <p className="font-serif font-semibold text-[#FAF9F6]">The Homie Daylight Loft (Sinkor)</p>
                  <p className="text-[11px] text-[#A7A096] mt-1">
                    14th Street & Tubman Blvd, Sinkor, Monrovia (Controlled skylights & styling suite)
                  </p>
                </button>

              <button
                onClick={() => setLocationType('on-location')}
                className={`p-4 text-left border rounded-sm transition-all ${
                  locationType === 'on-location'
                    ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                    : 'border-white/10 text-[#A7A096] hover:border-white/30'
                }`}
              >
                <p className="font-serif font-semibold text-[#FAF9F6]">Private Estate / On-Location</p>
                <p className="text-[11px] text-[#A7A096] mt-1">
                  Your residence, architectural venue, nature reserve, or hotel
                </p>
              </button>
            </div>

            {locationType === 'on-location' && (
              <div className="space-y-2 pt-2">
                <label className="block text-xs uppercase tracking-wider text-[#A7A096]">
                  Venue Name or Address / City
                </label>
                <input
                  type="text"
                  placeholder="e.g. Lake Kivu Pavilion or Villa Medicea, Tuscany"
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-xs text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>
            )}

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3 border border-white/10 text-xs uppercase tracking-wider text-[#A7A096] hover:text-[#FAF9F6]"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(5)}
                className="px-8 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center gap-2"
              >
                <span>Select Extras</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: CREATIVE EXTRAS */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">5. Optional Creative Extras</h3>
              <p className="text-xs text-[#A7A096]">Add specialized craft elements to your session.</p>
            </div>

            <div className="space-y-3">
              {activeService.addOns.map((add) => {
                const isChecked = selectedAddOnIds.includes(add.id);
                return (
                  <div
                    key={add.id}
                    onClick={() => toggleAddOn(add.id)}
                    className={`p-4 border rounded-sm transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isChecked
                        ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                        : 'border-white/10 text-[#A7A096] hover:border-white/30'
                    }`}
                  >
                    <div>
                      <p className="font-serif text-sm font-semibold text-[#FAF9F6]">{add.name}</p>
                      <p className="text-[11px] text-[#A7A096] mt-0.5">{add.description}</p>
                    </div>
                    <span className="text-xs font-serif text-[#C6A66B] font-semibold shrink-0">
                      +{formatPrice(add.price)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setCurrentStep(4)}
                className="px-6 py-3 border border-white/10 text-xs uppercase tracking-wider text-[#A7A096] hover:text-[#FAF9F6]"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(6)}
                className="px-8 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center gap-2"
              >
                <span>Client Brief</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: CONTACT & CREATIVE BRIEF */}
        {currentStep === 6 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">6. Client Details & Creative Vision</h3>
              <p className="text-xs text-[#A7A096]">Share your contact info and personal aesthetic preferences.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Cedric Gasana"
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="e.g. cedric@example.com"
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Phone / WhatsApp Number</label>
                <input
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+250 788 ..."
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Moodboard or Pinterest Link</label>
                <input
                  type="url"
                  value={moodboardLink}
                  onChange={(e) => setMoodboardLink(e.target.value)}
                  placeholder="https://pinterest.com/..."
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Creative Notes / Vision</label>
                <textarea
                  rows={4}
                  value={creativeVision}
                  onChange={(e) => setCreativeVision(e.target.value)}
                  placeholder="Tell us about the personalities, wardrobe colors, or special moments you wish to emphasize..."
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setCurrentStep(5)}
                className="px-6 py-3 border border-white/10 text-xs uppercase tracking-wider text-[#A7A096] hover:text-[#FAF9F6]"
              >
                Back
              </button>
              <button
                onClick={() => {
                  if (!clientName || !clientEmail) {
                    alert('Please provide your name and email.');
                    return;
                  }
                  setCurrentStep(7);
                }}
                className="px-8 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center gap-2"
              >
                <span>Review Booking</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 7: REVIEW & CONFIRM */}
        {currentStep === 7 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">7. Review & Reserve Session</h3>
              <p className="text-xs text-[#A7A096]">Verify all session specifications prior to confirmation.</p>
            </div>

            <div className="p-6 bg-[#181818] border border-white/10 space-y-4 text-xs">
              <div className="flex justify-between border-b border-white/10 pb-3">
                <div>
                  <span className="text-[#A7A096] block text-[10px] uppercase">Service & Package</span>
                  <span className="font-serif text-base text-[#FAF9F6] font-semibold">
                    {activeService.title} — {activePackage.name}
                  </span>
                </div>
                <span className="font-serif text-lg text-[#C6A66B] font-semibold">
                  {formatPrice(activePackage.price)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-[#A7A096]">
                <div>
                  <span className="block text-[10px] uppercase text-[#C6A66B]">Date & Slot</span>
                  <span className="text-[#FAF9F6]">{selectedDate} ({selectedTimeSlot})</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-[#C6A66B]">Location</span>
                  <span className="text-[#FAF9F6]">
                    {locationType === 'studio' ? 'Homie Daylight Loft' : customLocation || 'On Location'}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-[#C6A66B]">Client</span>
                  <span className="text-[#FAF9F6]">{clientName} ({clientEmail})</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-[#C6A66B]">Selected Extras</span>
                  <span className="text-[#FAF9F6]">
                    {selectedAddOnIds.length > 0 ? `${selectedAddOnIds.length} Add-Ons` : 'None'}
                  </span>
                </div>
              </div>

              {/* Pricing Breakdown & Payment Option */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex justify-between text-[#A7A096]">
                  <span>Package Tier</span>
                  <span>{formatPrice(activePackage.price)}</span>
                </div>
                {addOnsTotal > 0 && (
                  <div className="flex justify-between text-[#A7A096]">
                    <span>Add-Ons Total</span>
                    <span>+{formatPrice(addOnsTotal)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-serif font-bold text-[#FAF9F6] pt-2 border-t border-white/5">
                  <span>Estimated Total</span>
                  <span>{formatPrice(estimatedTotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#C6A66B] font-semibold pt-1">
                  <span>Deposit Due to Secure Calendar</span>
                  <span>{formatPrice(depositAmount)}</span>
                </div>

                {/* Mobile Money Deposit Selector */}
                <div className="p-3.5 bg-black/40 border border-white/10 rounded-sm space-y-2 text-xs">
                  <span className="text-[10px] uppercase font-mono text-[#C6A66B] font-semibold block">
                    Deposit Payment Channel:
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 border border-[#C6A66B] bg-[#C6A66B]/10 rounded-sm text-left">
                      <p className="font-semibold text-[#FAF9F6]">Lonestar Cell MTN / Orange MoMo</p>
                      <p className="text-[10px] text-[#A7A096] font-mono">Dial *156# / *144# (Merchant 84920)</p>
                    </div>
                    <div className="p-2 border border-white/10 bg-white/5 rounded-sm text-left">
                      <p className="font-semibold text-[#FAF9F6]">Credit / Debit Card</p>
                      <p className="text-[10px] text-[#A7A096] font-mono">Visa / Mastercard / Amex</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setCurrentStep(6)}
                className="px-6 py-3 border border-white/10 text-xs uppercase tracking-wider text-[#A7A096] hover:text-[#FAF9F6]"
              >
                Back
              </button>
              <button
                onClick={handleSubmitBooking}
                className="px-8 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center gap-2 shadow-2xl"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Confirm Reservation ({formatPrice(depositAmount)})</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 8: CONFIRMATION SUCCESS */}
        {bookingConfirmed && (
          <div className="text-center py-10 space-y-6 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-[#C6A66B]/20 text-[#C6A66B] flex items-center justify-center mx-auto border border-[#C6A66B]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
                Reservation Confirmed
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF9F6]">
                We look forward to creating your story.
              </h3>
              <p className="text-xs text-[#A7A096] max-w-md mx-auto">
                A personalized confirmation email has been dispatched to <strong>{clientEmail}</strong> with your studio wardrobe guide and deposit invoice.
              </p>
            </div>

            <div className="p-4 bg-[#181818] border border-white/10 max-w-sm mx-auto rounded-sm text-xs space-y-1 font-mono">
              <p className="text-[#A7A096]">Reference Code:</p>
              <p className="text-[#C6A66B] text-lg font-bold">{bookingRef}</p>
              <p className="text-[10px] text-[#A7A096] pt-1">{selectedDate} • {selectedTimeSlot}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={downloadIcs}
                className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/20 text-[#FAF9F6] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-[#C6A66B]" />
                <span>Download Calendar (.ics)</span>
              </button>

              <Link
                href="/portfolio"
                className="w-full sm:w-auto px-6 py-3 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold hover:bg-[#FAF9F6]"
              >
                Explore Portfolio
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <Suspense fallback={<div className="text-center py-20 text-[#A7A096]">Loading Booking Suite...</div>}>
        <BookingContent />
      </Suspense>
    </div>
  );
}
