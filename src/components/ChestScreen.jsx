import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { BIRTHDAY_CONTENT, SITE_CONFIG } from '../content/config';
import { BackIcon, HeartIcon, RxBadge } from './Icons';

const DIAL_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');

function TreasureChestSvg({ isOpen, isRattling, reducedMotion }) {
  return (
    <motion.svg
      viewBox="0 0 220 170"
      className="w-52 h-40 mx-auto drop-shadow-[0_18px_35px_rgba(0,0,0,0.75)]"
      animate={
        isRattling
          ? { x: [0, -8, 8, -6, 6, 0], rotate: [0, -2, 2, -1, 1, 0] }
          : { x: 0, rotate: 0 }
      }
      transition={{ duration: 0.42 }}
    >
      {/* Golden inner glow when open */}
      {isOpen && (
        <ellipse
          cx="110"
          cy="78"
          rx="74"
          ry="28"
          fill="#f4c977"
          opacity="0.45"
        />
      )}

      {/* Chest Base */}
      <rect
        x="34"
        y="76"
        width="152"
        height="74"
        rx="10"
        fill="#3a1c2e"
        stroke="#e8b4b8"
        strokeWidth="3"
      />
      {/* Gold metal straps on base */}
      <rect x="64" y="76" width="12" height="74" fill="#f4c977" opacity="0.85" />
      <rect x="144" y="76" width="12" height="74" fill="#f4c977" opacity="0.85" />

      {/* Chest Lid (rotates/lifts open) */}
      <motion.g
        style={{ transformOrigin: '110px 76px' }}
        animate={
          isOpen
            ? { y: -26, rotate: -14, scaleY: 0.85 }
            : { y: 0, rotate: 0, scaleY: 1 }
        }
        transition={{ duration: reducedMotion ? 0.1 : 0.7, type: 'spring' }}
      >
        <path
          d="M32 76 C32 36, 188 36, 188 76 Z"
          fill="#4b233a"
          stroke="#e8b4b8"
          strokeWidth="3"
        />
        <path d="M64 46 L76 46 L76 76 L64 76 Z" fill="#f4c977" opacity="0.9" />
        <path d="M144 46 L156 46 L156 76 L144 76 Z" fill="#f4c977" opacity="0.9" />
      </motion.g>

      {/* Center Lock Clasp (drops when open) */}
      <motion.g
        animate={isOpen ? { y: 36, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <rect
          x="96"
          y="66"
          width="28"
          height="32"
          rx="6"
          fill="#f4c977"
          stroke="#090b1a"
          strokeWidth="2"
        />
        <circle cx="110" cy="82" r="4" fill="#090b1a" />
      </motion.g>
    </motion.svg>
  );
}

function TypewriterLetter({ letter, reducedMotion }) {
  const [visibleLines, setVisibleLines] = useState(
    reducedMotion ? letter.lines.length : 0
  );

  useEffect(() => {
    if (reducedMotion) {
      setVisibleLines(letter.lines.length);
      return;
    }
    const timers = letter.lines.map((_, idx) =>
      setTimeout(() => setVisibleLines(idx + 1), 500 + idx * 650)
    );
    return () => timers.forEach(clearTimeout);
  }, [letter.lines, reducedMotion]);

  return (
    <div className="glass-card-strong rounded-3xl p-6 border border-rosegold/45 bg-gradient-to-br from-rose-950/40 to-midnight/90">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs uppercase tracking-widest text-rosegold font-semibold">
          Reward 3 • Love Letter
        </span>
        <RxBadge />
      </div>

      <div className="font-handwriting text-xl sm:text-2xl text-cream/95 space-y-2.5 leading-relaxed">
        <p className="text-rosegold-bright">{letter.greeting}</p>
        {letter.lines.map((line, idx) => (
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 6 }}
            animate={
              visibleLines > idx ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }
            }
            transition={{ duration: 0.55 }}
          >
            {line}
          </motion.p>
        ))}
        {visibleLines >= letter.lines.length && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gold pt-2"
          >
            {letter.signOff}
          </motion.p>
        )}
      </div>
    </div>
  );
}

