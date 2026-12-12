import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SITE_CONFIG } from '../content/config';
import { HeartIcon } from './Icons';

export function BirthdayUnlockCinematic({ onComplete, reducedMotion }) {
  useEffect(() => {
    if (!reducedMotion) {
      const fire = (originX) =>
        confetti({
          particleCount: 45,
          angle: originX < 0.5 ? 60 : 120,
          spread: 65,
          origin: { x: originX, y: 0.65 },
          colors: ['#f4c977', '#e8b4b8', '#fdf6f0', '#fb7185'],
        });

      const t1 = setTimeout(() => {
        fire(0.2);
        fire(0.8);
      }, 450);

      const t2 = setTimeout(() => {
        confetti({
          particleCount: 70,
          spread: 95,
          origin: { y: 0.45 },
          colors: ['#f4c977', '#e8b4b8', '#fdf6f0'],
        });
      }, 1250);

      const done = setTimeout(onComplete, 3500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(done);
      };
    } else {
      const done = setTimeout(onComplete, 1600);
      return () => clearTimeout(done);
    }
  }, [onComplete, reducedMotion]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-midnight">
      {/* Left & Right Curtains */}
      {!reducedMotion && (
        <>
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '-105%' }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#1a0b24] to-[#2c1233] border-r border-gold/30 z-20 pointer-events-none"
          />
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '105%' }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#1a0b24] to-[#2c1233] border-l border-gold/30 z-20 pointer-events-none"
          />
        </>
      )}

      {/* Center Glowing Text */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.45, duration: 0.8 }}
        className="text-center px-6 relative z-10"
      >
        <motion.div
          animate={reducedMotion ? undefined : { scale: [1, 1.15, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/20 border border-gold/60 flex items-center justify-center text-gold shadow-[0_0_40px_rgba(244,201,119,0.5)]"
        >
          <HeartIcon className="w-8 h-8" filled />
        </motion.div>

        <p className="text-xs uppercase tracking-[0.3em] text-rosegold mb-2">
          December 29
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rosegold-bright via-gold to-rosegold-bright drop-shadow-[0_0_24px_rgba(244,201,119,0.45)]">
          Happy Birthday
        </h1>

        <p className="font-serif italic text-xl text-cream/90 mt-2">
          {SITE_CONFIG.recipientName} ♥
        </p>

        <button
          type="button"
          onClick={onComplete}
          className="mt-8 min-h-[48px] px-5 text-xs text-rosegold/80 underline underline-offset-4"
        >
          Enter Sanctuary →
        </button>
      </motion.div>
    </div>
  );
}
