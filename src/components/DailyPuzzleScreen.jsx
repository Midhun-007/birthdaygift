import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { DAILY_QUESTIONS } from '../content/config';
import { generateEcgPath } from '../utils/ecgGenerator';
import {
  BackIcon,
  HeartIcon,
  RxBadge,
  StethoscopeIcon,
} from './Icons';

function EcgStrip({ option, reducedMotion }) {
  const pathD = useMemo(
    () =>
      generateEcgPath({
        rate: option.rate,
        irregularity: option.irregularity,
        hasPWave: option.hasPWave,
        width: 320,
        height: 72,
      }),
    [option.rate, option.irregularity, option.hasPWave]
  );

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-[11px] text-rose-200/80 mb-1 px-1">
        <span className="font-semibold">{option.label}</span>
        <span className="font-mono text-[10px] opacity-75">25 mm/s • Lead II</span>
      </div>
      <div className="ecg-grid rounded-xl border border-rose-400/25 overflow-hidden relative h-[72px]">
        <svg viewBox="0 0 320 72" className="w-full h-full block" preserveAspectRatio="none">
          <motion.path
            d={pathD}
            fill="none"
            stroke="#34d399"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reducedMotion ? 0 : 2.1, ease: 'linear' }}
          />
        </svg>

        {/* Moving green monitor sweep dot */}
        {!reducedMotion && (
          <motion.div
            initial={{ left: '0%', opacity: 1 }}
            animate={{ left: '100%', opacity: [1, 1, 0] }}
            transition={{ duration: 2.1, ease: 'linear' }}
            className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#34d399] pointer-events-none"
          />
        )}
      </div>
    </div>
  );
}

function SlotMachineDigits({ code, reducedMotion }) {
  const digits = String(code).split('');
  return (
    <div className="flex items-center justify-center gap-2 my-3">
      {digits.map((digit, idx) => (
        <div
          key={idx}
          className="w-12 h-14 rounded-2xl bg-midnight/80 border border-gold/50 flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(244,201,119,0.25)]"
        >
          <motion.span
            initial={reducedMotion ? { y: 0 } : { y: -48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: reducedMotion ? 0 : 0.15 + idx * 0.14,
              type: 'spring',
              stiffness: 240,
              damping: 16,
            }}
            className="font-mono text-2xl font-bold text-gold"
          >
            {digit}
          </motion.span>
        </div>
      ))}
    </div>
  );
}