export function ChestScreen({
  chestUnlocked,
  onChestUnlock,
  onBack,
  onTriggerVoice,
  reducedMotion,
}) {
  const targetLen = SITE_CONFIG.chestCode.length;
  const [dialValues, setDialValues] = useState(
    Array.from({ length: targetLen }, () => 'A')
  );
  const [quickInput, setQuickInput] = useState('');
  const [isRattling, setIsRattling] = useState(false);
  const [copied, setCopied] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);

  const cycleChar = (index, delta) => {
    setDialValues((prev) => {
      const next = [...prev];
      const curIdx = DIAL_CHARS.indexOf(next[index]);
      const newIdx = (curIdx + delta + DIAL_CHARS.length) % DIAL_CHARS.length;
      next[index] = DIAL_CHARS[newIdx];
      return next;
    });
  };

  const handleQuickInputChange = (val) => {
    const clean = val.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, targetLen);
    setQuickInput(clean);
    if (clean.length > 0) {
      setDialValues((prev) =>
        prev.map((ch, idx) => (clean[idx] ? clean[idx] : ch))
      );
    }
  };

  const handleAttemptOpen = (e) => {
    e.preventDefault();
    const entered = dialValues.join('').toUpperCase();
    // TODO: Later: replace the hard-coded chest code with real encryption of the gift payload.
    if (entered === SITE_CONFIG.chestCode.toUpperCase()) {
      onChestUnlock();
      onTriggerVoice('chestOpen');
      if (!reducedMotion) {
        confetti({
          particleCount: 100,
          spread: 100,
          origin: { y: 0.48 },
          colors: ['#f4c977', '#e8b4b8', '#fdf6f0', '#fb7185'],
        });
      }
    } else {
      setIsRattling(true);
      onTriggerVoice('chestWrong');
      setTimeout(() => setIsRattling(false), 480);
    }
  };

  const handleCopyGiftCode = async () => {
    try {
      await navigator.clipboard.writeText(BIRTHDAY_CONTENT.giftCard.code);
    } catch {
      // Fallback ignored if clipboard blocked
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto px-4 pb-16 pt-2 relative z-10">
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
      </div>

      <div className="text-center mb-4">
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-cream">
          {chestUnlocked ? 'Your Birthday Treasure ♥' : 'The Treasure Chest'}
        </h1>
        <p className="text-xs text-cream/70 mt-1">
          {chestUnlocked
            ? 'Every gift unlocked with love.'
            : 'Spin the 6-letter dial (or type below) with your Love Cipher code.'}
        </p>
      </div>

      <TreasureChestSvg
        isOpen={chestUnlocked}
        isRattling={isRattling}
        reducedMotion={reducedMotion}
      />

      {!chestUnlocked ? (
        <form
          onSubmit={handleAttemptOpen}
          className="glass-card-strong rounded-3xl p-5 mt-4 text-center"
        >
          {/* 6-Letter Dial */}
          <div className="grid grid-cols-6 gap-1.5 sm:gap-2 mb-4">
            {dialValues.map((ch, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => cycleChar(idx, 1)}
                  className="w-full min-h-[48px] rounded-xl bg-white/5 hover:bg-white/10 text-xs text-rosegold flex items-center justify-center"
                  aria-label={`Dial ${idx + 1} up`}
                >
                  ▲
                </button>
                <div className="w-full h-12 rounded-xl bg-midnight border border-gold/50 flex items-center justify-center font-mono text-xl font-bold text-gold">
                  {ch}
                </div>
                <button
                  type="button"
                  onClick={() => cycleChar(idx, -1)}
                  className="w-full min-h-[48px] rounded-xl bg-white/5 hover:bg-white/10 text-xs text-rosegold flex items-center justify-center"
                  aria-label={`Dial ${idx + 1} down`}
                >
                  ▼
                </button>
              </div>
            ))}
          </div>

          <input
            type="text"
            value={quickInput}
            onChange={(e) => handleQuickInputChange(e.target.value)}
            placeholder="Or type 6-letter code here..."
            maxLength={targetLen}
            className="w-full min-h-[48px] px-4 mb-3 rounded-2xl bg-white/5 border border-white/15 text-center font-mono uppercase tracking-widest text-sm text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold"
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-rosegold to-gold text-midnight font-semibold text-base shadow-[0_8px_24px_rgba(244,201,119,0.3)]"
          >
            Open Treasure Chest
          </motion.button>
        </form>
      ) : (
        <div className="space-y-5 mt-5">
          {/* Reward 1: Video Card */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card-strong rounded-3xl p-5 border border-rosegold/45"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-widest text-rosegold font-semibold">
                Reward 1 • Video Message
              </span>
              <RxBadge />
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-video bg-midnight border border-white/15">
              {playingVideo && BIRTHDAY_CONTENT.videoReward.videoUrl ? (
                <video
                  src={BIRTHDAY_CONTENT.videoReward.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <img
                    src={BIRTHDAY_CONTENT.videoReward.posterUrl}
                    alt={BIRTHDAY_CONTENT.videoReward.title}
                    className="w-full h-full object-cover opacity-75"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/30 to-transparent flex flex-col items-center justify-center p-4 text-center">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setPlayingVideo((p) => !p)}
                      className="w-16 h-16 rounded-full bg-gold text-midnight flex items-center justify-center shadow-[0_0_25px_rgba(244,201,119,0.5)] text-xl font-bold mb-2"
                      aria-label="Play birthday video"
                    >
                      {playingVideo ? '❚❚' : '▶'}
                    </motion.button>
                    <h3 className="font-serif text-lg font-semibold text-cream">
                      {BIRTHDAY_CONTENT.videoReward.title}
                    </h3>
                    {playingVideo && (
                      <p className="text-xs text-rosegold-bright mt-1 max-w-xs">
                        “{BIRTHDAY_CONTENT.videoReward.dummyTranscript}”
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          </motion.div> */}

          {/* Reward 2: Gift Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="rounded-3xl p-6 bg-gradient-to-br from-gold/30 via-rosegold/20 to-plum border border-gold/60 shadow-[0_12px_35px_rgba(244,201,119,0.2)] relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-widest text-gold font-semibold">
                Reward 2 • {BIRTHDAY_CONTENT.giftCard.brand}
              </span>
              <RxBadge />
            </div>

            <h3 className="font-serif text-2xl font-bold text-cream">
              {BIRTHDAY_CONTENT.giftCard.title}
            </h3>
            <p className="text-xs text-cream/80 mt-1 mb-4">
              {BIRTHDAY_CONTENT.giftCard.note}
            </p>

            <div className="flex items-center justify-between gap-2 bg-midnight/75 rounded-2xl p-3 border border-gold/40">
              <span className="font-mono text-base font-bold tracking-widest text-gold">
                {BIRTHDAY_CONTENT.giftCard.code}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={handleCopyGiftCode}
                className="min-h-[48px] px-4 rounded-xl bg-gold text-midnight text-xs font-bold shrink-0"
              >
                {copied ? 'Copied ✓' : 'Tap to copy'}
              </motion.button>
            </div>
          </motion.div>

          {/* Reward 3: Typing Love Letter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            <TypewriterLetter
              letter={BIRTHDAY_CONTENT.letter}
              reducedMotion={reducedMotion}
            />
          </motion.div>

          {/* Final Teaser Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05 }}
            className="glass-card rounded-3xl p-6 text-center border border-rosegold/35"
          >
            <HeartIcon className="w-6 h-6 text-rosegold-bright mx-auto mb-2" filled />
            <h3 className="font-serif text-xl font-semibold text-cream">
              {BIRTHDAY_CONTENT.teaser.title}
            </h3>
            <p className="text-sm text-rosegold/90 mt-1 italic">
              {BIRTHDAY_CONTENT.teaser.line}
            </p>
          </motion.div>
        </div>
      )}
    </div>
  );
}
