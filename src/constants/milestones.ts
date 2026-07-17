export const MILESTONES = [7, 30, 100, 365] as const;

export function milestoneCopy(days: number): { emoji: string; title: string; message: string } {
  switch (days) {
    case 7:
      return {
        emoji: '🔥',
        title: '¡Una semana completa!',
        message: 'Apenas estás calentando.',
      };
    case 30:
      return {
        emoji: '🏆',
        title: '30 días de racha',
        message: 'Esto ya no es un experimento. Es un hábito.',
      };
    case 100:
      return {
        emoji: '💎',
        title: '100 días',
        message: 'En serio, ¿quién eres ahora?',
      };
    case 365:
      return {
        emoji: '👑',
        title: 'Un año entero',
        message: 'Corona merecida.',
      };
    default:
      return { emoji: '🔥', title: `${days} días`, message: 'Sigue así.' };
  }
}
