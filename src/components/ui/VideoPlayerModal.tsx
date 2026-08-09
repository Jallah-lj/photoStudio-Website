'use client';

import React, { useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, Film, Sparkles } from 'lucide-react';

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
}

export function VideoPlayerModal({
  isOpen,
  onClose,
  title = 'The Homie Cinema Showreel (4K Anamorphic)',
  subtitle = 'Every frame has a heartbeat. Shot on ARRI Alexa 35 & Cooke Anamorphic Master Primes.',
}: VideoPlayerModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  const chapters = [
    { title: '01 — The Morning Mist (Val d’Orcia)', duration: '0:00 - 1:15' },
    { title: '02 — The Vow in the Olive Grove', duration: '1:15 - 2:40' },
    { title: '03 — Golden Dusk & Basalt Verge', duration: '2:40 - 3:55' },
    { title: '04 — The Midnight Celebration', duration: '3:55 - 5:20' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#060606]/98 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 animate-fade-in select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 text-[#FAF9F6] z-10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5" />
            <span>Homie Cinema Reel • 4K DCI</span>
          </span>
          <h3 className="font-serif text-xl sm:text-2xl text-[#FAF9F6] font-normal">{title}</h3>
        </div>

        <button
          onClick={onClose}
          className="p-2 text-[#A7A096] hover:text-[#FAF9F6] bg-white/5 hover:bg-white/10 rounded-sm"
          aria-label="Close video player"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Video Viewport & Simulated Cinema Experience */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden rounded-sm border border-white/10 bg-black">
        {/* Ambient Video Simulation with curated cinema loops */}
        <div className="relative w-full h-full max-w-6xl max-h-[70vh] aspect-video bg-cover bg-center overflow-hidden flex items-center justify-center">
          <video
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1800&q=85"
          >
            {/* Cinematic Royalty-Free Video stream from reliable CDN */}
            <source
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
              type="video/mp4"
            />
          </video>

          {/* Film Grain & Letterbox Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40 pointer-events-none" />

          {/* Sound Visualizer Bars when unmuted */}
          {!isMuted && (
            <div className="absolute bottom-6 left-6 flex items-end gap-1 pointer-events-none">
              <span className="w-1 bg-[#C6A66B] h-4 animate-pulse" />
              <span className="w-1 bg-[#C6A66B] h-7 animate-pulse delay-75" />
              <span className="w-1 bg-[#C6A66B] h-3 animate-pulse delay-150" />
              <span className="w-1 bg-[#C6A66B] h-6 animate-pulse delay-100" />
              <span className="w-1 bg-[#C6A66B] h-5 animate-pulse delay-200" />
              <span className="text-[10px] text-[#C6A66B] uppercase font-mono tracking-wider ml-2">
                Spatial Acoustic Master Mix
              </span>
            </div>
          )}

          {/* Center Play/Pause Overlay indicator */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-5 bg-black/60 hover:bg-[#C6A66B] text-[#FAF9F6] hover:text-[#0B0B0B] rounded-full transition-all backdrop-blur-md z-10"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>
        </div>
      </div>

      {/* Bottom Chapter Select & Technical Strip */}
      <div className="border-t border-white/10 pt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#A7A096]">
        {/* Chapters */}
        <div className="flex flex-wrap items-center gap-2">
          {chapters.map((ch, idx) => (
            <button
              key={idx}
              onClick={() => setActiveChapter(idx)}
              className={`px-3 py-1.5 border text-[11px] transition-colors rounded-sm ${
                activeChapter === idx
                  ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6] font-semibold'
                  : 'border-white/10 text-[#A7A096] hover:border-white/30'
              }`}
            >
              <span>{ch.title}</span>
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="flex items-center gap-1.5 text-xs text-[#FAF9F6] hover:text-[#C6A66B] transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#C6A66B]" />}
            <span>{isMuted ? 'Muted' : 'Cinema Audio'}</span>
          </button>

          <span className="font-mono text-[10px] text-[#C6A66B] border border-white/10 px-2.5 py-1">
            ARRI Alexa 35 • LogC4 • 24.00 fps
          </span>
        </div>
      </div>
    </div>
  );
}
