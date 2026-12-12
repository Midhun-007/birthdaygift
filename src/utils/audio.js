import { VOICE_CAPTIONS } from '../content/config';

let audioCtx = null;
let lastWrongKey = null;
let lastCorrectKey = null;
let currentAudio = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playSynthChime(variant = 'soft') {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playTone = (freq, startOffset, duration, type = 'sine', peakGain = 0.09) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.03);
  };

  if (variant === 'wrong') {
    playTone(330, 0, 0.16, 'triangle', 0.07);
    playTone(262, 0.12, 0.24, 'triangle', 0.06);
  } else if (variant === 'correct' || variant === 'success') {
    playTone(523.25, 0, 0.22, 'sine', 0.08);
    playTone(659.25, 0.09, 0.25, 'sine', 0.08);
    playTone(783.99, 0.18, 0.35, 'sine', 0.09);
  } else if (variant === 'open') {
    playTone(440, 0, 0.2, 'sine', 0.07);
    playTone(554.37, 0.08, 0.24, 'sine', 0.07);
    playTone(659.25, 0.16, 0.28, 'sine', 0.08);
    playTone(880, 0.24, 0.45, 'sine', 0.09);
  } else {
    playTone(587.33, 0, 0.22, 'sine', 0.06);
    playTone(783.99, 0.1, 0.3, 'sine', 0.06);
  }
}

/**
 * Plays /audio/<key>.m4a if it exists and is playable, otherwise falls back
 * to a synthesized soft WebAudio chime. Returns the caption string.
 */
export function playVoice(key, { muted = false, onCaption } = {}) {
  const caption = VOICE_CAPTIONS[key] || '';
  if (onCaption && caption) {
    onCaption(caption, key);
  }

  if (muted) return caption;

  const isWrong = key.toLowerCase().includes('wrong');
  const isOpen = key === 'chestOpen' || key === 'cipherSuccess';
  const isCorrect = key.startsWith('correct') || key === 'welcome';
  const fallbackVariant = isWrong ? 'wrong' : isOpen ? 'open' : isCorrect ? 'correct' : 'soft';

  try {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    const audio = new Audio(`/audio/${key}.m4a`);
    audio.volume = 0.9;
    currentAudio = audio;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        playSynthChime(fallbackVariant);
      });
    }
  } catch {
    playSynthChime(fallbackVariant);
  }

  return caption;
}

/**
 * Picks a random key from wrong1..wrong6 or correct1..correct6 without immediate repeats.
 */
export function playPoolVoice(poolType, { muted = false, onCaption } = {}) {
  const keys =
    poolType === 'wrong'
      ? ['wrong1', 'wrong2', 'wrong3', 'wrong4', 'wrong5', 'wrong6']
      : ['correct1', 'correct2', 'correct3', 'correct4', 'correct5', 'correct6'];

  const lastKey = poolType === 'wrong' ? lastWrongKey : lastCorrectKey;
  const candidates = keys.filter((k) => k !== lastKey);
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];

  if (poolType === 'wrong') lastWrongKey = chosen;
  else lastCorrectKey = chosen;

  return playVoice(chosen, { muted, onCaption });
}

/**
 * Synthesizes a realistic lub-dub heartbeat sound via WebAudio.
 */
export function playHeartbeat(muted = false) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const thump = (offset, startFreq, endFreq, gainPeak) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now + offset);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + offset + 0.09);

    gain.gain.setValueAtTime(0.0001, now + offset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + offset + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.13);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + 0.14);
  };

  // S1 ("lub") + S2 ("dub")
  thump(0, 95, 42, 0.22);
  thump(0.16, 115, 50, 0.16);
}

export function playSparkleChime(muted = false) {
  if (muted) return;
  playSynthChime('open');
}
