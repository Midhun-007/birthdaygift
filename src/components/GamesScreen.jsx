import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  BIRTHDAY_CONTENT,
  MEMORIES_PHOTOS,
  SITE_CONFIG,
} from '../content/config';
import { BackIcon, HeartIcon, KeyCharmIcon } from './Icons';

function ScratchCardGame({ scratchSolved, onScratchSolved, reducedMotion }) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const completedRef = useRef(scratchSolved);
  const lastPointRef = useRef(null);

  const [percentScratched, setPercentScratched] = useState(
    scratchSolved ? 100 : 0
  );

  useEffect(() => {
    completedRef.current = scratchSolved;
    if (scratchSolved) setPercentScratched(100);
  }, [scratchSolved]);

  useEffect(() => {
    if (scratchSolved) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#e8b4b8');
    grad.addColorStop(0.5, '#f4c977');
    grad.addColorStop(1, '#d99a9e');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(9, 11, 26, 0.45)';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH TO REVEAL KEY #18 ♥', w / 2, h / 2);
  }, [scratchSolved]);

  const getPosition = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const calculateProgress = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const { width, height } = canvas;
    const pixels = ctx.getImageData(0, 0, width, height).data;

    const step = 4;
    let total = 0;
    let cleared = 0;

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const alpha = pixels[(y * width + x) * 4 + 3];

        total++;

        if (alpha < 128) {
          cleared++;
        }
      }
    }

    return Math.round((cleared / total) * 100);
  };

  const scratchAt = (e) => {
    if (completedRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const { x, y } = getPosition(e);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 44;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const last = lastPointRef.current;

    ctx.beginPath();

    if (last) {
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(x, y);
    } else {
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.1, y + 0.1);
    }

    ctx.stroke();

    lastPointRef.current = { x, y };

    const pct = calculateProgress();
    setPercentScratched(pct);

    if (pct >= 58 && !completedRef.current) {
      completedRef.current = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      setPercentScratched(100);
      onScratchSolved();

      if (!reducedMotion) {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.55 },
          colors: ['#f4c977', '#e8b4b8', '#fdf6f0'],
        });
      }
    }
  };

  const handlePointerDown = (e) => {
    if (completedRef.current) return;

    isDrawingRef.current = true;
    lastPointRef.current = null;

    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current) return;
    scratchAt(e);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  return (
    <div className="glass-card-strong rounded-3xl p-5 text-center">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs uppercase tracking-widest text-gold font-semibold">
          Game A • Scratch Card
        </span>

        <span className="text-xs text-rosegold">
          {scratchSolved ? 'Unlocked ✓' : `${percentScratched}% scratched`}
        </span>
      </div>

      <div className="relative w-full max-w-[320px] h-[160px] mx-auto rounded-2xl overflow-hidden border border-gold/40 bg-midnight/90 flex flex-col items-center justify-center select-none">
        <div className="flex flex-col items-center justify-center p-4">
          <KeyCharmIcon className="w-6 h-6 text-gold mb-1" />

          <span className="text-[11px] uppercase tracking-widest text-rosegold">
            Birthday Key #18
          </span>

          <span className="font-mono text-4xl font-bold tracking-[0.2em] text-gold mt-1">
            {SITE_CONFIG.scratchCardCode}
          </span>
        </div>

        {!scratchSolved && (
          <canvas
            ref={canvasRef}
            width={320}
            height={160}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
          />
        )}
      </div>

      <p className="text-xs text-cream/75 mt-4 leading-relaxed">
        {scratchSolved
          ? BIRTHDAY_CONTENT.scratchCardMessage
          : 'Use your finger or mouse to scratch off the rose-gold foil (~60%) to reveal key #18.'}
      </p>
    </div>
  );
}

