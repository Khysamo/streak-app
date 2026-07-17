import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { StyledText } from '@/components/ui/text';
import { type Habit } from '@/constants/habits';

// La fila de hábito: icono, nombre + racha, y el círculo de check.
// En la Fase 1 es estática; el check cobra vida en la Fase 2.
export function HabitRow({ habit }: { habit: Habit }) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/habit/${habit.id}`)}
      className="flex-row items-center gap-4 rounded-3xl px-2 py-3 active:bg-stone-100 dark:active:bg-stone-900"
    >
      <View className={`h-12 w-12 items-center justify-center rounded-full ${habit.tint}`}>
        <Text className="text-2xl">{habit.emoji}</Text>
      </View>

      <View className="flex-1">
        <StyledText variant="strong">{habit.name}</StyledText>
        <StyledText variant="small">
          {habit.streak > 0 ? `🔥 ${habit.streak} días` : 'Sin racha — hoy se enciende'}
        </StyledText>
      </View>

      {habit.doneToday ? (
        <View className="h-9 w-9 items-center justify-center rounded-full bg-flame">
          <Ionicons name="checkmark" size={22} color="white" />
        </View>
      ) : (
        <View className="h-9 w-9 rounded-full border-2 border-stone-300 dark:border-stone-700" />
      )}
    </Pressable>
  );
}
