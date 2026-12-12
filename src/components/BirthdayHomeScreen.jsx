import React from 'react';
import { motion } from 'framer-motion';
import { BackIcon, HeartIcon, KeyCharmIcon, PadlockIcon, RxBadge } from './Icons';

export function BirthdayHomeScreen({
  onBackToCalendar,
  onOpenSection,
  scratchSolved,
  matchupSolved,
  cipherCompleted,
  chestUnlocked,
  solvedCount,
  reducedMotion,
}) {
  const cards = [
    {
      id: 'memories',
      title: 'Memories',
      subtitle: 'Few momemts captured in photos..',
      badge: '7 Photos',
      accent: 'from-rose-500/25 to-plum/40 border-rosegold/45',
      locked: false,
    },
    {
      id: 'games',
      title: 'Mini-Games',
      subtitle: scratchSolved
        ? 'Scratch key #1018 collected! Play Match-Up anytime.'
        : 'Scratch Card (key #18) & Photo Match-Up',
      badge: scratchSolved && matchupSolved ? 'All Done ♥' : scratchSolved ? 'Key #18 ✓' : 'Key #18 Inside',
      accent: 'from-amber-400/20 to-plum/40 border-gold/45',
      locked: false,
    },
    {
      id: 'cipher',
      title: 'Love Cipher',
      subtitle: cipherCompleted
        ? 'All 18 keys blended — chest code revealed!'
        : `Place all 18 keys (${solvedCount + (scratchSolved ? 1 : 0)}/18 ready)`,
      badge: cipherCompleted ? 'Decoded ✓' : '18-Key Lock',
      accent: 'from-fuchsia-500/25 to-plum/40 border-rosegold/50',
      locked: false,
    },
    {
      id: 'chest',
      title: 'Treasure Chest',
      subtitle: !cipherCompleted
        ? 'Complete the Love Cipher first to discover the 6-letter code'
        : chestUnlocked
        ? 'Opened! Revisit your video, gift card & letter'
        : 'Enter your 6-letter chest code to open!',
      badge: !cipherCompleted ? 'Locked' : chestUnlocked ? 'Opened ♥' : 'Ready',
      accent: cipherCompleted
        ? 'from-gold/25 to-rose-900/40 border-gold/65 shadow-[0_0_28px_rgba(244,201,119,0.22)]'
        : 'from-white/5 to-white/[0.02] border-white/15 opacity-65',
      locked: !cipherCompleted,
    },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 pb-12 pt-2 relative z-10">
      <div className="flex items-center justify-between mb-4">
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          onClick={onBackToCalendar}
          className="min-h-[48px] px-3 rounded-xl glass-card flex items-center gap-1.5 text-sm font-medium text-cream"
        >
          <BackIcon className="w-4 h-4" />
          Calendar
        </motion.button>
        <RxBadge />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
          December 29 • Birthday Sanctuary
        </p>
        <h1 className="font-serif text-3xl font-bold text-cream mt-1">
          Happy Birthday, Dr. Scoobe ♥
        </h1>
        <p className="text-xs sm:text-sm text-cream/75 mt-1">
          Explore your memories, earn your final key, and unlock your treasure chest.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card, idx) => (
          <motion.button
            key={card.id}
            type="button"
            disabled={card.locked}
            onClick={() => onOpenSection(card.id)}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            whileHover={!card.locked ? { scale: 1.02 } : undefined}
            whileTap={!card.locked ? { scale: 0.97 } : undefined}
            className={`min-h-[136px] rounded-3xl p-5 text-left glass-card bg-gradient-to-br ${card.accent} flex flex-col justify-between relative overflow-hidden ${
              card.locked ? 'cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-midnight/60 border border-white/15 text-rosegold-bright">
                {card.badge}
              </span>
              {card.locked ? (
                <PadlockIcon className="w-5 h-5 text-cream/45" />
              ) : card.id === 'cipher' ? (
                <KeyCharmIcon className="w-5 h-5 text-gold" />
              ) : (
                <HeartIcon className="w-5 h-5 text-rosegold-bright" filled />
              )}
            </div>

            <div className="mt-4">
              <h2 className="font-serif text-xl font-semibold text-cream">
                {card.title}
              </h2>
              <p className="text-xs text-cream/75 mt-1 leading-relaxed">
                {card.subtitle}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
