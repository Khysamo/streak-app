import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { HabitRow } from '@/components/habit-row';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { StyledText } from '@/components/ui/text';
import { todayKey } from '@/lib/dates';
import { currentStreak } from '@/lib/streaks';
import { useHabitsStore } from '@/store/habits';

function todayLabel() {
  const raw = new Date().toLocaleDateString('es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

export default function TodayScreen() {
  const router = useRouter();
  const habits = useHabitsStore((state) => state.habits);
  const checkIns = useHabitsStore((state) => state.checkIns);
  const toggleToday = useHabitsStore((state) => state.toggleToday);

  const today = todayKey();
  const rows = useMemo(
    () =>
      habits
        .filter((habit) => !habit.archived)
        .map((habit) => {
          const dates = checkIns[habit.id] ?? [];
          return {
            habit,
            doneToday: dates.includes(today),
            streak: currentStreak(dates, today),
          };
        }),
    [habits, checkIns, today]
  );

  const doneCount = rows.filter((row) => row.doneToday).length;
  const bestStreak = rows.reduce((best, row) => Math.max(best, row.streak), 0);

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
            {/* La llama: la métrica más importante de la app */}
            <Card className="items-center gap-1 py-8">
              <Text className="text-5xl">🔥</Text>
              <Text className="font-nunito-extrabold text-6xl text-stone-900 dark:text-stone-50">
                {bestStreak}
              </Text>
              <StyledText variant="small">
                {bestStreak > 0
                  ? `${bestStreak === 1 ? 'día' : 'días'} — tu mejor racha`
                  : 'marca un hábito y enciende la llama'}
              </StyledText>
              <StyledText variant="small" className="mt-2">
                Hoy: {doneCount} de {rows.length} hábitos
              </StyledText>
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
                  onToggle={() => toggleToday(habit.id)}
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
    </Screen>
  );
}
