// Catálogo de hábitos estándar y opciones curadas para hábitos personalizados.
// Los hábitos reales del usuario viven en el store (src/store/habits.ts).

export const STANDARD_HABITS = [
  { name: 'Ejercicio', emoji: '💪', tint: 'bg-red-100 dark:bg-red-950' },
  { name: 'Leer', emoji: '📖', tint: 'bg-amber-100 dark:bg-amber-950' },
  { name: 'Meditar', emoji: '🧘', tint: 'bg-violet-100 dark:bg-violet-950' },
  { name: 'Tomar agua', emoji: '💧', tint: 'bg-sky-100 dark:bg-sky-950' },
  { name: 'Dormir antes de las 11', emoji: '🌙', tint: 'bg-indigo-100 dark:bg-indigo-950' },
  { name: 'Caminar', emoji: '🚶', tint: 'bg-emerald-100 dark:bg-emerald-950' },
  { name: 'Escribir', emoji: '✍️', tint: 'bg-orange-100 dark:bg-orange-950' },
  { name: 'Estudiar', emoji: '📚', tint: 'bg-teal-100 dark:bg-teal-950' },
  { name: 'Sin azúcar', emoji: '🚫', tint: 'bg-pink-100 dark:bg-pink-950' },
  { name: 'Estirar', emoji: '🤸', tint: 'bg-lime-100 dark:bg-lime-950' },
] as const;

// Paleta limitada a propósito: 8 opciones, no un color picker infinito.
// `dot` es el color sólido que se muestra en el selector.
export const TINTS = [
  { tint: 'bg-red-100 dark:bg-red-950', dot: 'bg-red-400' },
  { tint: 'bg-orange-100 dark:bg-orange-950', dot: 'bg-orange-400' },
  { tint: 'bg-amber-100 dark:bg-amber-950', dot: 'bg-amber-400' },
  { tint: 'bg-emerald-100 dark:bg-emerald-950', dot: 'bg-emerald-400' },
  { tint: 'bg-sky-100 dark:bg-sky-950', dot: 'bg-sky-400' },
  { tint: 'bg-indigo-100 dark:bg-indigo-950', dot: 'bg-indigo-400' },
  { tint: 'bg-violet-100 dark:bg-violet-950', dot: 'bg-violet-400' },
  { tint: 'bg-pink-100 dark:bg-pink-950', dot: 'bg-pink-400' },
] as const;

export const EMOJIS = [
  '💪', '🏃', '🧘', '📖', '✍️', '📚', '💧', '🌙',
  '🥗', '🚫', '🎸', '🎨', '🧠', '💻', '🌱', '🙏',
  '🦷', '🛏️', '📵', '💸', '🐶', '☀️', '🤸', '🚶',
] as const;

export const MOCK_PROFILE = {
  name: 'Samuel',
  handle: '@khysamo',
  avatar: '🐵',
  // Los protectores llegan en la Fase 3; los amigos reales, en la Fase 5.
  freezes: 2,
  friends: [
    { name: 'Marisol', avatar: '🌻', streak: 23 },
    { name: 'Andrés', avatar: '🦁', streak: 9 },
    { name: 'Caro', avatar: '🐨', streak: 0 },
  ],
};
