import React from 'react';

// Capped at 12 lightweight particles for smooth performance on budget phones
const PARTICLES = [
  { id: 1, left: '8%', size: 12, duration: '15s', delay: '-2s', type: 'heart' },
  { id: 2, left: '19%', size: 7, duration: '12s', delay: '-6s', type: 'sparkle' },
  { id: 3, left: '31%', size: 10, duration: '17s', delay: '-11s', type: 'heart' },
  { id: 4, left: '44%', size: 6, duration: '13s', delay: '-4s', type: 'sparkle' },
  { id: 5, left: '56%', size: 13, duration: '18s', delay: '-9s', type: 'heart' },
  { id: 6, left: '68%', size: 8, duration: '14s', delay: '-1s', type: 'sparkle' },
  { id: 7, left: '79%', size: 11, duration: '16s', delay: '-7s', type: 'heart' },
  { id: 8, left: '91%', size: 6, duration: '12.5s', delay: '-5s', type: 'sparkle' },
  { id: 9, left: '25%', size: 9, duration: '19s', delay: '-13s', type: 'sparkle' },
  { id: 10, left: '62%', size: 10, duration: '15.5s', delay: '-8s', type: 'heart' },
];

export function AmbientBackground({ reducedMotion = false }) {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Base midnight navy -> plum gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070917] via-[#120b20] to-[#1a0d24]" />

      {/* Slowly shifting aurora blobs (transform + opacity only) */}
      <div
        className={`absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-rose-500/15 blur-[95px] ${
          reducedMotion ? '' : 'aurora-blob'
        }`}
      />
      <div
        className={`absolute top-1/3 -right-24 w-[380px] h-[380px] rounded-full bg-fuchsia-700/15 blur-[100px] ${
          reducedMotion ? '' : 'aurora-blob'
        }`}
        style={{ animationDelay: '-6s' }}
      />
      <div
        className={`absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-amber-300/10 blur-[95px] ${
          reducedMotion ? '' : 'aurora-blob'
        }`}
        style={{ animationDelay: '-12s' }}
      />

      {/* Floating hearts & sparkles */}
      {!reducedMotion &&
        PARTICLES.map((p) => (
          <div
            key={p.id}
            className="floating-particle absolute -bottom-8 text-rosegold/40"
            style={{
              left: p.left,
              '--duration': p.duration,
              '--delay': p.delay,
            }}
          >
            {p.type === 'heart' ? (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21s-7.5-4.8-9.5-9.4C.9 8 3 4.5 6.8 4.5c2.1 0 4 1.1 5.2 2.9 1.2-1.8 3.1-2.9 5.2-2.9C21 4.5 23.1 8 21.5 11.6 19.5 16.2 12 21 12 21Z" />
              </svg>
            ) : (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="currentColor" className="text-gold/50">
                <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
              </svg>
            )}
          </div>
        ))}
    </div>
  );
}
