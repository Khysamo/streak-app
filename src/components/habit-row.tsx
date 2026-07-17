import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';

import { StyledText } from '@/components/ui/text';
import { type Habit } from '@/store/habits';

type Props = {
  habit: Habit;
  doneToday: boolean;
  streak: number;
  onToggle: () => void;
};

// Dos Pressables HERMANOS, nunca anidados: en RN web los Pressables
// anidados se cancelan entre sí y ninguno dispara. La zona izquierda
// navega al detalle; el círculo marca el día.
export function HabitRow({ habit, doneToday, streak, onToggle }: Props) {
  const router = useRouter();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleToggle = () => {
    // La recompensa se concentra en el instante de marcar, no de desmarcar.
    if (!doneToday) {
      // Mutación de shared value de Reanimated dentro de un handler, no del render
      // eslint-disable-next-line react-hooks/immutability
      scale.value = withSequence(withTiming(1.3, { duration: 120 }), withSpring(1, { damping: 8 }));
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
    onToggle();
  };

  return (
    <View className="flex-row items-center gap-4 rounded-3xl px-2 py-3">
      <Pressable
        onPress={() => router.push(`/habit/${habit.id}`)}
        className="flex-1 flex-row items-center gap-4 active:opacity-70"
      >
        <View className={`h-12 w-12 items-center justify-center rounded-full ${habit.tint}`}>
          <Text className="text-2xl">{habit.emoji}</Text>
        </View>

        <View className="flex-1">
          <StyledText variant="strong">{habit.name}</StyledText>
          <StyledText variant="small">
            {streak > 0
              ? `🔥 ${streak} ${streak === 1 ? 'día' : 'días'}`
              : 'Sin racha — hoy se enciende'}
          </StyledText>
        </View>
      </Pressable>

      <Pressable
        onPress={handleToggle}
        hitSlop={8}
        className={
          doneToday
            ? 'h-9 w-9 items-center justify-center rounded-full bg-flame active:bg-flame-deep'
            : 'h-9 w-9 rounded-full border-2 border-stone-300 active:border-flame dark:border-stone-700'
        }
      >
        <Animated.View
          style={animatedStyle}
          className="h-full w-full items-center justify-center"
        >
          {doneToday && <Ionicons name="checkmark" size={22} color="white" />}
        </Animated.View>
      </Pressable>
    </View>
  );
}
