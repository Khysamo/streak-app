import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { StyledText } from '@/components/ui/text';
import { type Habit } from '@/store/habits';

type Props = {
  habit: Habit;
  doneToday: boolean;
  streak: number;
  onToggle: () => void;
};

// La fila de hábito: tocar la fila navega al detalle; tocar el círculo
// marca el día. Son dos Pressables separados a propósito.
export function HabitRow({ habit, doneToday, streak, onToggle }: Props) {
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
          {streak > 0 ? `🔥 ${streak} ${streak === 1 ? 'día' : 'días'}` : 'Sin racha — hoy se enciende'}
        </StyledText>
      </View>

      <Pressable
        onPress={onToggle}
        hitSlop={8}
        className={
          doneToday
            ? 'h-9 w-9 items-center justify-center rounded-full bg-flame active:bg-flame-deep'
            : 'h-9 w-9 rounded-full border-2 border-stone-300 active:border-flame dark:border-stone-700'
        }
      >
        {doneToday && <Ionicons name="checkmark" size={22} color="white" />}
      </Pressable>
    </Pressable>
  );
}
