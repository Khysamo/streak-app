import { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { StyledText } from '@/components/ui/text';
import { MOCK_PROFILE } from '@/constants/habits';
import { todayKey } from '@/lib/dates';
import { globalStreak } from '@/lib/streaks';
import { useHabitsStore } from '@/store/habits';

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View className="flex-1 items-center gap-1">
      <StyledText variant="heading">{value}</StyledText>
      <StyledText variant="small">{label}</StyledText>
    </View>
  );
}

export default function ProfileScreen() {
  const habits = useHabitsStore((state) => state.habits);
  const checkIns = useHabitsStore((state) => state.checkIns);
  const freezesAvailable = useHabitsStore((state) => state.freezesAvailable);
  const freezeUsedDates = useHabitsStore((state) => state.freezeUsedDates);

  const { activeCount, llama } = useMemo(() => {
    const active = habits.filter((habit) => !habit.archived);
    return {
      activeCount: active.length,
      llama: globalStreak(
        active.map((h) => h.id),
        checkIns,
        freezeUsedDates,
        todayKey()
      ),
    };
  }, [habits, checkIns, freezeUsedDates]);

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <View className="items-center gap-2 pb-8 pt-10">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-flame-soft dark:bg-stone-900">
            <Text className="text-5xl">{MOCK_PROFILE.avatar}</Text>
          </View>
          <StyledText variant="title">{MOCK_PROFILE.name}</StyledText>
          <StyledText variant="small">{MOCK_PROFILE.handle}</StyledText>
        </View>

        <Card className="flex-row">
          <Stat value={`${activeCount}`} label="hábitos" />
          <Stat value={`🔥 ${llama}`} label="racha global" />
          <Stat value={`🧊 ${freezesAvailable}`} label="protectores" />
        </Card>

        <View className="pb-2 pt-8">
          <StyledText variant="heading">Amigos</StyledText>
        </View>

        <View className="gap-1">
          {MOCK_PROFILE.friends.map((friend) => (
            <View key={friend.name} className="flex-row items-center gap-4 rounded-3xl px-2 py-3">
              <View className="h-12 w-12 items-center justify-center rounded-full bg-stone-100 dark:bg-stone-900">
                <Text className="text-2xl">{friend.avatar}</Text>
              </View>
              <View className="flex-1">
                <StyledText variant="strong">{friend.name}</StyledText>
                <StyledText variant="small">
                  {friend.streak > 0 ? `🔥 ${friend.streak} días` : 'Racha perdida 💀'}
                </StyledText>
              </View>
              <StyledText variant="small">😏</StyledText>
            </View>
          ))}
        </View>

        <Button title="Invitar a un amigo" variant="ghost" className="mt-6" />

        <StyledText variant="small" className="pt-8 text-center">
          Las rachas compartidas llegan en la Fase 5 🔜
        </StyledText>
      </ScrollView>
    </Screen>
  );
}
