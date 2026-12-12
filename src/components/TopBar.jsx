import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { HeartIcon, KeyCharmIcon, SoundIcon } from './Icons';

export function TopBar({
  solvedCount,
  totalPuzzles = 17,
  muted,
  onToggleMute,
  onOpenCodebook,
  onLogoTapTrigger,
  devFakeDate,
}) {
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef(null);

  const handleLogoTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      onLogoTapTrigger();
      return;
    }

    tapTimerRef.current = setTimeout(() => {
      tapCountRef.current = 0;
    }, 1500);
  };

  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, solvedCount / totalPuzzles);
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <header className="sticky top-0 z-30 px-3 pt-3 pb-2">
      <div className="max-w-2xl mx-auto glass-card rounded-2xl px-3 py-2 flex items-center justify-between gap-2">
        {/* Logo (5 taps opens hidden Dev Panel) */}
        <button
          type="button"
          onClick={handleLogoTap}
          className="min-h-[48px] px-2 flex items-center gap-2 text-left rounded-xl active:scale-95 transition-transform"
          aria-label="Dr. Scoobe Quest Logo"
        >
          <span className="w-9 h-9 rounded-full bg-rosegold/20 border border-rosegold/40 flex items-center justify-center text-rosegold-bright shadow-[0_0_16px_rgba(232,180,184,0.25)]">
            <HeartIcon className="w-4 h-4" filled />
          </span>
          <div className="leading-tight">
            <span className="font-serif text-sm font-semibold text-cream block">
              Dr. Scoobe Quest
            </span>
            <span className="text-[11px] text-rosegold/80 block">
              {devFakeDate ? `Test: ${devFakeDate}` : 'Dec 12 – 29'}
            </span>
          </div>
        </button>

        {/* Right Controls: Progress Ring, Codebook, Sound */}
        <div className="flex items-center gap-1.5">
          {/* Progress Ring */}
          <div
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/10"
            title={`${solvedCount} of ${totalPuzzles} solved`}
          >
            <svg className="w-9 h-9 -rotate-90" viewBox="0 0 38 38">
              <circle
                cx="19"
                cy="19"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="3"
              />
              <circle
                cx="19"
                cy="19"
                r={radius}
                fill="none"
                stroke="#e8b4b8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500"
              />
            </svg>
            <span className="text-xs font-medium text-cream whitespace-nowrap">
              {solvedCount} of {totalPuzzles}
              <span className="hidden sm:inline"> solved</span>
            </span>
          </div>

          {/* Codebook Button */}
          <motion.button
            id="codebook-btn"
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={onOpenCodebook}
            className="min-w-[48px] min-h-[48px] px-3 rounded-xl bg-rosegold/20 hover:bg-rosegold/30 border border-rosegold/40 text-rosegold-bright flex items-center justify-center gap-1.5 text-xs font-semibold shadow-[0_0_15px_rgba(232,180,184,0.2)]"
            aria-label="Open Codebook"
          >
            <KeyCharmIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Codebook</span>
          </motion.button>

          {/* Sound Toggle */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={onToggleMute}
            className="min-w-[48px] min-h-[48px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-cream flex items-center justify-center"
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
          >
            <SoundIcon muted={muted} className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </header>
  );
}
