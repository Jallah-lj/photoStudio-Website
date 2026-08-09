'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen } from 'lucide-react';
import { JOURNAL_POSTS } from '@/data/journal';

export default function JournalPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
            Essays, Craft & Behind the Lens
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#FAF9F6] tracking-tight font-normal">
            The Studio Gazette
          </h1>
          <p className="text-sm sm:text-base text-[#A7A096] font-light leading-relaxed">
            In-depth reflections on medium format photography, natural light choreography, archival printmaking, and destination wedding documentation.
          </p>
        </div>

        {/* Featured Hero Article */}
        {JOURNAL_POSTS.length > 0 && (
          <Link
            href={`/journal/${JOURNAL_POSTS[0].slug}`}
            className="block bg-[#141414] border border-white/10 overflow-hidden group hover:border-[#C6A66B]/50 transition-all duration-300 shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[450px] bg-black overflow-hidden">
                <Image
                  src={JOURNAL_POSTS[0].coverImage}
                  alt={JOURNAL_POSTS[0].title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-10 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="bg-[#C6A66B] text-[#0B0B0B] text-[9px] uppercase tracking-widest px-2 py-0.5 font-bold">
                    Featured Essay
                  </span>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#A7A096]">
                    {JOURNAL_POSTS[0].readTime}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors leading-snug">
                  {JOURNAL_POSTS[0].title}
                </h2>

                <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
                  {JOURNAL_POSTS[0].excerpt}
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold">
                  <span>Read Full Dispatch</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {JOURNAL_POSTS.slice(1).map((post) => (
            <Link
              key={post.id}
              href={`/journal/${post.slug}`}
              className="bg-[#141414] border border-white/10 overflow-hidden flex flex-col group hover:border-[#C6A66B]/50 transition-all duration-300 shadow-xl"
            >
              <div className="relative w-full h-64 bg-black overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono tracking-widest text-[#C6A66B] border border-white/10">
                  {post.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#A7A096] font-mono">
                    {post.publishedAt} • {post.readTime}
                  </span>
                  <h3 className="font-serif text-xl text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors leading-snug font-medium">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#A7A096] font-light leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#C6A66B]">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">Read Essay</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
