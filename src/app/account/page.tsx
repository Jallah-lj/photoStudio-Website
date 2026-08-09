'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  User,
  ShoppingBag,
  Calendar,
  Heart,
  MapPin,
  LogOut,
  ShieldCheck,
  CheckCircle2,
  Package,
  Truck,
  ArrowRight,
  Printer,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function CustomerAccountDashboard() {
  const router = useRouter();
  const { customer, isCustomerLoggedIn, logout, updateCustomerProfile } = useAuth();
  const { formatPrice } = useCurrency();

  const [activeTab, setActiveTab] = useState<'orders' | 'bookings' | 'address'>('orders');

  // Address edit state
  const [street, setStreet] = useState(customer?.address.street || '');
  const [city, setCity] = useState(customer?.address.city || '');
  const [state, setState] = useState(customer?.address.state || '');
  const [zipCode, setZipCode] = useState(customer?.address.zipCode || '');
  const [country, setCountry] = useState(customer?.address.country || 'United States');
  const [addressSaved, setAddressSaved] = useState(false);

  React.useEffect(() => {
    if (!isCustomerLoggedIn) {
      router.push('/account/login');
    }
  }, [isCustomerLoggedIn, router]);

  if (!customer) return null;

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile({
      address: { street, city, state, zipCode, country },
    });
    setAddressSaved(true);
    setTimeout(() => setAddressSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Profile Banner */}
        <div className="p-8 bg-[#141414] border border-[#C6A66B]/40 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#C6A66B] text-[#0B0B0B] flex items-center justify-center font-serif text-2xl font-bold">
              {customer.name.charAt(0)}
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6] font-normal">
                  {customer.name}
                </h1>
                <span className="px-2.5 py-0.5 bg-[#C6A66B]/20 border border-[#C6A66B]/40 text-[#C6A66B] text-[10px] uppercase font-mono tracking-wider rounded">
                  {customer.collectorTier}
                </span>
              </div>
              <p className="text-xs text-[#A7A096] font-mono">{customer.email} • {customer.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/portal"
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-[#FAF9F6] text-xs uppercase tracking-widest transition-colors font-mono"
            >
              Proofing Vault
            </Link>
            <button
              onClick={() => {
                logout();
                router.push('/');
              }}
              className="px-4 py-2.5 border border-white/15 hover:border-red-400 text-xs uppercase tracking-widest text-[#A7A096] hover:text-red-400 transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex items-center gap-4 border-b border-white/10 pb-2 text-xs uppercase tracking-[0.2em]">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-2 transition-colors relative flex items-center gap-2 ${
              activeTab === 'orders' ? 'text-[#C6A66B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Print Orders ({customer.orders.length})</span>
            {activeTab === 'orders' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C6A66B]" />}
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-2 transition-colors relative flex items-center gap-2 ${
              activeTab === 'bookings' ? 'text-[#C6A66B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Studio Sessions ({customer.bookings.length})</span>
            {activeTab === 'bookings' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C6A66B]" />}
          </button>

          <button
            onClick={() => setActiveTab('address')}
            className={`pb-2 transition-colors relative flex items-center gap-2 ${
              activeTab === 'address' ? 'text-[#C6A66B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Shipping Address</span>
            {activeTab === 'address' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C6A66B]" />}
          </button>
        </div>

        {/* Tab 1: Orders */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-fade-in">
            {customer.orders.length === 0 ? (
              <div className="text-center py-16 bg-[#141414] border border-white/10 p-8 space-y-4">
                <p className="font-serif text-2xl">No artwork orders yet</p>
                <Link
                  href="/shop"
                  className="inline-block px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold"
                >
                  Explore Storefront
                </Link>
              </div>
            ) : (
              customer.orders.map((ord) => (
                <div
                  key={ord.orderId}
                  className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-4 shadow-xl"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-[#A7A096]">Order Reference</span>
                      <h3 className="font-serif text-xl text-[#FAF9F6] font-bold">{ord.orderId}</h3>
                      <p className="text-xs text-[#A7A096]">{ord.date}</p>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="font-serif text-2xl text-[#C6A66B] font-semibold">
                        {formatPrice(ord.total)}
                      </span>
                      <div className="flex items-center sm:justify-end gap-1.5 text-xs text-green-400 font-mono mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span className="uppercase">{ord.status}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-[#FAF9F6] space-y-1">
                    <p className="font-serif text-base">{ord.itemsSummary}</p>
                    <p className="text-[11px] text-[#A7A096] font-mono">Tracking: {ord.trackingNumber}</p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs text-[#C6A66B]">
                    <span className="text-[10px] font-mono text-[#A7A096]">Hahnemühle 100-Year Guarantee Active</span>
                    <Link
                      href={`/checkout/success?orderId=${ord.orderId}&total=${ord.total}`}
                      className="hover:underline flex items-center gap-1 text-[11px] uppercase tracking-wider"
                    >
                      <span>View Provenance Certificate</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Bookings */}
        {activeTab === 'bookings' && (
          <div className="space-y-6 animate-fade-in">
            {customer.bookings.length === 0 ? (
              <div className="text-center py-16 bg-[#141414] border border-white/10 p-8 space-y-4">
                <p className="font-serif text-2xl">No upcoming sessions booked</p>
                <Link
                  href="/book"
                  className="inline-block px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold"
                >
                  Book a Photography Session
                </Link>
              </div>
            ) : (
              customer.bookings.map((bk) => (
                <div
                  key={bk.bookingId}
                  className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-4 shadow-xl"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-[#A7A096]">Session Reference</span>
                      <h3 className="font-serif text-xl text-[#FAF9F6] font-bold">
                        {bk.serviceTitle} — {bk.packageTitle}
                      </h3>
                      <p className="text-xs text-[#A7A096] font-mono">{bk.bookingId}</p>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="font-serif text-2xl text-[#C6A66B] font-semibold">
                        {formatPrice(bk.totalEstimated)}
                      </span>
                      <p className="text-[10px] text-[#A7A096]">Deposit Paid: {formatPrice(bk.depositPaid)}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-[#A7A096]">
                    <div>
                      <span className="block text-[10px] uppercase text-[#C6A66B]">Calendar Window</span>
                      <span className="text-[#FAF9F6]">{bk.date} ({bk.timeSlot})</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-[#C6A66B]">Location</span>
                      <span className="text-[#FAF9F6]">{bk.location}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                    <Link
                      href="/portal"
                      className="px-4 py-2 bg-[#C6A66B] text-[#0B0B0B] uppercase tracking-wider text-[10px] font-semibold hover:bg-[#FAF9F6] transition-colors"
                    >
                      Open Private Proofing Vault
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Saved Address */}
        {activeTab === 'address' && (
          <form onSubmit={handleSaveAddress} className="max-w-xl bg-[#141414] border border-white/10 p-8 space-y-4 rounded-sm shadow-xl text-xs animate-fade-in">
            <h3 className="font-serif text-xl text-[#FAF9F6] border-b border-white/10 pb-2">
              Default Archival Shipping Destination
            </h3>

            <div>
              <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Street Address</label>
              <input
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="742 Evergreen Terrace"
                className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Brooklyn"
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>
              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">State / Province</label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="NY"
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Postal / Zip Code</label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="11201"
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>
              <div>
                <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="United States"
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                />
              </div>
            </div>

            {addressSaved && (
              <p className="text-green-400 text-xs">Shipping address updated successfully!</p>
            )}

            <button
              type="submit"
              className="px-6 py-3 bg-[#C6A66B] text-[#0B0B0B] uppercase tracking-widest text-xs font-semibold hover:bg-[#FAF9F6] transition-colors"
            >
              Save Address
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
