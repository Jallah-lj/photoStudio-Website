import Link from 'next/link';
import { ArrowLeft, Compass, ShoppingBag } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] flex flex-col items-center justify-center text-center px-4 py-32">
      <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-mono font-semibold">
        Error 404 • Lost in the Darkroom
      </span>
      <h1 className="font-serif text-5xl sm:text-7xl text-[#FAF9F6] mt-3 font-normal">
        Framing Unfound
      </h1>
      <p className="text-xs sm:text-sm text-[#A7A096] max-w-md mx-auto mt-4 font-light leading-relaxed">
        The photographic negative or exhibition page you are searching for has moved, been archived, or never existed in this light.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
        <Link
          href="/"
          className="px-8 py-3.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors"
        >
          Return to Studio Home
        </Link>
        <Link
          href="/portfolio"
          className="px-8 py-3.5 border border-white/20 text-[#FAF9F6] text-xs uppercase tracking-[0.2em] font-medium hover:bg-white/10 transition-colors"
        >
          Browse Portfolio
        </Link>
      </div>
    </div>
  );
}
