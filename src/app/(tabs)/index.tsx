import { ScrollView, Text, View } from 'react-native';

import { HabitRow } from '@/components/habit-row';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { StyledText } from '@/components/ui/text';
import { MOCK_HABITS, MOCK_PROFILE } from '@/constants/habits';

function todayLabel() {
  const raw = new Date().toLocaleDateString('es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

export default function TodayScreen() {
  const doneCount = MOCK_HABITS.filter((h) => h.doneToday).length;

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <View className="pb-6 pt-4">
          <StyledText variant="small">{todayLabel()}</StyledText>
          <StyledText variant="title">Hola, Samuel</StyledText>
        </View>

        {/* La llama global: la métrica más importante de la app */}
        <Card className="items-center gap-1 py-8">
          <Text className="text-5xl">🔥</Text>
          <Text className="font-nunito-extrabold text-6xl text-stone-900 dark:text-stone-50">
            {MOCK_PROFILE.globalStreak}
          </Text>
          <StyledText variant="small">días de racha global</StyledText>
          <StyledText variant="small" className="mt-2">
            Hoy: {doneCount} de {MOCK_HABITS.length} hábitos
          </StyledText>
        </Card>

        <View className="pb-2 pt-8">
          <StyledText variant="heading">Hoy</StyledText>
        </View>

        <View className="gap-1">
          {MOCK_HABITS.map((habit) => (
            <HabitRow key={habit.id} habit={habit} />
          ))}
        </View>

        <Button title="+ Nuevo hábito" variant="ghost" className="mt-6" />
      </ScrollView>
    </Screen>
  );
}
