import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { StyledText } from '@/components/ui/text';
import { WeekDots } from '@/components/week-dots';
import { MOCK_HABITS } from '@/constants/habits';

export default function HabitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const habit = MOCK_HABITS.find((h) => h.id === id) ?? MOCK_HABITS[0];

  return (
    <Screen edges={[]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <View className="items-center gap-2 pb-8 pt-4">
          <View className={`h-20 w-20 items-center justify-center rounded-full ${habit.tint}`}>
            <Text className="text-4xl">{habit.emoji}</Text>
          </View>
          <StyledText variant="title">{habit.name}</StyledText>
          <StyledText variant="small">{habit.frequency}</StyledText>
        </View>

        <View className="flex-row gap-4">
          <Card className="flex-1 items-center gap-1">
            <Text className="text-3xl">🔥</Text>
            <StyledText variant="heading">{habit.streak} días</StyledText>
            <StyledText variant="small">racha actual</StyledText>
          </Card>
          <Card className="flex-1 items-center gap-1">
            <Text className="text-3xl">🏆</Text>
            <StyledText variant="heading">{habit.record} días</StyledText>
            <StyledText variant="small">récord</StyledText>
          </Card>
        </View>

        <Card className="mt-4 gap-4">
          <StyledText variant="strong">Esta semana</StyledText>
          <WeekDots week={habit.week} />
        </Card>

        <Button
          title={habit.doneToday ? '✓ Hecho hoy' : 'Marcar como hecho'}
          className="mt-8"
        />
      </ScrollView>
    </Screen>
  );
}
