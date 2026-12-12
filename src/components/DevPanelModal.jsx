import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '../content/config';

const QUICK_DAYS = [11, 12, 15, 20, 28, 29, 30];

export function DevPanelModal({
  isOpen,
  onClose,
  devFakeDate,
  devReducedMotion,
  onSetFakeDate,
  onMarkAllSolved,
  onUnlockScratch,
  onResetAll,
  onToggleReducedMotion,
}) {
  const { year, month } = SITE_CONFIG.dates;

  const formatDay = (d) =>
    `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-midnight/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md glass-card-strong rounded-3xl p-5 border border-amber-400/50 space-y-4 max-h-[90dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
                  For Testing Only
                </span>
                <h2 className="font-serif text-xl font-semibold text-cream mt-1">
                  Developer Panel
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[48px] min-h-[48px] rounded-2xl bg-white/10 text-cream font-bold"
              >
                ✕
              </button>
            </div>

            {/* Fake Date Picker */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-rosegold">
                Fake “Today” Date (currently: {devFakeDate || 'Real device date'})
              </label>
              <div className="flex gap-2">
                <input
                  type="date"
                  min={formatDay(11)}
                  max={formatDay(30)}
                  value={devFakeDate || ''}
                  onChange={(e) => onSetFakeDate(e.target.value || null)}
                  className="flex-1 min-h-[48px] px-3 rounded-xl bg-white/5 border border-white/20 text-sm text-cream"
                />
                <button
                  type="button"
                  onClick={() => onSetFakeDate(null)}
                  className="min-h-[48px] px-3 rounded-xl bg-white/10 text-xs font-semibold text-cream"
                >
                  Real
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_DAYS.map((d) => {
                  const val = formatDay(d);
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => onSetFakeDate(val)}
                      className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium border ${
                        devFakeDate === val
                          ? 'bg-gold text-midnight border-gold font-bold'
                          : 'bg-white/5 border-white/15 text-cream/80'
                      }`}
                    >
                      Dec {d}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Progress Actions */}
            <div className="grid grid-cols-1 gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={onMarkAllSolved}
                className="w-full min-h-[48px] rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-sm font-semibold"
              >
                Mark All 17 Puzzles Solved
              </button>

              <button
                type="button"
                onClick={onUnlockScratch}
                className="w-full min-h-[48px] rounded-2xl bg-rosegold/20 border border-rosegold/40 text-rosegold-bright text-sm font-semibold"
              >
                Unlock Scratch Card Key (#18: 1018)
              </button>

              <button
                type="button"
                onClick={onToggleReducedMotion}
                className="w-full min-h-[48px] rounded-2xl bg-white/10 border border-white/20 text-cream text-sm font-semibold"
              >
                Reduced Motion: {devReducedMotion ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={onResetAll}
                className="w-full min-h-[48px] rounded-2xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-sm font-semibold"
              >
                Reset All Progress
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
