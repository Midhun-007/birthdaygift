const STORAGE_KEY = 'dr_baby_birthday_quest_v1';

export const DEFAULT_STATE = {
  gateUnlocked: false,
  solvedDays: {}, // { [dayId 1..17]: "1001" }
  scratchSolved: false,
  matchupSolved: false,
  cipherPlaced: {}, // { [slotIndex 1..18]: dayId 1..18 }
  cipherCompleted: false,
  chestUnlocked: false,
  birthdayIntroSeen: false,
  muted: false,
  devFakeDate: null, // "YYYY-MM-DD" or null
  devReducedMotion: false,
};

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      solvedDays: parsed.solvedDays || {},
      cipherPlaced: parsed.cipherPlaced || {},
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveProgress(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

export function resetProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
  return { ...DEFAULT_STATE };
}
