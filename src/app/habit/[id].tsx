import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { StyledText } from '@/components/ui/text';
import { WeekDots } from '@/components/week-dots';
import { confirmAction } from '@/lib/confirm';
import { currentWeekKeys, keyToDate, todayKey } from '@/lib/dates';
import { frequencyLabel, isDueOn } from '@/lib/frequency';
import { currentStreak, recordStreak } from '@/lib/streaks';
import { useHabitsStore } from '@/store/habits';

// Referencia estable: si el selector devolviera `[]` nuevo en cada render,
// React entraría en bucle infinito (getSnapshot cambiaría siempre).
const NO_CHECK_INS: string[] = [];

export default function HabitDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const habit = useHabitsStore((state) => state.habits.find((h) => h.id === id));
  const dates = useHabitsStore((state) => state.checkIns[id ?? ''] ?? NO_CHECK_INS);
  const toggleToday = useHabitsStore((state) => state.toggleToday);
  const archiveHabit = useHabitsStore((state) => state.archiveHabit);

  if (!habit) {
    return (
      <Screen edges={[]}>
        <View className="flex-1 items-center justify-center gap-2">
          <Text className="text-4xl">🤔</Text>
          <StyledText variant="heading">Este hábito ya no existe</StyledText>
        </View>
      </Screen>
    );
  }

  const today = todayKey();
  const doneToday = dates.includes(today);
  const streak = currentStreak(habit.frequency, dates, today);
  const record = recordStreak(habit.frequency, dates);
  const weekKeys = currentWeekKeys();
  const week = weekKeys.map((key) => dates.includes(key));
  const due =
    habit.frequency.type === 'specificDays'
      ? weekKeys.map((key) => isDueOn(habit.frequency, keyToDate(key)))
      : undefined;

  const archive = () =>
    confirmAction({
      title: `¿Archivar "${habit.name}"?`,
      message: 'Desaparece de tu lista de hoy. Sus check-ins no se borran.',
      confirmLabel: 'Archivar',
      onConfirm: () => {
        archiveHabit(habit.id);
        // Si se llegó por deep link no hay historial al que volver
        if (router.canGoBack()) {
          router.back();
        } else {
          router.replace('/');
        }
      },
    });

  return (
    <Screen edges={[]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <View className="items-center gap-2 pb-8 pt-4">
          <View className={`h-20 w-20 items-center justify-center rounded-full ${habit.tint}`}>
            <Text className="text-4xl">{habit.emoji}</Text>
          </View>
          <StyledText variant="title">{habit.name}</StyledText>
          <StyledText variant="small">{frequencyLabel(habit.frequency)}</StyledText>
        </View>

        <View className="flex-row gap-4">
          <Card className="flex-1 items-center gap-1">
            <Text className="text-3xl">🔥</Text>
            <StyledText variant="heading">
              {streak} {streak === 1 ? 'día' : 'días'}
            </StyledText>
            <StyledText variant="small">racha actual</StyledText>
          </Card>
          <Card className="flex-1 items-center gap-1">
            <Text className="text-3xl">🏆</Text>
            <StyledText variant="heading">
              {record} {record === 1 ? 'día' : 'días'}
            </StyledText>
            <StyledText variant="small">récord</StyledText>
          </Card>
        </View>

        <Card className="mt-4 gap-4">
          <StyledText variant="strong">Esta semana</StyledText>
          <WeekDots week={week} due={due} />
        </Card>

        <Button
          title={doneToday ? '✓ Hecho hoy' : 'Marcar como hecho'}
          onPress={() => toggleToday(habit.id)}
          className="mt-8"
        />

        <View className="mt-4 flex-row gap-4">
          <Button
            title="Editar"
            variant="ghost"
            onPress={() => router.push({ pathname: '/new-habit', params: { id: habit.id } })}
            className="flex-1"
          />
          <Button title="Archivar" variant="ghost" onPress={archive} className="flex-1" />
        </View>
      </ScrollView>
    </Screen>
  );
}
