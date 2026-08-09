'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Lock,
  Heart,
  Download,
  MessageSquare,
  Sparkles,
  ShoppingBag,
  CheckCircle2,
  KeyRound,
  Eye,
  Camera,
} from 'lucide-react';
import { PORTFOLIO_ITEMS } from '@/data/portfolio';

const DEMO_PORTALS = [
  {
    code: 'HABIMANA-2026',
    client: 'Dr. Alain K. Habimana',
    title: 'Natural Skylight Editorial Portraiture',
    date: 'July 2026',
    itemsCount: 28,
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
  },
  {
    code: 'TUSCANY-VOWS',
    client: 'Elena & Matteo Rossi',
    title: '3-Day Val d’Orcia Destination Wedding on 35mm',
    date: 'June 2026',
    itemsCount: 750,
    cover: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
  },
  {
    code: 'GASANA-HERITAGE',
    client: 'The Gasana Dynasty',
    title: 'Three Generations of Grace Studio Archive',
    date: 'May 2026',
    itemsCount: 65,
    cover: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=85',
  },
];

export default function ClientPortalPage() {
  const [accessCode, setAccessCode] = useState('');
  const [activeSession, setActiveSession] = useState<typeof DEMO_PORTALS[0] | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [favoritedProofIds, setFavoritedProofIds] = useState<string[]>([]);
  const [retouchNotes, setRetouchNotes] = useState<Record<string, string>>({});
  const [activeNoteImageId, setActiveNoteImageId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  const handleUnlock = (codeToTest?: string) => {
    const code = (codeToTest || accessCode).trim().toUpperCase();
    const found = DEMO_PORTALS.find((p) => p.code === code);
    if (found) {
      setActiveSession(found);
      setErrorMessage('');
    } else {
      setErrorMessage('Access code not found. Try HABIMANA-2026 or TUSCANY-VOWS');
    }
  };

  const toggleFavoriteProof = (id: string) => {
    setFavoritedProofIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveNote = (id: string) => {
    setRetouchNotes((prev) => ({ ...prev, [id]: noteText }));
    setActiveNoteImageId(null);
    setNoteText('');
  };

  const handleDownloadAll = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert('High-resolution master gallery bundle generation complete. Download initialized.');
    }, 2000);
  };

  const proofImages = PORTFOLIO_ITEMS.slice(0, 12);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="max-w-3xl space-y-3">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold flex items-center gap-1.5 font-mono">
            <Lock className="w-3.5 h-3.5" />
            <span>Private Proofing & Delivery Vault</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF9F6] tracking-tight font-normal">
            Client Gallery Portal
          </h1>
          <p className="text-xs sm:text-sm text-[#A7A096] font-light leading-relaxed">
            Enter your private password-protected access code to inspect high-resolution proofs, heart favorite selections for your heirloom album, leave retouching notes, and download master files.
          </p>
        </div>

        {/* Access Code Form if locked */}
        {!activeSession ? (
          <div className="max-w-md bg-[#141414] border border-white/10 p-8 space-y-6 rounded-sm shadow-2xl">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">Enter Private Passcode</h3>
              <p className="text-xs text-[#A7A096]">Check your booking confirmation email for your code.</p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUnlock();
              }}
              className="space-y-4 text-xs"
            >
              <div>
                <input
                  type="text"
                  placeholder="e.g. HABIMANA-2026"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-xs uppercase tracking-widest text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none font-mono"
                />
              </div>

              {errorMessage && <p className="text-xs text-red-400 font-mono">{errorMessage}</p>}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#C6A66B] text-[#0B0B0B] uppercase tracking-[0.2em] font-semibold text-xs hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2"
              >
                <KeyRound className="w-4 h-4" />
                <span>Unlock Gallery Vault</span>
              </button>
            </form>

            {/* Quick Demo Selector */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-[#A7A096] block font-mono">
                Explore Demo Client Vaults:
              </span>
              <div className="space-y-2">
                {DEMO_PORTALS.map((portal) => (
                  <button
                    key={portal.code}
                    onClick={() => handleUnlock(portal.code)}
                    className="w-full p-2.5 bg-white/5 hover:bg-white/10 border border-white/5 text-left text-xs rounded-sm transition-colors flex items-center justify-between"
                  >
                    <div>
                      <p className="font-serif text-[#FAF9F6] font-medium">{portal.client}</p>
                      <p className="text-[10px] text-[#A7A096] font-mono">{portal.code}</p>
                    </div>
                    <span className="text-[10px] text-[#C6A66B] uppercase font-mono">Enter →</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Active Client Proofing Vault */
          <div className="space-y-8 animate-fade-in">
            {/* Vault Banner */}
            <div className="p-8 bg-[#141414] border border-[#C6A66B]/40 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#C6A66B]">
                    Authenticated Session: {activeSession.code}
                  </span>
                  <span className="px-2 py-0.5 bg-[#C6A66B]/20 text-[#C6A66B] text-[9px] uppercase font-mono rounded">
                    Master Graded
                  </span>
                </div>
                <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">{activeSession.client}</h2>
                <p className="text-xs text-[#A7A096]">{activeSession.title} • {activeSession.date}</p>
              </div>

              {/* Action Buttons: Batch Download & Selection Counter */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="p-2.5 bg-black/60 border border-white/10 rounded-sm text-xs font-mono text-[#FAF9F6] flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#C6A66B] fill-[#C6A66B]" />
                  <span>{favoritedProofIds.length} Selected</span>
                </div>

                <button
                  onClick={handleDownloadAll}
                  disabled={isDownloading}
                  className="px-5 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isDownloading ? 'Generating ZIP...' : 'Download Master ZIP'}</span>
                </button>

                <button
                  onClick={() => setActiveSession(null)}
                  className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-[#FAF9F6] text-xs uppercase tracking-widest transition-colors"
                >
                  Lock Vault
                </button>
              </div>
            </div>

            {/* Proofing Image Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {proofImages.map((proof, idx) => {
                const isHearted = favoritedProofIds.includes(proof.id);
                const hasNote = retouchNotes[proof.id];

                return (
                  <div
                    key={proof.id}
                    className="bg-[#141414] border border-white/10 overflow-hidden flex flex-col group relative shadow-xl"
                  >
                    <div className="relative aspect-[4/5] bg-black overflow-hidden">
                      <Image src={proof.image} alt={`Proof ${idx + 1}`} fill className="object-cover" />

                      {/* Top Action Buttons */}
                      <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
                        {/* Favorite Heart */}
                        <button
                          onClick={() => toggleFavoriteProof(proof.id)}
                          className={`p-2 rounded-full backdrop-blur-md transition-colors ${
                            isHearted ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'bg-black/60 text-[#FAF9F6] hover:bg-black'
                          }`}
                          title="Heart for album inclusion"
                        >
                          <Heart className={`w-3.5 h-3.5 ${isHearted ? 'fill-[#0B0B0B]' : ''}`} />
                        </button>

                        {/* Retouch Note Modal trigger */}
                        <button
                          onClick={() => {
                            setActiveNoteImageId(proof.id);
                            setNoteText(retouchNotes[proof.id] || '');
                          }}
                          className={`p-2 rounded-full backdrop-blur-md transition-colors ${
                            hasNote ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'bg-black/60 text-[#FAF9F6] hover:bg-black'
                          }`}
                          title="Add retouching instruction"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Proof Serial */}
                      <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-1 text-[9px] uppercase font-mono text-[#A7A096] border border-white/10">
                        PROOF-#{idx + 101} • {proof.camera.split(' ')[0]}
                      </div>
                    </div>

                    {/* Bottom Metadata & Notes display */}
                    <div className="p-4 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-sm text-[#FAF9F6] font-medium">{proof.title}</span>
                        <Link
                          href={`/shop`}
                          className="text-[10px] text-[#C6A66B] uppercase font-mono hover:underline flex items-center gap-1"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>Order Print</span>
                        </Link>
                      </div>

                      {hasNote && (
                        <div className="p-2 bg-white/5 border border-white/5 text-[11px] text-[#A7A096] italic rounded">
                          “{hasNote}”
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Retouch Note Modal */}
            {activeNoteImageId && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-[#141414] border border-white/15 p-6 max-w-md w-full rounded-sm space-y-4">
                  <h4 className="font-serif text-xl text-[#FAF9F6]">Retouching & Framing Notes</h4>
                  <p className="text-xs text-[#A7A096]">
                    Specify crop preferences, monochrome conversion requests, or skin tone adjustments for this proof.
                  </p>
                  <textarea
                    rows={4}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="e.g. Please crop slightly tighter on the jawline and deliver in 12x16 fine art ratio..."
                    className="w-full bg-[#1e1e1e] border border-white/15 p-3 text-xs text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  />
                  <div className="flex justify-end gap-3 pt-2 text-xs">
                    <button
                      onClick={() => setActiveNoteImageId(null)}
                      className="px-4 py-2 text-[#A7A096] hover:text-[#FAF9F6]"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveNote(activeNoteImageId)}
                      className="px-5 py-2 bg-[#C6A66B] text-[#0B0B0B] font-semibold uppercase tracking-wider"
                    >
                      Save Note
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
