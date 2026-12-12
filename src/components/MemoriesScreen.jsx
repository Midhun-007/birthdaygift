import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MEMORIES_PHOTOS } from '../content/config';
import { BackIcon, HeartIcon } from './Icons';

const ROTATIONS = [-4.5, 3.2, -2.8, 4.4, -3.5, 2.5, -4, 3.8, -2.2, 4.1, -3.1, 2.9];
const FLY_ORIGINS = [
  { x: -60, y: -40 },
  { x: 60, y: -30 },
  { x: -50, y: 50 },
  { x: 55, y: 45 },
];

function PolaroidImage({ photo, className = 'aspect-[4/4.6]' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full ${className} bg-gradient-to-br ${photo.fallbackGradient} flex flex-col items-center justify-center p-3 text-center rounded-sm`}
      >
        <HeartIcon className="w-7 h-7 text-rosegold/70 mb-1" filled />
        <span className="text-[11px] font-serif text-cream/80">{photo.dateLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={photo.url}
      alt={photo.caption}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`w-full ${className} object-cover rounded-sm bg-plum/60`}
    />
  );
}

export function MemoriesScreen({ onBack, reducedMotion }) {
  const [selected, setSelected] = useState(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      className="max-w-2xl mx-auto px-4 pb-12 pt-2 relative z-10"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="flex items-center justify-between mb-4">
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
        <span className="text-xs text-rosegold font-semibold">
          Tap a polaroid ♥
        </span>
      </div>

      <div className="text-center mb-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-cream">
          Our Memories Collage
        </h1>
        <p className="text-xs text-cream/70 mt-1">
          7 moments pinned to our midnight sky.
        </p>
      </div>

      {/* Scattered Polaroids Grid with Parallax */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { x: -tilt.x, y: -tilt.y }
        }
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5"
      >
        {MEMORIES_PHOTOS.map((photo, idx) => {
          const origin = FLY_ORIGINS[idx % FLY_ORIGINS.length];
          const rot = ROTATIONS[idx % ROTATIONS.length];

          return (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelected(photo)}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, x: origin.x, y: origin.y, rotate: rot * 2 }
              }
              animate={{
                opacity: 1,
                x: 0,
                y: reducedMotion ? 0 : [0, idx % 2 === 0 ? -4 : 4, 0],
                rotate: rot,
              }}
              transition={{
                opacity: { duration: 0.45, delay: idx * 0.05 },
                x: { duration: 0.5, delay: idx * 0.05, type: 'spring' },
                rotate: { duration: 0.5, delay: idx * 0.05 },
                y: reducedMotion
                  ? { duration: 0.5 }
                  : {
                      duration: 3.4 + (idx % 3) * 0.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.2,
                    },
              }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
              whileTap={{ scale: 0.96 }}
              className="bg-cream p-2.5 pb-4 rounded-md shadow-[0_14px_30px_rgba(0,0,0,0.55)] text-left relative"
            >
              <PolaroidImage photo={photo} />
              <p className="font-handwriting text-midnight text-sm font-semibold mt-2 truncate">
                {photo.dateLabel} ♥
              </p>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Enlarged Polaroid Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-midnight/85 backdrop-blur-md flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ scale: 0.84, opacity: 0, rotate: -3 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.85, opacity: 0, rotate: 3 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-cream text-midnight p-4 pb-6 rounded-lg shadow-2xl"
            >
              <PolaroidImage photo={selected} className="aspect-[4/4.4]" />
              <div className="mt-3 px-1">
                <span className="text-[11px] uppercase tracking-widest text-rose-700 font-semibold">
                  {selected.dateLabel}
                </span>
                <p className="font-handwriting text-xl leading-snug text-midnight mt-1">
                  {selected.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-4 w-full min-h-[48px] rounded-xl bg-midnight text-cream text-sm font-semibold"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
