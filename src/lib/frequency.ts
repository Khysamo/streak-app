// Los tres tipos de frecuencia que puede tener un hábito.
// `days` en specificDays usa la misma convención que WeekDots: 0=Lunes..6=Domingo,
// a diferencia de Date#getDay() que empieza en domingo.
export type Frequency =
  | { type: 'daily' }
  | { type: 'daysPerWeek'; count: number }
  | { type: 'specificDays'; days: number[] };

export const DEFAULT_FREQUENCY: Frequency = { type: 'daily' };

const DAY_NAMES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export function frequencyLabel(frequency: Frequency): string {
  switch (frequency.type) {
    case 'daily':
      return 'Todos los días';
    case 'daysPerWeek':
      return `${frequency.count} ${frequency.count === 1 ? 'vez' : 'veces'} por semana`;
    case 'specificDays':
      return frequency.days.length === 0
        ? 'Sin días elegidos'
        : [...frequency.days]
            .sort((a, b) => a - b)
            .map((d) => DAY_NAMES[d])
            .join(', ');
  }
}

/** Lunes=0 .. Domingo=6 */
export function mondayFirstWeekday(date: Date): number {
  return (date.getDay() + 6) % 7;
}

/** Si el hábito está programado para ese día. daysPerWeek no tiene días fijos. */
export function isDueOn(frequency: Frequency, date: Date): boolean {
  switch (frequency.type) {
    case 'daily':
      return true;
    case 'daysPerWeek':
      return true; // cualquier día sirve para cumplir la cuota semanal
    case 'specificDays':
      return frequency.days.includes(mondayFirstWeekday(date));
  }
}
