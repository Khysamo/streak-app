import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { todayKey } from '@/lib/dates';

export type Habit = {
  id: string;
  name: string;
  emoji: string;
  /** Fondo suave del icono (clase completa de Tailwind) */
  tint: string;
  frequency: string;
  createdAt: string;
  archived: boolean;
};

type HabitDraft = Pick<Habit, 'name' | 'emoji' | 'tint'>;

type HabitsState = {
  habits: Habit[];
  /** habitId → claves 'YYYY-MM-DD' de los días cumplidos */
  checkIns: Record<string, string[]>;
  addHabit: (draft: HabitDraft) => void;
  updateHabit: (id: string, draft: Partial<HabitDraft>) => void;
  archiveHabit: (id: string) => void;
  toggleToday: (id: string) => void;
};

function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useHabitsStore = create<HabitsState>()(
  persist(
    (set) => ({
      habits: [],
      checkIns: {},

      addHabit: (draft) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              ...draft,
              id: generateId(),
              frequency: 'Todos los días',
              createdAt: new Date().toISOString(),
              archived: false,
            },
          ],
        })),

      updateHabit: (id, draft) =>
        set((state) => ({
          habits: state.habits.map((h) => (h.id === id ? { ...h, ...draft } : h)),
        })),

      archiveHabit: (id) =>
        set((state) => ({
          habits: state.habits.map((h) => (h.id === id ? { ...h, archived: true } : h)),
        })),

      toggleToday: (id) =>
        set((state) => {
          const today = todayKey();
          const dates = state.checkIns[id] ?? [];
          const next = dates.includes(today)
            ? dates.filter((d) => d !== today)
            : [...dates, today];
          return { checkIns: { ...state.checkIns, [id]: next } };
        }),
    }),
    {
      name: 'streak-habits',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
