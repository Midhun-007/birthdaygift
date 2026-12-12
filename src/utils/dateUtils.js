import { SITE_CONFIG } from '../content/config';

/**
 * Returns the effective "now" Date object, respecting the Dev Panel fake date if set.
 */
export function getEffectiveNow(devFakeDate) {
  const realNow = new Date();
  if (!devFakeDate) return realNow;

  const [y, m, d] = devFakeDate.split('-').map(Number);
  if (!y || !m || !d) return realNow;

  return new Date(
    y,
    m - 1,
    d,
    realNow.getHours(),
    realNow.getMinutes(),
    realNow.getSeconds(),
    realNow.getMilliseconds()
  );
}

/**
 * Returns the door state for a puzzle day (Dec 12..Dec 28):
 * - 'solved': already solved
 * - 'today': matches today's date (and unsolved)
 * - 'past_unsolved': date has passed (and unsolved)
 * - 'future': date is in the future
 */
export function getDoorState(puzzleDay, effectiveNow, solvedDays) {
  const { year, month } = SITE_CONFIG.dates;
  const isSolved = Boolean(solvedDays && solvedDays[puzzleDay.id]);
  if (isSolved) return 'solved';

  const nowDateOnly = new Date(
    effectiveNow.getFullYear(),
    effectiveNow.getMonth(),
    effectiveNow.getDate()
  );
  const doorDateOnly = new Date(year, month - 1, puzzleDay.day);

  if (nowDateOnly.getTime() === doorDateOnly.getTime()) return 'today';
  if (nowDateOnly.getTime() > doorDateOnly.getTime()) return 'past_unsolved';
  return 'future';
}

/**
 * Checks whether Dec 29 (Birthday section) is unlocked on the effective date.
 */
export function isBirthdayUnlocked(effectiveNow) {
  const { year, month, birthdayDay } = SITE_CONFIG.dates;
  const nowDateOnly = new Date(
    effectiveNow.getFullYear(),
    effectiveNow.getMonth(),
    effectiveNow.getDate()
  );
  const birthdayDateOnly = new Date(year, month - 1, birthdayDay);
  return nowDateOnly.getTime() >= birthdayDateOnly.getTime();
}

/**
 * Computes countdown from effectiveNow to midnight of targetDay in configured month/year.
 */
export function getCountdownToDay(targetDay, effectiveNow) {
  const { year, month } = SITE_CONFIG.dates;
  const target = new Date(year, month - 1, targetDay, 0, 0, 0, 0);
  const diffMs = Math.max(0, target.getTime() - effectiveNow.getTime());

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    diffMs,
    days,
    hours,
    minutes,
    seconds,
    shortLabel:
      days > 0
        ? `${days}d ${String(hours).padStart(2, '0')}h`
        : `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
    birthdayLabel: `${days} ${days === 1 ? 'day' : 'days'} ${hours} ${hours === 1 ? 'hour' : 'hours'} to go`,
  };
}
