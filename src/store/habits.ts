import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { addDays, todayKey } from '@/lib/dates';
import { DEFAULT_FREQUENCY, type Frequency } from '@/lib/frequency';
import { globalStreak } from '@/lib/streaks';

export type Habit = {
  id: string;
  name: string;
  emoji: string;
  /** Fondo suave del icono (clase completa de Tailwind) */
  tint: string;
  frequency: Frequency;
  createdAt: string;
  archived: boolean;
};

type HabitDraft = Pick<Habit, 'name' | 'emoji' | 'tint'> & { frequency?: Frequency };

const MAX_FREEZES = 2;
const FREEZE_MILESTONE_DAYS = 7;

type HabitsState = {
  habits: Habit[];
  /** habitId → claves 'YYYY-MM-DD' de los días cumplidos */
  checkIns: Record<string, string[]>;
  /** Protectores de racha disponibles (máximo 2, uno cada 7 días de racha global) */
  freezesAvailable: number;
  /** Fechas 'YYYY-MM-DD' que un protector salvó */
  freezeUsedDates: string[];
  /** Cuántos hitos de 7 días ya se evaluaron, para no otorgar el mismo dos veces */
  freezeMilestonesGranted: number;
  addHabit: (draft: HabitDraft) => void;
  updateHabit: (id: string, draft: Partial<HabitDraft>) => void;
  archiveHabit: (id: string) => void;
  toggleToday: (id: string) => void;
  /** Otorga protectores por hitos de racha alcanzados y consume uno si ayer se falló. */
  reconcileFreezes: () => void;
};

function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useHabitsStore = create<HabitsState>()(
  persist(
    (set, get) => ({
      habits: [],
      checkIns: {},
      freezesAvailable: 0,
      freezeUsedDates: [],
      freezeMilestonesGranted: 0,

      addHabit: (draft) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              ...draft,
              id: generateId(),
              frequency: draft.frequency ?? DEFAULT_FREQUENCY,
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

      reconcileFreezes: () => {
        const state = get();
        const activeIds = state.habits.filter((h) => !h.archived).map((h) => h.id);
        if (activeIds.length === 0) return;

        const yesterday = addDays(todayKey(), -1);
        const yesterdayProtected =
          state.freezeUsedDates.includes(yesterday) ||
          activeIds.every((id) => (state.checkIns[id] ?? []).includes(yesterday));

        let freezesAvailable = state.freezesAvailable;
        let freezeUsedDates = state.freezeUsedDates;

        // Si ayer se falló y hay protector disponible, se consume solo.
        if (!yesterdayProtected && freezesAvailable > 0) {
          freezesAvailable -= 1;
          freezeUsedDates = [...freezeUsedDates, yesterday];
        }

        // Se gana un protector cada 7 días de racha global, máximo 2. Cada
        // hito se marca como "visto" una sola vez, gane o no un protector
        // nuevo (si ya se está en el tope, el hito no se recupera después).
        const streak = globalStreak(activeIds, state.checkIns, freezeUsedDates, todayKey());
        const earnedMilestones = Math.floor(streak / FREEZE_MILESTONE_DAYS);
        let freezeMilestonesGranted = state.freezeMilestonesGranted;

        if (earnedMilestones > freezeMilestonesGranted) {
          freezeMilestonesGranted = earnedMilestones;
          if (freezesAvailable < MAX_FREEZES) {
            freezesAvailable += 1;
          }
        }

        // Evita un set() (y por tanto un re-render) cuando nada cambió.
        const unchanged =
          freezesAvailable === state.freezesAvailable &&
          freezeUsedDates === state.freezeUsedDates &&
          freezeMilestonesGranted === state.freezeMilestonesGranted;
        if (unchanged) return;

        set({ freezesAvailable, freezeUsedDates, freezeMilestonesGranted });
      },
    }),
    {
      name: 'streak-habits',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