function PhotoMatchUpGame({ matchupSolved, onMatchupSolved, reducedMotion }) {
  const initialCards = useMemo(() => {
    const sixPhotos = MEMORIES_PHOTOS.slice(0, 6);
    const deck = [...sixPhotos, ...sixPhotos].map((p, idx) => ({
      uid: `${p.id}-${idx}`,
      photoId: p.id,
      url: p.url,
      fallbackGradient: p.fallbackGradient,
      label: p.dateLabel,
    }));
    // Deterministic-friendly shuffle
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }, []);

  const [cards, setCards] = useState(initialCards);
  const [flipped, setFlipped] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const allMatched = matchedIds.length === 6;

  const handleFlip = (idx) => {
    if (locked || flipped.includes(idx)) return;
    const card = cards[idx];
    if (matchedIds.includes(card.photoId)) return;

    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [firstIdx, secondIdx] = nextFlipped;
      const first = cards[firstIdx];
      const second = cards[secondIdx];

      if (first.photoId === second.photoId) {
        const nextMatched = [...matchedIds, first.photoId];
        setMatchedIds(nextMatched);
        setFlipped([]);
        setLocked(false);

        if (nextMatched.length === 6) {
          onMatchupSolved();
          if (!reducedMotion) {
            confetti({
              particleCount: 80,
              spread: 80,
              origin: { y: 0.55 },
              colors: ['#e8b4b8', '#f4c977', '#fdf6f0'],
            });
          }
        }
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  const handleRestart = () => {
    const reshuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(reshuffled);
    setFlipped([]);
    setMatchedIds([]);
    setMoves(0);
    setLocked(false);
  };

  return (
    <div className="glass-card-strong rounded-3xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs uppercase tracking-widest text-rosegold font-semibold">
          Game B • Photo Match-Up
        </span>
        <span className="text-xs text-cream/70">
          {matchedIds.length}/6 pairs • {moves} moves
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 perspective-1000">
        {cards.map((card, idx) => {
          const isMatched = matchedIds.includes(card.photoId);
          const isShown = isMatched || flipped.includes(idx);

          return (
            <motion.button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(idx)}
              animate={{
                rotateY: isShown ? 180 : 0,
                scale: isMatched ? [1, 1.08, 1] : 1,
              }}
              transition={{ duration: reducedMotion ? 0.1 : 0.35 }}
              className="aspect-square min-h-[68px] relative preserve-3d rounded-2xl"
            >
              {/* Card Back */}
              <div className="absolute inset-0 backface-hidden rounded-2xl glass-card border border-rosegold/35 flex items-center justify-center">
                <HeartIcon className="w-5 h-5 text-rosegold/70" />
              </div>

              {/* Card Front */}
              <div
                style={{ transform: 'rotateY(180deg)' }}
                className={`absolute inset-0 backface-hidden rounded-2xl overflow-hidden border-2 ${
                  isMatched
                    ? 'border-gold shadow-[0_0_18px_rgba(244,201,119,0.5)]'
                    : 'border-rosegold/50'
                }`}
              >
                <img
                  src={card.url}
                  alt={card.label}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </motion.button>
          );
        })}
      </div>

      {(allMatched || matchupSolved) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 rounded-2xl bg-rosegold/15 border border-rosegold/40 text-center"
        >
          <p className="text-sm text-cream font-medium">
            {BIRTHDAY_CONTENT.matchupMessage}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="mt-2 min-h-[48px] px-4 text-xs text-gold underline underline-offset-4"
          >
            Play Again
          </button>
        </motion.div>
      )}
    </div>
  );
}

export function GamesScreen({
  onBack,
  scratchSolved,
  matchupSolved,
  onScratchSolved,
  onMatchupSolved,
  reducedMotion,
}) {
  const [tab, setTab] = useState('scratch');

  return (
    <div className="max-w-xl mx-auto px-4 pb-12 pt-2 relative z-10">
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

      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setTab('scratch')}
          className={`flex-1 min-h-[48px] rounded-2xl text-sm font-semibold border transition-colors ${
            tab === 'scratch'
              ? 'bg-gold/20 border-gold text-gold'
              : 'glass-card border-white/15 text-cream/70'
          }`}
        >
          Scratch Card {scratchSolved ? '✓' : ''}
        </button>
        <button
          type="button"
          onClick={() => setTab('match')}
          className={`flex-1 min-h-[48px] rounded-2xl text-sm font-semibold border transition-colors ${
            tab === 'match'
              ? 'bg-rosegold/20 border-rosegold text-rosegold-bright'
              : 'glass-card border-white/15 text-cream/70'
          }`}
        >
          Photo Match-Up {matchupSolved ? '✓' : ''}
        </button>
      </div>

      {tab === 'scratch' ? (
        <ScratchCardGame
          scratchSolved={scratchSolved}
          onScratchSolved={onScratchSolved}
          reducedMotion={reducedMotion}
        />
      ) : (
        <PhotoMatchUpGame
          matchupSolved={matchupSolved}
          onMatchupSolved={onMatchupSolved}
          reducedMotion={reducedMotion}
        />
      )}
    </div>
  );
}
