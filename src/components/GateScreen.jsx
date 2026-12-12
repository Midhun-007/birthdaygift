import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SITE_CONFIG } from '../content/config';
import { PadlockIcon, HeartbeatDivider } from './Icons';

export function GateScreen({ onUnlock, onTriggerVoice, reducedMotion }) {
  const [phrase, setPhrase] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [phase, setPhase] = useState('locked'); // 'locked' | 'burst' | 'intro'
  const [visibleLines, setVisibleLines] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = phrase.trim().toLowerCase();
    const expected = SITE_CONFIG.secretPhrase.trim().toLowerCase();

    if (cleaned !== expected) {
      setErrorMsg(SITE_CONFIG.gateWrongCaption);
      setShakeKey((k) => k + 1);
      return;
    }

    setErrorMsg('');
    setPhase('burst');
    onTriggerVoice('welcome');

    if (!reducedMotion) {
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.45 },
        colors: ['#f4c977', '#e8b4b8', '#fdf6f0'],
      });
    }

    setTimeout(() => {
      setPhase('intro');
      setVisibleLines(1);
      setTimeout(() => setVisibleLines(2), 1100);
      setTimeout(() => setVisibleLines(3), 2200);
      setTimeout(() => {
        onUnlock();
      }, 4100);
    }, 950);
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-5 py-8 relative z-10">
      <AnimatePresence mode="wait">
        {phase !== 'intro' ? (
          <motion.div
            key="gate-box"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45 }}
            className="w-full max-w-sm glass-card-strong rounded-3xl p-7 text-center relative overflow-hidden"
          >
            {/* Golden burst overlay when unlocked */}
            {phase === 'burst' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 0.85, 0], scale: [0.4, 2.2, 2.8] }}
                transition={{ duration: 0.9 }}
                className="absolute inset-0 rounded-full bg-radial bg-gold/30 blur-2xl pointer-events-none"
              />
            )}

            {/* Glowing Padlock */}
            <motion.div
              key={shakeKey}
              animate={
                phase === 'burst'
                  ? { rotate: [0, -14, 14, 0], scale: [1, 1.18, 1.05] }
                  : shakeKey > 0
                  ? { x: [0, -10, 10, -8, 8, -4, 0] }
                  : { y: [0, -4, 0] }
              }
              transition={
                phase === 'burst'
                  ? { duration: 0.65 }
                  : shakeKey > 0
                  ? { duration: 0.42 }
                  : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className={`w-20 h-20 mx-auto mb-5 rounded-full flex items-center justify-center border ${
                phase === 'burst'
                  ? 'bg-gold/20 border-gold text-gold shadow-[0_0_36px_rgba(244,201,119,0.55)]'
                  : 'bg-rosegold/15 border-rosegold/40 text-rosegold-bright shadow-[0_0_30px_rgba(232,180,184,0.3)]'
              }`}
            >
              <PadlockIcon className="w-9 h-9" open={phase === 'burst'} />
            </motion.div>

            <h1 className="font-serif text-2xl font-semibold text-cream leading-snug mb-2">
              This was made only for you, {SITE_CONFIG.recipientName}.
            </h1>

            <HeartbeatDivider className="w-44 mx-auto my-3" />

            <p className="text-xs text-rosegold/80 mb-5">
              How do you call me baby??
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                value={phrase}
                onChange={(e) => {
                  setPhrase(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Type secret phrase..."
                autoComplete="off"
                autoCapitalize="none"
                className="w-full min-h-[48px] px-4 rounded-2xl bg-white/5 border border-rosegold/30 focus:border-rosegold focus:outline-none text-center text-cream placeholder:text-cream/40 text-base transition-colors"
                aria-label="Secret phrase"
              />

              <AnimatePresence>
                {errorMsg && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs font-medium text-rose-300"
                  >
                    {errorMsg}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                disabled={phase === 'burst'}
                className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-rosegold to-gold text-midnight font-semibold text-base shadow-[0_8px_25px_rgba(232,180,184,0.35)] disabled:opacity-70"
              >
                {phase === 'burst' ? 'Unlocked ♥' : 'Unlock My Gift'}
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="gate-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-md text-center px-4 space-y-6"
          >
            {SITE_CONFIG.gateIntroLines.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={
                  visibleLines >= idx + 1
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 12 }
                }
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`font-serif ${
                  idx === 2
                    ? 'text-2xl text-rosegold-bright font-semibold'
                    : 'text-lg text-cream/90 italic'
                }`}
              >
                {line}
              </motion.p>
            ))}

            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1.4 }}
              onClick={onUnlock}
              className="mt-4 min-h-[48px] px-5 text-xs text-rosegold underline underline-offset-4"
            >
              Skip intro →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
