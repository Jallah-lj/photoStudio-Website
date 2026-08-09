'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, ShieldCheck, KeyRound, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminLoginPage() {
  const router = useRouter();
  const { loginAdmin, isAdminLoggedIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);

  React.useEffect(() => {
    if (isAdminLoggedIn) {
      router.push('/admin/dashboard');
    }
  }, [isAdminLoggedIn, router]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginAdmin(email, password);
    setFeedback(res);
    if (res.success) {
      setTimeout(() => router.push('/admin/dashboard'), 600);
    }
  };

  const autofillDemoAdmin = () => {
    setEmail('admin@homieimagestudio.com');
    setPassword('homie2026');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-[#141414] border border-[#C6A66B]/50 p-8 sm:p-10 shadow-2xl rounded-sm space-y-6">
        <div className="text-center space-y-2 border-b border-white/10 pb-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            <span>Staff & Director Console</span>
          </span>
          <h1 className="font-serif text-3xl text-[#FAF9F6] font-normal">
            Studio Control Room
          </h1>
          <p className="text-xs text-[#A7A096]">
            Restricted access for studio directors, printmakers, and scheduling curators.
          </p>
        </div>

        {/* Demo Credentials Helper */}
        <div className="p-3.5 bg-white/5 border border-white/10 rounded-sm flex items-center justify-between text-xs">
          <div>
            <span className="text-[10px] uppercase font-mono text-[#C6A66B] block">Demo Credentials:</span>
            <p className="text-[11px] text-[#A7A096]">admin@homieimagestudio.com / homie2026</p>
          </div>
          <button
            type="button"
            onClick={autofillDemoAdmin}
            className="px-3 py-1 bg-[#C6A66B] text-[#0B0B0B] text-[10px] uppercase tracking-wider font-bold hover:bg-[#FAF9F6] transition-colors"
          >
            Auto-fill
          </button>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
          <div>
            <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Director Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@homieimagestudio.com"
              className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Security Passcode</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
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
            className="w-full py-4 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2 shadow-2xl"
          >
            <KeyRound className="w-4 h-4" />
            <span>Unlock Control Console</span>
          </button>
        </form>

        <div className="pt-4 border-t border-white/10 text-center text-xs text-[#A7A096]">
          <Link href="/account/login" className="hover:text-[#FAF9F6] text-[11px] uppercase tracking-wider">
            ← Switch to Customer Login
          </Link>
        </div>
      </div>
    </div>
  );
}
