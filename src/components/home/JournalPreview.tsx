'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen } from 'lucide-react';
import { JOURNAL_POSTS } from '@/data/journal';

export function JournalPreview() {
  return (
    <section className="py-24 sm:py-32 bg-[#0B0B0B] text-[#FAF9F6] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold">
              The Homie Gazette
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F6] tracking-tight font-normal mt-2">
              Journal & Behind The Lens
            </h2>
          </div>

          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C6A66B] hover:text-[#FAF9F6] font-semibold transition-colors group"
          >
            <span>Read All Essays</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNAL_POSTS.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              href={`/journal/${post.slug}`}
              className="bg-[#141414] border border-white/10 overflow-hidden flex flex-col group hover:border-[#C6A66B]/40 transition-all duration-300 shadow-xl"
            >
              <div className="relative w-full h-60 bg-black overflow-hidden">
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
                  <h3 className="font-serif text-lg sm:text-xl text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors leading-snug font-medium">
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
    </section>
  );
}
