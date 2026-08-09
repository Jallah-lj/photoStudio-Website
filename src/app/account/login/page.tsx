'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, User, Mail, Sparkles, ShieldCheck, ArrowRight, KeyRound } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function CustomerLoginPage() {
  const router = useRouter();
  const { loginCustomer, registerCustomer, isCustomerLoggedIn } = useAuth();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);

  // If already logged in, redirect to account dashboard
  React.useEffect(() => {
    if (isCustomerLoggedIn) {
      router.push('/account');
    }
  }, [isCustomerLoggedIn, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginCustomer(email, password);
    setFeedback(res);
    if (res.success) {
      setTimeout(() => router.push('/account'), 600);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const res = registerCustomer(name, email, password, phone);
    setFeedback(res);
    if (res.success) {
      setTimeout(() => router.push('/account'), 600);
    }
  };

  const autofillDemoCustomer = () => {
    setEmail('collector@vance.com');
    setPassword('vance2026');
    setName('Eleanor Vance');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-[#141414] border border-white/15 p-8 sm:p-10 shadow-2xl rounded-sm space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2 border-b border-white/10 pb-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
            Private Collector Access
          </span>
          <h1 className="font-serif text-3xl text-[#FAF9F6] font-normal">
            {activeTab === 'login' ? 'Collector Sign In' : 'Create Collector Account'}
          </h1>
          <p className="text-xs text-[#A7A096] font-light">
            Manage your fine art orders, private digital proof vaults, and session appointments.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-black/40 p-1 border border-white/10 rounded-sm text-xs">
          <button
            onClick={() => {
              setActiveTab('login');
              setFeedback(null);
            }}
            className={`py-2 text-center transition-colors uppercase tracking-wider ${
              activeTab === 'login'
                ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold'
                : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setActiveTab('register');
              setFeedback(null);
            }}
            className={`py-2 text-center transition-colors uppercase tracking-wider ${
              activeTab === 'register'
                ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold'
                : 'text-[#A7A096] hover:text-[#FAF9F6]'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Demo Credentials Quick Fill */}
        <div className="p-3 bg-white/5 border border-white/10 rounded-sm flex items-center justify-between text-xs">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-mono text-[#C6A66B] font-semibold">Demo Collector:</span>
            <p className="text-[11px] text-[#A7A096]">collector@vance.com</p>
          </div>
          <button
            type="button"
            onClick={autofillDemoCustomer}
            className="px-2.5 py-1 bg-[#C6A66B]/20 text-[#C6A66B] border border-[#C6A66B]/30 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-[10px] uppercase tracking-wider transition-colors font-mono font-semibold"
          >
            Auto-fill Demo
          </button>
        </div>

        {/* Form Container */}
        {activeTab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="collector@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
              />
            </div>

            {feedback && (
              <p className={`text-xs ${feedback.success ? 'text-green-400' : 'text-red-400'}`}>
                {feedback.message}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-[#C6A66B] text-[#0B0B0B] uppercase tracking-[0.2em] font-semibold text-xs hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2 shadow-2xl"
            >
              <KeyRound className="w-4 h-4" />
              <span>Access Collector Account</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4 text-xs">
            <div>
              <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Eleanor Vance"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="collector@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Phone / WhatsApp (Optional)</label>
              <input
                type="tel"
                placeholder="+1 (555) 019-2834"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Create Password</label>
              <input
                type="password"
                required
                placeholder="Minimum 4 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
              />
            </div>

            {feedback && (
              <p className={`text-xs ${feedback.success ? 'text-green-400' : 'text-red-400'}`}>
                {feedback.message}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-[#C6A66B] text-[#0B0B0B] uppercase tracking-[0.2em] font-semibold text-xs hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2 shadow-2xl"
            >
              <Sparkles className="w-4 h-4" />
              <span>Create Account & Get 5% Credit</span>
            </button>
          </form>
        )}

        {/* Footer & Admin Link */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-[#A7A096]">
          <Link href="/shop" className="hover:text-[#FAF9F6] transition-colors">
            ← Return to Storefront
          </Link>
          <Link href="/admin" className="text-[#C6A66B] hover:underline font-mono">
            Studio Staff / Admin Login →
          </Link>
        </div>
      </div>
    </div>
  );
}
