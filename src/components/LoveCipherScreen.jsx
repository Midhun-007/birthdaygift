
import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { DAILY_QUESTIONS, SITE_CONFIG } from '../content/config';
import { playHeartbeat, playSparkleChime } from '../utils/audio';
import { BackIcon, HeartIcon, KeyCharmIcon } from './Icons';

export function LoveCipherScreen({
  solvedDays,
  scratchSolved,
  cipherPlaced,
  cipherCompleted,
  onPlaceSlot,
  onCipherComplete,
  onBack,
  onTriggerVoice,
  muted,
  reducedMotion,
}) {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [shakeSlot, setShakeSlot] = useState(null);

  const [animatingPhase, setAnimatingPhase] = useState(
    cipherCompleted ? 'revealed' : 'placing'
  );

  const [mixingRound, setMixingRound] = useState(1);

  const [revealedLetters, setRevealedLetters] = useState(
    cipherCompleted ? SITE_CONFIG.chestCode.length : 0
  );

  // Prevent the cinematic from starting more than once.
  const cinematicStartedRef = useRef(false);

  // Keep the latest props available to the cinematic callbacks.
  const callbacksRef = useRef({
    onCipherComplete,
    onTriggerVoice,
    muted,
    reducedMotion,
  });

  callbacksRef.current = {
    onCipherComplete,
    onTriggerVoice,
    muted,
    reducedMotion,
  };

  // Build available Codebook keys (1..17 from puzzles, 18 from scratch).
  const codebookKeys = [
    ...DAILY_QUESTIONS.map((q) => ({
      id: q.id,
      label: `#${q.id}`,
      code: solvedDays[q.id] || null,
    })),
    {
      id: 18,
      label: '#18',
      code: scratchSolved ? SITE_CONFIG.scratchCardCode : null,
    },
  ];

  const placedCount = Object.keys(cipherPlaced).length;

  // Trigger cinematic when all 18 keys are placed.
 useEffect(() => {
  if (
    placedCount !== 18 ||
    cipherCompleted ||
    cinematicStartedRef.current
  ) {
    return;
  }

  cinematicStartedRef.current = true;

  setAnimatingPhase('blending');
  callbacksRef.current.onTriggerVoice('cipherSuccess');

  let round = 1;

  const roundTimer = setInterval(() => {
    round += 1;
    setMixingRound(round);

    if (round >= 12) {
      clearInterval(roundTimer);
    }
  }, 330);

  const beatOffsets = [
    200, 1050, 1750, 2320, 2780, 3160, 3480, 3760,
  ];

  const beatTimers = beatOffsets.map((ms) =>
    setTimeout(
      () => playHeartbeat(callbacksRef.current.muted),
      ms
    )
  );

  const revealTimer = setTimeout(() => {
    setAnimatingPhase('revealed');

    playSparkleChime(callbacksRef.current.muted);
    callbacksRef.current.onCipherComplete();

    if (!callbacksRef.current.reducedMotion) {
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.45 },
        colors: ['#f4c977', '#e8b4b8', '#fdf6f0'],
      });
    }

    const codeStr = SITE_CONFIG.chestCode;

    for (let i = 1; i <= codeStr.length; i++) {
      setTimeout(() => setRevealedLetters(i), i * 240);
    }
  }, 4200);

  return () => {
    clearInterval(roundTimer);
    beatTimers.forEach(clearTimeout);
    clearTimeout(revealTimer);

    // Important: allow React StrictMode to start the effect again.
    cinematicStartedRef.current = false;
  };
}, [placedCount, cipherCompleted]);
  const handlePickKey = (keyItem) => {
    if (!selectedSlot || !keyItem.code) return;

    if (keyItem.id === selectedSlot) {
      onPlaceSlot(selectedSlot, keyItem.id);
      setSelectedSlot(null);
      playSparkleChime(muted);
    } else {
      setShakeSlot(selectedSlot);
      onTriggerVoice('cipherWrong');

      setTimeout(() => {
        setShakeSlot(null);
      }, 450);
    }
  };

  // Circle geometry for 18 slots around the heart.
  const radius = 128;

  return (
    <div className="max-w-xl mx-auto px-4 pb-12 pt-2 relative z-10">
      <div className="flex items-center justify-between mb-3">
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          onClick={onBack}
          className="min-h-[48px] px-3 rounded-xl glass-card flex items-center gap-1.5 text-sm font-medium text-cream"
        >
          <BackIcon className="w-4 h-4" />
          Birthday Home
        </motion.button>

        <span className="text-xs font-semibold text-gold">
          {placedCount} / 18 Placed
        </span>
      </div>

      <div className="text-center mb-3">
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-cream">
          The Love Cipher
        </h1>

        <p className="text-xs text-cream/75 mt-1">
          {animatingPhase === 'placing'
            ? 'Tap a numbered slot around the heart, then pick its matching key from your Codebook.'
            : animatingPhase === 'blending'
            ? 'Blending your 18 keys into one...'
            : 'Remember this 6-letter code to open your Treasure Chest!'}
        </p>
      </div>

      {/* Center Heart & 18-Slot Circle */}
      <div className="relative w-[320px] h-[320px] mx-auto my-4 flex items-center justify-center">

        {/* Light rays burst on blending/revealed */}
        {(animatingPhase === 'blending' ||
          animatingPhase === 'revealed') &&
          !reducedMotion && (
            <motion.div
              animate={{
                rotate: 360,
                scale: [0.9, 1.12, 0.95],
              }}
              transition={{
                rotate: {
                  duration: 12,
                  repeat: Infinity,
                  ease: 'linear',
                },
                scale: {
                  duration: 2,
                  repeat: Infinity,
                },
              }}
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-gold/20 via-rosegold/25 to-transparent blur-xl pointer-events-none"
            />
          )}

        {/* Center Heart */}
        <motion.div
          animate={
            animatingPhase === 'blending' && !reducedMotion
              ? { scale: [1, 1.24, 0.96, 1.3, 1] }
              : !reducedMotion
              ? { scale: [1, 1.06, 1] }
              : undefined
          }
          transition={{
            duration: animatingPhase === 'blending' ? 0.55 : 2,
            repeat: Infinity,
          }}
          className="w-28 h-28 rounded-full glass-card-strong border-2 border-rosegold/60 flex flex-col items-center justify-center text-center z-10 shadow-[0_0_40px_rgba(232,180,184,0.35)]"
        >
          <HeartIcon className="w-10 h-10 text-rosegold-bright" filled />

          {animatingPhase === 'blending' && (
            <span className="text-[10px] font-mono text-gold mt-1">
              Round {mixingRound}
            </span>
          )}
        </motion.div>

        {/* 18 Slots in Circle */}
        {Array.from({ length: 18 }, (_, i) => {
          const slotNum = i + 1;
          const angle = (i / 18) * Math.PI * 2 - Math.PI / 2;

          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          const isPlaced = Boolean(cipherPlaced[slotNum]);
          const isSelected = selectedSlot === slotNum;
          const isShaking = shakeSlot === slotNum;

          // Spiral inward when blending.
          const targetX = animatingPhase === 'blending' ? 0 : x;
          const targetY = animatingPhase === 'blending' ? 0 : y;

          const targetScale =
            animatingPhase === 'blending'
              ? 0.2
              : animatingPhase === 'revealed'
              ? 0
              : 1;

          return (
            <motion.button
              key={slotNum}
              type="button"
              disabled={
                animatingPhase !== 'placing' || isPlaced
              }
              onClick={() => setSelectedSlot(slotNum)}
              animate={
                isShaking
                  ? {
                      x: [x - 6, x + 6, x - 4, x + 4, x],
                      y,
                    }
                  : {
                      x: targetX,
                      y: targetY,
                      scale: targetScale,
                      opacity:
                        animatingPhase === 'revealed' ? 0 : 1,
                    }
              }
              transition={{
                duration:
                  animatingPhase === 'blending' ? 1.8 : 0.35,
                delay:
                  animatingPhase === 'blending' ? i * 0.05 : 0,
              }}
              style={{
                left: '50%',
                top: '50%',
                marginLeft: '-22px',
                marginTop: '-22px',
              }}
              className={`absolute w-[44px] h-[44px] rounded-full text-xs font-bold flex items-center justify-center border transition-colors ${
                isPlaced
                  ? 'bg-gold/25 border-gold text-gold shadow-[0_0_14px_rgba(244,201,119,0.45)]'
                  : isSelected
                  ? 'bg-rosegold text-midnight border-cream scale-110 shadow-[0_0_16px_rgba(232,180,184,0.65)]'
                  : 'glass-card border-white/25 text-cream/85'
              }`}
              aria-label={`Cipher slot ${slotNum}`}
            >
              {isPlaced ? '♥' : slotNum}
            </motion.button>
          );
        })}
      </div>

      {/* Mixing Ticker */}
      {animatingPhase === 'blending' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center glass-card rounded-2xl p-3 mb-4 font-mono text-xs text-gold"
        >
          Blending 18 keys... round {mixingRound}...
        </motion.div>
      )}

      {/* Revealed Chest Code */}
      <AnimatePresence>
        {animatingPhase === 'revealed' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card-strong rounded-3xl p-5 text-center border border-gold/60"
          >
            <p className="text-xs uppercase tracking-widest text-rosegold mb-2">
              Your Treasure Chest Code
            </p>

            <div className="flex items-center justify-center gap-2 my-3">
              {SITE_CONFIG.chestCode.split('').map((ch, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={
                    revealedLetters > idx
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0.5, opacity: 0 }
                  }
                  className="w-11 h-13 py-2 rounded-xl bg-midnight border border-gold/60 font-mono text-2xl font-bold text-gold shadow-[0_0_18px_rgba(244,201,119,0.3)]"
                >
                  {ch}
                </motion.div>
              ))}
            </div>

            <p className="text-xs text-cream/75 mb-4">
              Keep <strong>{SITE_CONFIG.chestCode}</strong> handy — head to the Treasure Chest next!
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={onBack}
              className="min-h-[48px] px-6 rounded-2xl bg-gradient-to-r from-rosegold to-gold text-midnight font-semibold text-sm"
            >
              Go to Birthday Home →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Manual Codebook Picker (No auto-fill!) */}
      {animatingPhase === 'placing' && (
        <div className="glass-card rounded-3xl p-4 mt-2">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-rosegold-bright flex items-center gap-1.5">
              <KeyCharmIcon className="w-4 h-4" />

              {selectedSlot
                ? `Pick key for Slot #${selectedSlot}`
                : 'Tap any slot above first'}
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {codebookKeys.map((k) => {
              const alreadyUsed = Object.values(cipherPlaced).includes(k.id);
              const disabled =
                !k.code || alreadyUsed || !selectedSlot;

              return (
                <motion.button
                  key={k.id}
                  type="button"
                  disabled={disabled}
                  whileTap={!disabled ? { scale: 0.93 } : undefined}
                  onClick={() => handlePickKey(k)}
                  className={`min-h-[48px] rounded-xl p-2 text-center border transition-all ${
                    alreadyUsed
                      ? 'bg-gold/10 border-gold/30 text-gold/50 opacity-50'
                      : !k.code
                      ? 'bg-white/[0.02] border-white/10 text-cream/30'
                      : selectedSlot
                      ? 'bg-white/10 hover:bg-rosegold/25 border-rosegold/45 text-cream'
                      : 'bg-white/5 border-white/15 text-cream/70'
                  }`}
                >
                  <span className="block text-[10px] text-rosegold/80">
                    {k.label}
                  </span>

                  <span className="font-mono text-xs font-bold">
                    {k.code || 'Locked'}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
