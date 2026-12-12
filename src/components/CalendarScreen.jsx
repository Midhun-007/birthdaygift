import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DAILY_QUESTIONS, SITE_CONFIG } from '../content/config';
import {
  getDoorState,
  getCountdownToDay,
  isBirthdayUnlocked,
} from '../utils/dateUtils';
import { HeartIcon, PadlockIcon, RxBadge, HeartbeatDivider } from './Icons';

export function CalendarScreen({
  effectiveNow,
  solvedDays,
  onSelectDay,
  onOpenBirthday,
  reducedMotion,
}) {
  const [, setTick] = useState(0);
  const [flippingId, setFlippingId] = useState(null);

  // Live 1s countdown ticker for future doors & Dec 29
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const birthdayUnlocked = isBirthdayUnlocked(effectiveNow);
  const birthdayCountdown = getCountdownToDay(
    SITE_CONFIG.dates.birthdayDay,
    effectiveNow
  );

  const handleDoorTap = (q, state) => {
    if (state === 'future') return;
    if (reducedMotion) {
      onSelectDay(q.id);
      return;
    }
    setFlippingId(q.id);
    setTimeout(() => {
      setFlippingId(null);
      onSelectDay(q.id);
    }, 380);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pb-12 pt-2 relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-5"
      >
        <div className="inline-flex items-center gap-2 mb-1.5">
          <RxBadge />
          <span className="text-xs uppercase tracking-widest text-rosegold/80">
            Daily Prescription Quest
          </span>
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-cream">
          17 Days Until Your Day
        </h1>
        <p className="text-xs sm:text-sm text-cream/70 mt-1">
          Solve one medical puzzle each day to collect your 4-digit keys.
        </p>
        <HeartbeatDivider className="w-48 mx-auto my-3" />
      </motion.div>

      {/* 17 Doors Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 perspective-1000">
        {DAILY_QUESTIONS.map((q, index) => {
          const state = getDoorState(q, effectiveNow, solvedDays);
          const solvedCode = solvedDays[q.id];
          const countdown =
            state === 'future' ? getCountdownToDay(q.day, effectiveNow) : null;
          const isFlipping = flippingId === q.id;

          return (
            <motion.button
              key={q.id}
              type="button"
              disabled={state === 'future'}
              onClick={() => handleDoorTap(q, state)}
              initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.95 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotateY: isFlipping ? 180 : 0,
              }}
              transition={{
                duration: isFlipping ? 0.36 : 0.35,
                delay: isFlipping ? 0 : Math.min(index * 0.03, 0.45),
                type: 'spring',
                stiffness: 260,
                damping: 22,
              }}
              whileHover={state !== 'future' ? { scale: 1.03 } : undefined}
              whileTap={state !== 'future' ? { scale: 0.95 } : undefined}
              className={`min-h-[104px] rounded-2xl p-3 flex flex-col items-center justify-between text-center relative overflow-hidden preserve-3d transition-colors ${
                state === 'solved'
                  ? 'glass-card border-rosegold/55 bg-rosegold/10 shadow-[0_0_20px_rgba(232,180,184,0.2)]'
                  : state === 'today'
                  ? 'glass-card-strong border-gold/70 shadow-[0_0_26px_rgba(244,201,119,0.35)]'
                  : state === 'past_unsolved'
                  ? 'glass-card border-rosegold/35 hover:border-rosegold/60'
                  : 'bg-white/[0.03] border border-white/10 opacity-65 cursor-not-allowed backdrop-blur-md'
              }`}
              aria-label={`${q.dateLabel}: ${state}`}
            >
              {/* Today pulsing ring */}
              {state === 'today' && !reducedMotion && (
                <motion.span
                  animate={{ opacity: [0.35, 0.85, 0.35], scale: [0.98, 1.02, 0.98] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-2xl border-2 border-gold/60 pointer-events-none"
                />
              )}

              <span className="text-[11px] font-semibold uppercase tracking-wider text-rosegold/90">
                {q.dateLabel}
              </span>

              {state === 'solved' && (
                <>
                  <HeartIcon className="w-6 h-6 text-rosegold-bright" filled />
                  <span className="font-mono text-xs font-bold tracking-widest text-gold bg-midnight/60 px-2 py-0.5 rounded-full border border-gold/30">
                    {solvedCode}
                  </span>
                </>
              )}

              {state === 'today' && (
                <>
                  <span className="text-xs font-semibold text-gold">
                    Today ♥
                  </span>
                  <span className="text-[11px] text-cream/85 bg-gold/15 px-2 py-0.5 rounded-full border border-gold/30">
                    Tap to open
                  </span>
                </>
              )}

              {state === 'past_unsolved' && (
                <>
                  <span className="w-7 h-7 rounded-full bg-rosegold/15 flex items-center justify-center text-rosegold-bright text-xs font-bold">
                    #{q.id}
                  </span>
                  <span className="text-[11px] text-cream/80">Open</span>
                </>
              )}

              {state === 'future' && (
                <>
                  <PadlockIcon className="w-5 h-5 text-cream/40" />
                  <span className="font-mono text-[10px] text-cream/55">
                    {countdown?.shortLabel}
                  </span>
                </>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Big Glowing Dec 29 Heart Door */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-6"
      >
        <motion.button
          type="button"
          onClick={() => {
            if (birthdayUnlocked) onOpenBirthday();
          }}
          whileHover={birthdayUnlocked ? { scale: 1.02 } : undefined}
          whileTap={birthdayUnlocked ? { scale: 0.97 } : undefined}
          className={`w-full min-h-[112px] rounded-3xl p-5 flex items-center justify-between gap-4 relative overflow-hidden text-left transition-all ${
            birthdayUnlocked
              ? 'glass-card-strong border-gold/70 shadow-[0_0_40px_rgba(244,201,119,0.3)] cursor-pointer'
              : 'glass-card border-white/15 opacity-80 cursor-default'
          }`}
        >
          {birthdayUnlocked && !reducedMotion && (
            <motion.div
              animate={{ opacity: [0.25, 0.55, 0.25] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-rosegold/15 via-gold/15 to-rosegold/15 pointer-events-none"
            />
          )}

          <div className="flex items-center gap-4 relative z-10">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                birthdayUnlocked
                  ? 'bg-gradient-to-br from-rosegold to-gold text-midnight shadow-[0_0_24px_rgba(244,201,119,0.5)]'
                  : 'bg-white/10 text-rosegold/60'
              }`}
            >
              <HeartIcon className="w-7 h-7" filled={birthdayUnlocked} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-widest text-gold font-semibold">
                  Dec 29 • Finale
                </span>
              </div>
              <h2 className="font-serif text-xl font-semibold text-cream">
                {birthdayUnlocked
                  ? 'Happy Birthday, Dr. Baby! ♥'
                  : 'Birthday Sanctuary'}
              </h2>
              <p className="text-xs text-cream/75 mt-0.5">
                {birthdayUnlocked
                  ? 'Tap to open your memories, mini-games, cipher & chest'
                  : `Unlocks Dec 29 — ${birthdayCountdown.birthdayLabel}`}
              </p>
            </div>
          </div>

          <span className="relative z-10 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-cream shrink-0">
            {birthdayUnlocked ? 'Enter →' : 'Locked'}
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
}
