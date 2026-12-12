import React from 'react';

export function StethoscopeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4.5 3v6a5.5 5.5 0 0 0 11 0V3" />
      <path d="M10 14.5V17a4 4 0 0 0 8 0v-3.5" />
      <circle cx="18" cy="11.5" r="2" />
      <path d="M3 3h3M14 3h3" />
    </svg>
  );
}

export function HeartIcon({ className = 'w-5 h-5', filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 21s-7.5-4.8-9.5-9.4C.9 8 3 4.5 6.8 4.5c2.1 0 4 1.1 5.2 2.9 1.2-1.8 3.1-2.9 5.2-2.9C21 4.5 23.1 8 21.5 11.6 19.5 16.2 12 21 12 21Z" />
    </svg>
  );
}

export function PadlockIcon({ className = 'w-8 h-8', open = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="4" y="11" width="16" height="10" rx="3" />
      {open ? (
        <path d="M8 11V7a4 4 0 0 1 7.6-1.7" />
      ) : (
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      )}
      <circle cx="12" cy="16" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function KeyCharmIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="7.5" cy="14.5" r="4.5" />
      <path d="M11 11l9-9" />
      <path d="M17 5l2.5 2.5" />
      <path d="M14.5 7.5l2 2" />
    </svg>
  );
}

export function RxBadge({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-wider bg-rosegold/20 text-rosegold-bright border border-rosegold/40 ${className}`}
    >
      Rx ♥
    </span>
  );
}

export function SoundIcon({ muted = false, className = 'w-5 h-5' }) {
  if (muted) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M11 5L6 9H2v6h4l5 4V5z" />
        <path d="M22 9l-6 6M16 9l6 6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

export function HeartbeatDivider({ className = 'w-full max-w-xs mx-auto my-4' }) {
  return (
    <div className={`flex items-center justify-center opacity-60 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 240 28" fill="none" className="w-full h-6 text-rosegold">
        <path
          d="M0 14 H88 L96 14 L102 6 L108 22 L114 3 L120 25 L126 11 L132 14 H240"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function BackIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}
