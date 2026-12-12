import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DAILY_QUESTIONS, SITE_CONFIG } from '../content/config';
import { KeyCharmIcon, PadlockIcon, RxBadge } from './Icons';

export function CodebookModal({
  isOpen,
  onClose,
  solvedDays,
  scratchSolved,
  reducedMotion,
}) {
  const slots = [
    ...DAILY_QUESTIONS.map((q) => ({
      slot: q.id,
      label: q.dateLabel,
      code: solvedDays[q.id] || null,
    })),
    {
      slot: 18,
      label: 'Dec 29',
      code: scratchSolved ? SITE_CONFIG.scratchCardCode : null,
    },
  ];

  const unlockedCount = slots.filter((s) => Boolean(s.code)).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-midnight/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[88dvh] overflow-y-auto glass-card-strong rounded-t-3xl sm:rounded-3xl p-5 sm:p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <RxBadge />
                  <span className="text-xs text-rosegold/80 uppercase tracking-wider">
                    {unlockedCount} / 18 Collected
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-cream mt-1">
                  Your Codebook
                </h2>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                className="min-w-[48px] min-h-[48px] rounded-2xl bg-white/10 text-cream text-sm font-semibold flex items-center justify-center"
                aria-label="Close Codebook"
              >
                ✕
              </motion.button>
            </div>

            <p className="text-xs text-cream/70 mb-4">
              Collect all 18 glass key charms to unlock the Love Cipher on December 29.
            </p>

            {/* 18 Key Charms Grid */}
            <div className="grid grid-cols-3 gap-2.5">
              {slots.map((item, idx) => {
                const isUnlocked = Boolean(item.code);
                return (
                  <motion.div
                    key={item.slot}
                    animate={
                      isUnlocked && !reducedMotion
                        ? { y: [0, -3, 0] }
                        : undefined
                    }
                    transition={
                      isUnlocked && !reducedMotion
                        ? {
                            duration: 3 + (idx % 3) * 0.4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: idx * 0.12,
                          }
                        : undefined
                    }
                    className={`rounded-2xl p-3 text-center relative overflow-hidden border ${
                      isUnlocked
                        ? 'glass-card border-rosegold/55 bg-rosegold/10'
                        : 'bg-white/[0.03] border-white/10 opacity-60'
                    }`}
                  >
                    {isUnlocked && !reducedMotion && (
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="shimmer-bar w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12" />
                      </div>
                    )}

                    <div className="text-[10px] font-medium text-rosegold/80 mb-1">
                      #{item.slot} • {item.label}
                    </div>

                    {isUnlocked ? (
                      <div className="flex flex-col items-center gap-1">
                        <KeyCharmIcon className="w-4 h-4 text-gold" />
                        <span className="font-mono text-sm font-bold tracking-widest text-cream">
                          {item.code}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1 py-0.5">
                        <PadlockIcon className="w-4 h-4 text-cream/40" />
                        <span className="font-mono text-xs text-cream/35">
                          ••••
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
