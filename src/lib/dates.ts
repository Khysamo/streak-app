// Las fechas de check-in se guardan como 'YYYY-MM-DD' en hora LOCAL:
// un hábito se cumple "el martes" según el reloj del usuario, no según UTC.

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

/** Convierte una clave 'YYYY-MM-DD' a Date al mediodía local (evita líos de DST). */
export function keyToDate(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

/** Suma (o resta) días a una clave 'YYYY-MM-DD' sin pasar por Date.now(). */
export function addDays(key: string, delta: number): string {
  const date = keyToDate(key);
  date.setDate(date.getDate() + delta);
  return toDateKey(date);
}

/** Las claves de la semana (lunes a domingo) que contiene la fecha dada. */
export function weekKeysContaining(date: Date): string[] {
  const offsetToMonday = (date.getDay() + 6) % 7;
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate() - offsetToMonday, 12);
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    return toDateKey(day);
  });
}

/** Las claves de la semana actual, de lunes a domingo. */
export function currentWeekKeys(): string[] {
  return weekKeysContaining(new Date());
}
