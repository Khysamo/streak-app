import { keyToDate, toDateKey, todayKey, weekKeysContaining } from './dates';
import { isDueOn, type Frequency } from './frequency';

const MAX_DAYS_BACK = 3650; // ~10 años: límite de seguridad para los bucles
const MAX_WEEKS_BACK = 520;

// --- daily y specificDays comparten la misma forma: avanzar día por día,
// contando solo los días "programados" (isDueOn). daily siempre está
// programado, así que ambos casos usan el mismo algoritmo. -------------

function dailyLikeCurrentStreak(frequency: Frequency, checkInKeys: string[], today: string): number {
  const done = new Set(checkInKeys);
  const cursor = keyToDate(today);
  const todayIsDue = isDueOn(frequency, cursor);
  const todayDone = done.has(toDateKey(cursor));

  // Si hoy está programado y aún no se cumple, el día no cuenta como
  // fallado mientras no termine: se empieza a contar desde ayer.
  if (todayIsDue && !todayDone) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  for (let i = 0; i < MAX_DAYS_BACK; i++) {
    if (isDueOn(frequency, cursor)) {
      if (!done.has(toDateKey(cursor))) break;
      streak += 1;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function dailyLikeRecordStreak(frequency: Frequency, checkInKeys: string[]): number {
  if (checkInKeys.length === 0) return 0;
  const done = new Set(checkInKeys);
  const sorted = [...checkInKeys].sort();
  const cursor = keyToDate(sorted[0]);
  const end = keyToDate(sorted[sorted.length - 1]);

  let best = 0;
  let run = 0;
  for (let i = 0; i < MAX_DAYS_BACK && cursor <= end; i++) {
    if (isDueOn(frequency, cursor)) {
      if (done.has(toDateKey(cursor))) {
        run += 1;
        best = Math.max(best, run);
      } else {
        run = 0;
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return best;
}

// --- daysPerWeek: la unidad no es el día sino la semana. Una semana
// "cuenta" si tiene al menos `count` check-ins. La semana en curso nunca
// rompe la racha (todavía puede completarse) — solo suma si ya llegó a la meta.

function countInWeek(weekKeys: string[], done: Set<string>): number {
  return weekKeys.filter((key) => done.has(key)).length;
}

function daysPerWeekCurrentStreak(count: number, checkInKeys: string[], today: string): number {
  const done = new Set(checkInKeys);
  const cursor = keyToDate(today);
  let weekKeys = weekKeysContaining(cursor);

  let streak = 0;
  if (countInWeek(weekKeys, done) >= count) {
    streak += 1;
  }
  cursor.setDate(cursor.getDate() - 7);

  for (let i = 0; i < MAX_WEEKS_BACK; i++) {
    weekKeys = weekKeysContaining(cursor);
    if (countInWeek(weekKeys, done) < count) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 7);
  }
  return streak;
}

function daysPerWeekRecordStreak(count: number, checkInKeys: string[]): number {
  if (checkInKeys.length === 0) return 0;
  const done = new Set(checkInKeys);
  const sorted = [...checkInKeys].sort();
  const cursor = keyToDate(sorted[0]);
  const end = keyToDate(sorted[sorted.length - 1]);

  let best = 0;
  let run = 0;
  for (let i = 0; i < MAX_WEEKS_BACK && cursor <= end; i++) {
    const weekKeys = weekKeysContaining(cursor);
    if (countInWeek(weekKeys, done) >= count) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 0;
    }
    cursor.setDate(cursor.getDate() + 7);
  }
  return best;
}

/** Racha actual de un hábito individual, respetando su frecuencia. */
export function currentStreak(
  frequency: Frequency,
  checkInKeys: string[],
  today: string = todayKey()
): number {
  return frequency.type === 'daysPerWeek'
    ? daysPerWeekCurrentStreak(frequency.count, checkInKeys, today)
    : dailyLikeCurrentStreak(frequency, checkInKeys, today);
}

/** Mejor racha histórica de un hábito, respetando su frecuencia. */
export function recordStreak(frequency: Frequency, checkInKeys: string[]): number {
  return frequency.type === 'daysPerWeek'
    ? daysPerWeekRecordStreak(frequency.count, checkInKeys)
    : dailyLikeRecordStreak(frequency, checkInKeys);
}

// --- Racha global: días consecutivos en los que se completaron TODOS los
// hábitos activos (sin importar su frecuencia individual — ver PLAN.md §2).
// Un protector de racha (freezeUsedDates) cubre un día fallado.

export function globalStreak(
  habitIds: string[],
  checkIns: Record<string, string[]>,
  freezeUsedDates: string[],
  today: string = todayKey()
): number {
  if (habitIds.length === 0) return 0;

  const frozen = new Set(freezeUsedDates);
  const isDayComplete = (key: string): boolean =>
    frozen.has(key) || habitIds.every((id) => (checkIns[id] ?? []).includes(key));

  const cursor = keyToDate(today);
  if (!isDayComplete(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  for (let i = 0; i < MAX_DAYS_BACK; i++) {
    if (!isDayComplete(toDateKey(cursor))) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
