import { keyToDate, toDateKey, todayKey } from './dates';

// Versión ingenua de la Fase 2: días consecutivos hasta hoy (o hasta ayer,
// si hoy aún no se marca — la racha no muere mientras el día no termine).
// La Fase 3 la reemplaza por la versión completa: frecuencias semanales,
// protectores de racha y tests.
export function currentStreak(checkInKeys: string[], today: string = todayKey()): number {
  const done = new Set(checkInKeys);
  const cursor = keyToDate(today);

  if (!done.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (done.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** La mejor racha histórica registrada en los check-ins. */
export function recordStreak(checkInKeys: string[]): number {
  const sorted = [...checkInKeys].sort();
  let best = 0;
  let run = 0;
  let previous: Date | null = null;

  for (const key of sorted) {
    const day = keyToDate(key);
    const isConsecutive =
      previous !== null && toDateKey(new Date(previous.getTime() + 24 * 60 * 60 * 1000)) === key;
    run = isConsecutive ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }
  return best;
}