export function DailyPuzzleScreen({
  dayId,
  solvedDays,
  onSolved,
  onBack,
  onTriggerPoolVoice,
  reducedMotion,
}) {
  const question = DAILY_QUESTIONS.find((q) => q.id === dayId);
  const alreadySolved = Boolean(solvedDays[dayId]);

  const [wrongIndices, setWrongIndices] = useState([]);
  const [shakeIdx, setShakeIdx] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [justSolved, setJustSolved] = useState(false);
  const [flyingCode, setFlyingCode] = useState(false);

  useEffect(() => {
    setWrongIndices([]);
    setShakeIdx(null);
    setShowHint(false);
    setJustSolved(false);
    setFlyingCode(false);
  }, [dayId]);

  if (!question) return null;

  const isSolvedView = alreadySolved || justSolved;

  const handleOptionTap = (idx) => {
    if (isSolvedView) return;

    if (idx === question.correctIndex) {
      setJustSolved(true);
      onSolved(question.id, question.code);
      onTriggerPoolVoice('correct');

      if (!reducedMotion) {
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.55 },
          colors: ['#e8b4b8', '#f4c977', '#fdf6f0', '#fb7185'],
        });
        setTimeout(() => {
          setFlyingCode(true);
        }, 850);
      }
    } else {
      if (!wrongIndices.includes(idx)) {
        setWrongIndices((prev) => [...prev, idx]);
      }
      setShakeIdx(idx);
      onTriggerPoolVoice('wrong');
      setTimeout(() => setShakeIdx(null), 450);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 pb-12 pt-2 relative z-10">
      {/* Top back row */}
      <div className="flex items-center justify-between mb-4">
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          onClick={onBack}
          className="min-h-[48px] px-3 rounded-xl glass-card flex items-center gap-1.5 text-sm font-medium text-cream"
        >
          <BackIcon className="w-4 h-4" />
          Calendar
        </motion.button>

        <div className="flex items-center gap-2">
          <RxBadge />
          <span className="text-xs font-semibold text-rosegold">
            Day {question.id} • {question.dateLabel}
          </span>
        </div>
      </div>

      {/* Question Card */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card-strong rounded-3xl p-5 sm:p-6 relative overflow-hidden"
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-cream leading-snug">
            {question.question}
          </h2>

          {question.hint && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setShowHint((h) => !h)}
              className={`min-w-[48px] min-h-[48px] rounded-2xl flex items-center justify-center shrink-0 border transition-colors ${
                showHint
                  ? 'bg-rosegold/25 border-rosegold text-rosegold-bright'
                  : 'bg-white/5 border-white/15 text-cream/75'
              }`}
              aria-label="Toggle stethoscope hint"
              title="Clinical Hint"
            >
              <StethoscopeIcon className="w-5 h-5" />
            </motion.button>
          )}
        </div>

        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 overflow-hidden"
            >
              <div className="rounded-2xl bg-rosegold/10 border border-rosegold/30 px-3.5 py-2.5 text-xs text-rosegold-bright flex items-center gap-2">
                <StethoscopeIcon className="w-4 h-4 shrink-0" />
                <span>{question.hint}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((opt, idx) => {
            const isWrong = wrongIndices.includes(idx);
            const isCorrect = idx === question.correctIndex && isSolvedView;
            const isShaking = shakeIdx === idx;

            return (
              <motion.button
                key={idx}
                type="button"
                disabled={isSolvedView}
                onClick={() => handleOptionTap(idx)}
                initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                animate={
                  isShaking
                    ? { opacity: 1, x: [0, -8, 8, -6, 6, 0] }
                    : { opacity: 1, x: 0 }
                }
                transition={{
                  duration: isShaking ? 0.38 : 0.3,
                  delay: isShaking ? 0 : idx * 0.08,
                }}
                whileHover={!isSolvedView ? { scale: 1.015 } : undefined}
                whileTap={!isSolvedView ? { scale: 0.97 } : undefined}
                className={`w-full min-h-[52px] rounded-2xl p-3.5 text-left border transition-all flex items-center justify-between gap-3 ${
                  isCorrect
                    ? 'bg-emerald-500/20 border-emerald-400/70 text-cream shadow-[0_0_24px_rgba(52,211,153,0.25)]'
                    : isWrong
                    ? 'bg-white/[0.03] border-white/10 text-cream/40 grayscale'
                    : 'bg-white/[0.06] hover:bg-white/[0.1] border-white/15 text-cream'
                }`}
              >
                {question.type === 'ecg' ? (
                  <EcgStrip option={opt} reducedMotion={reducedMotion} />
                ) : (
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-white/10 text-xs font-semibold flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm sm:text-base font-medium">{opt}</span>
                  </div>
                )}

                {isCorrect && (
                  <motion.span
                    animate={reducedMotion ? undefined : { scale: [1, 1.25, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                    className="text-rosegold-bright shrink-0"
                  >
                    <HeartIcon className="w-5 h-5" filled />
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Solved / Reward Reveal Section */}
        <AnimatePresence>
          {isSolvedView && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-6 pt-5 border-t border-rosegold/25 text-center relative"
            >
              <p className="text-sm text-rosegold-bright font-medium mb-2">
                {question.explanation}
              </p>

              <p className="text-xs uppercase tracking-widest text-cream/60">
                Codebook Key #{question.id}
              </p>

              <SlotMachineDigits
                code={question.code}
                reducedMotion={reducedMotion}
              />

              {/* Flying code badge into Codebook */}
              {flyingCode && !reducedMotion && (
                <motion.div
                  initial={{ opacity: 1, y: -30, scale: 1 }}
                  animate={{ opacity: 0, y: -260, x: 90, scale: 0.4 }}
                  transition={{ duration: 0.85, ease: 'easeInOut' }}
                  onAnimationComplete={() => setFlyingCode(false)}
                  className="pointer-events-none inline-block font-mono text-sm font-bold px-3 py-1 rounded-full bg-gold text-midnight shadow-lg"
                >
                  {question.code} → Codebook
                </motion.div>
              )}

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onBack}
                className="mt-2 min-h-[48px] px-6 rounded-2xl bg-rosegold/20 hover:bg-rosegold/30 border border-rosegold/40 text-rosegold-bright text-sm font-semibold"
              >
                Back to Calendar
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
