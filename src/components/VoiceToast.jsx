import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function VoiceToast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-sm pointer-events-none"
        >
          <div
            className={`glass-card-strong rounded-2xl px-4 py-3 flex items-center gap-3 border ${
              toast.tone === 'wrong'
                ? 'border-rose-400/40'
                : 'border-rosegold/50'
            }`}
          >
            {/* Tiny animated voice waveform bars */}
            <div className="flex items-center gap-0.5 h-5 shrink-0" aria-hidden="true">
              {[0.5, 1, 0.7, 0.9].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ scaleY: [0.4, h, 0.35] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.75,
                    delay: i * 0.12,
                  }}
                  className={`w-1 h-4 rounded-full origin-center ${
                    toast.tone === 'wrong' ? 'bg-rose-300' : 'bg-rosegold-bright'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm font-medium text-cream leading-snug">
              “{toast.text}”
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
