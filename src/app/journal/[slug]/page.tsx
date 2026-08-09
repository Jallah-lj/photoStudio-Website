'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Clock, User, Share2, Tag, ArrowRight, BookOpen } from 'lucide-react';
import { JOURNAL_POSTS } from '@/data/journal';

export default function JournalDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const post = JOURNAL_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-40 pb-24 text-center px-4">
        <h1 className="font-serif text-3xl">Article Not Found</h1>
        <Link href="/journal" className="mt-6 inline-block px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold">
          Return to Journal
        </Link>
      </div>
    );
  }

  const relatedArticles = JOURNAL_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-28 sm:pt-36 pb-24">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back Link */}
        <div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A7A096] hover:text-[#C6A66B] transition-colors font-mono"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Gazette</span>
          </Link>
        </div>

        {/* Title Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono text-[#C6A66B]">
            <span className="uppercase tracking-widest">{post.category}</span>
            <span>•</span>
            <span className="text-[#A7A096]">{post.publishedAt}</span>
            <span>•</span>
            <span className="text-[#A7A096] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#FAF9F6] font-normal leading-tight">
            {post.title}
          </h1>

          <p className="font-serif text-lg sm:text-xl text-[#F4F0E8] italic leading-relaxed">
            {post.subtitle}
          </p>

          {/* Author Card */}
          <div className="flex items-center gap-3 pt-4 border-t border-white/10">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/20">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
            </div>
            <div className="text-xs">
              <p className="font-semibold text-[#FAF9F6]">{post.author.name}</p>
              <p className="text-[#A7A096] text-[11px]">{post.author.role}</p>
            </div>
          </div>
        </div>

        {/* Cover Photo */}
        <div className="relative w-full aspect-[16/9] max-h-[520px] bg-black overflow-hidden border border-white/15 shadow-2xl">
          <Image src={post.coverImage} alt={post.title} fill priority className="object-cover" />
        </div>

        {/* Lead Quote */}
        <div className="p-8 bg-[#141414] border-l-2 border-[#C6A66B] font-serif text-xl sm:text-2xl text-[#FAF9F6] italic leading-relaxed">
          “{post.content.lead}”
        </div>

        {/* Article Sections */}
        <div className="space-y-10 text-sm sm:text-base text-[#A7A096] font-light leading-relaxed">
          {post.content.sections.map((sec, idx) => (
            <div key={idx} className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6] font-normal">
                {sec.heading}
              </h2>
              <p>{sec.body}</p>

              {sec.quote && (
                <div className="py-4 my-4 border-y border-white/10 text-center font-serif text-lg sm:text-xl text-[#C6A66B] italic">
                  “{sec.quote}”
                </div>
              )}

              {sec.image && (
                <div className="space-y-2 py-4">
                  <div className="relative w-full aspect-[16/9] bg-black overflow-hidden border border-white/10">
                    <Image src={sec.image} alt={sec.heading} fill className="object-cover" />
                  </div>
                  {sec.imageCaption && (
                    <p className="text-[11px] text-[#A7A096] italic font-mono text-center">
                      {sec.imageCaption}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Conclusion */}
          <div className="p-8 bg-[#141414] border border-white/10 space-y-3">
            <h3 className="font-serif text-xl text-[#FAF9F6]">Closing Thoughts</h3>
            <p className="text-xs sm:text-sm text-[#A7A096] leading-relaxed">
              {post.content.conclusion}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs">
          <Tag className="w-3.5 h-3.5 text-[#C6A66B] mr-2" />
          {post.tags.map((t) => (
            <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 text-[#A7A096] rounded-full text-[11px]">
              #{t}
            </span>
          ))}
        </div>

        {/* Related Articles */}
        <div className="pt-12 border-t border-white/10 space-y-6">
          <h3 className="font-serif text-2xl text-[#FAF9F6]">Related Essays</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.id}
                href={`/journal/${rel.slug}`}
                className="bg-[#141414] border border-white/10 p-5 group hover:border-[#C6A66B] transition-colors"
              >
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#C6A66B]">
                  {rel.category}
                </span>
                <h4 className="font-serif text-lg text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors mt-1">
                  {rel.title}
                </h4>
                <p className="text-xs text-[#A7A096] mt-2 line-clamp-2">{rel.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
