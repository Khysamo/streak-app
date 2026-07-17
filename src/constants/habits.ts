// Datos estáticos de la Fase 1: catálogo de hábitos estándar y datos de
// ejemplo para diseñar las pantallas. En la Fase 2 esto se vuelve estado real.

export type Habit = {
  id: string;
  name: string;
  emoji: string;
  /** Fondo suave del icono (clase completa para que Tailwind la detecte) */
  tint: string;
  streak: number;
  record: number;
  doneToday: boolean;
  frequency: string;
  /** Cumplimiento de la semana actual, de lunes a domingo */
  week: boolean[];
};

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

export const MOCK_HABITS: Habit[] = [
  {
    id: 'ejercicio',
    name: 'Ejercicio',
    emoji: '💪',
    tint: 'bg-red-100 dark:bg-red-950',
    streak: 12,
    record: 21,
    doneToday: true,
    frequency: 'Todos los días',
    week: [true, true, true, false, false, false, false],
  },
  {
    id: 'leer',
    name: 'Leer 20 minutos',
    emoji: '📖',
    tint: 'bg-amber-100 dark:bg-amber-950',
    streak: 8,
    record: 30,
    doneToday: true,
    frequency: 'Todos los días',
    week: [true, true, true, false, false, false, false],
  },
  {
    id: 'meditar',
    name: 'Meditar',
    emoji: '🧘',
    tint: 'bg-violet-100 dark:bg-violet-950',
    streak: 3,
    record: 14,
    doneToday: false,
    frequency: '5 veces por semana',
    week: [true, false, true, false, false, false, false],
  },
  {
    id: 'agua',
    name: 'Tomar 2L de agua',
    emoji: '💧',
    tint: 'bg-sky-100 dark:bg-sky-950',
    streak: 26,
    record: 26,
    doneToday: false,
    frequency: 'Todos los días',
    week: [true, true, true, false, false, false, false],
  },
];

export const MOCK_PROFILE = {
  name: 'Samuel',
  handle: '@khysamo',
  avatar: '🐵',
  globalStreak: 12,
  freezes: 2,
  friends: [
    { name: 'Marisol', avatar: '🌻', streak: 23 },
    { name: 'Andrés', avatar: '🦁', streak: 9 },
    { name: 'Caro', avatar: '🐨', streak: 0 },
  ],
};
