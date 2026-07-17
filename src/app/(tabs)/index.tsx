import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { CelebrationModal } from '@/components/celebration-modal';
import { HabitRow } from '@/components/habit-row';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { StyledText } from '@/components/ui/text';
import { MILESTONES } from '@/constants/milestones';
import { addDays, todayKey } from '@/lib/dates';
import { currentStreak, globalStreak } from '@/lib/streaks';
import { useHabitsStore } from '@/store/habits';

function todayLabel() {
  const raw = new Date().toLocaleDateString('es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

type Celebration = { habitName: string; days: number };

export default function TodayScreen() {
  const router = useRouter();
  const habits = useHabitsStore((state) => state.habits);
  const checkIns = useHabitsStore((state) => state.checkIns);
  const toggleToday = useHabitsStore((state) => state.toggleToday);
  const freezesAvailable = useHabitsStore((state) => state.freezesAvailable);
  const freezeUsedDates = useHabitsStore((state) => state.freezeUsedDates);
  const reconcileFreezes = useHabitsStore((state) => state.reconcileFreezes);

  const [celebration, setCelebration] = useState<Celebration | null>(null);

  // Otorga protectores por hitos y consume uno si ayer se falló — se
  // evalúa cada vez que se abre la app, no hay tarea en segundo plano.
  useEffect(() => {
    reconcileFreezes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const today = todayKey();
  const activeHabits = useMemo(() => habits.filter((habit) => !habit.archived), [habits]);
  const rows = useMemo(
    () =>
      activeHabits.map((habit) => {
        const dates = checkIns[habit.id] ?? [];
        return {
          habit,
          doneToday: dates.includes(today),
          streak: currentStreak(habit.frequency, dates, today),
        };
      }),
    [activeHabits, checkIns, today]
  );

  const doneCount = rows.filter((row) => row.doneToday).length;
  const llama = useMemo(
    () =>
      globalStreak(
        activeHabits.map((h) => h.id),
        checkIns,
        freezeUsedDates,
        today
      ),
    [activeHabits, checkIns, freezeUsedDates, today]
  );
  const protectedYesterday = freezeUsedDates.includes(addDays(today, -1));

  const handleToggle = (habitId: string, frequency: (typeof activeHabits)[number]['frequency']) => {
    const before = currentStreak(frequency, checkIns[habitId] ?? [], today);
    toggleToday(habitId);
    const after = useHabitsStore.getState().checkIns[habitId] ?? [];
    const newStreak = currentStreak(frequency, after, today);
    if (newStreak > before && (MILESTONES as readonly number[]).includes(newStreak)) {
      const habit = activeHabits.find((h) => h.id === habitId);
      if (habit) setCelebration({ habitName: habit.name, days: newStreak });
    }
  };

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <View className="pb-6 pt-4">
          <StyledText variant="small">{todayLabel()}</StyledText>
          <StyledText variant="title">Hola, Samuel</StyledText>
        </View>

        {rows.length === 0 ? (
          <Card className="items-center gap-3 py-10">
            <Text className="text-5xl">🌱</Text>
            <StyledText variant="heading">Tu primer hábito te espera</StyledText>
            <StyledText variant="small" className="text-center">
              Elige uno del catálogo o inventa el tuyo.{'\n'}La llama se enciende con el primer
              check.
            </StyledText>
            <Button
              title="Elegir mi primer hábito"
              onPress={() => router.push('/new-habit')}
              className="mt-2 self-stretch"
            />
          </Card>
        ) : (
          <>
            {/* La llama global: días consecutivos con TODOS los hábitos cumplidos */}
            <Card className="items-center gap-1 py-8">
              <Text className="text-5xl">🔥</Text>
              <Text className="font-nunito-extrabold text-6xl text-stone-900 dark:text-stone-50">
                {llama}
              </Text>
              <StyledText variant="small">
                {llama === 1 ? 'día de racha global' : 'días de racha global'}
              </StyledText>
              <StyledText variant="small" className="mt-2">
                Hoy: {doneCount} de {rows.length} hábitos
              </StyledText>
              {(freezesAvailable > 0 || protectedYesterday) && (
                <StyledText variant="small" className="pt-1">
                  {protectedYesterday
                    ? `🧊 Ayer te salvó un protector — quedan ${freezesAvailable}`
                    : freezesAvailable === 1
                      ? '🧊 1 protector disponible'
                      : `🧊 ${freezesAvailable} protectores disponibles`}
                </StyledText>
              )}
            </Card>

            <View className="pb-2 pt-8">
              <StyledText variant="heading">Hoy</StyledText>
            </View>

            <View className="gap-1">
              {rows.map(({ habit, doneToday, streak }) => (
                <HabitRow
                  key={habit.id}
                  habit={habit}
                  doneToday={doneToday}
                  streak={streak}
                  onToggle={() => handleToggle(habit.id, habit.frequency)}
                />
              ))}
            </View>

            <Button
              title="+ Nuevo hábito"
              variant="ghost"
              onPress={() => router.push('/new-habit')}
              className="mt-6"
            />
          </>
        )}
      </ScrollView>

      <CelebrationModal
        visible={celebration !== null}
        days={celebration?.days ?? null}
        habitName={celebration?.habitName ?? ''}
        onClose={() => setCelebration(null)}
      />
    </Screen>
  );
}
