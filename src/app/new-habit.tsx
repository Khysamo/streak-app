import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { StyledText } from '@/components/ui/text';
import { Colors } from '@/constants/colors';
import { EMOJIS, STANDARD_HABITS, TINTS } from '@/constants/habits';
import { useHabitsStore } from '@/store/habits';

export default function NewHabitScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const habits = useHabitsStore((state) => state.habits);
  const addHabit = useHabitsStore((state) => state.addHabit);
  const updateHabit = useHabitsStore((state) => state.updateHabit);

  const editing = habits.find((habit) => habit.id === id);
  const [name, setName] = useState(editing?.name ?? '');
  const [emoji, setEmoji] = useState(editing?.emoji ?? '🌱');
  const [tint, setTint] = useState(editing?.tint ?? TINTS[1].tint);

  // No ofrecer del catálogo lo que ya está activo
  const activeNames = new Set(habits.filter((h) => !h.archived).map((h) => h.name));
  const catalog = STANDARD_HABITS.filter((h) => !activeNames.has(h.name));

  // Si se llegó por deep link no hay historial al que volver
  const close = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const save = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (editing) {
      updateHabit(editing.id, { name: trimmed, emoji, tint });
    } else {
      addHabit({ name: trimmed, emoji, tint });
    }
    close();
  };

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ headerTitle: editing ? 'Editar hábito' : 'Nuevo hábito' }} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        {!editing && (
          <>
            <View className="pb-2 pt-4">
              <StyledText variant="heading">Elige uno</StyledText>
            </View>
            <View className="gap-1">
              {catalog.map((item) => (
                <Pressable
                  key={item.name}
                  onPress={() => {
                    addHabit(item);
                    close();
                  }}
                  className="flex-row items-center gap-4 rounded-3xl px-2 py-3 active:bg-stone-100 dark:active:bg-stone-900"
                >
                  <View
                    className={`h-12 w-12 items-center justify-center rounded-full ${item.tint}`}
                  >
                    <Text className="text-2xl">{item.emoji}</Text>
                  </View>
                  <StyledText variant="strong">{item.name}</StyledText>
                </Pressable>
              ))}
            </View>

            <View className="pb-2 pt-8">
              <StyledText variant="heading">…o crea el tuyo</StyledText>
            </View>
          </>
        )}

        <View className="gap-5 pt-2">
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Nombre del hábito"
            placeholderTextColor={Colors.muted}
            className="rounded-2xl border-2 border-stone-200 px-4 py-3 font-nunito text-base text-stone-900 dark:border-stone-800 dark:text-stone-50"
          />

          <View className="gap-3">
            <StyledText variant="small">Icono</StyledText>
            <View className="flex-row flex-wrap gap-2">
              {EMOJIS.map((option) => (
                <Pressable
                  key={option}
                  onPress={() => setEmoji(option)}
                  className={`h-11 w-11 items-center justify-center rounded-full ${
                    emoji === option
                      ? 'border-2 border-flame bg-flame-soft dark:bg-stone-800'
                      : 'bg-stone-100 dark:bg-stone-900'
                  }`}
                >
                  <Text className="text-xl">{option}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View className="gap-3">
            <StyledText variant="small">Color</StyledText>
            <View className="flex-row flex-wrap gap-3">
              {TINTS.map((option) => (
                <Pressable
                  key={option.tint}
                  onPress={() => setTint(option.tint)}
                  className={`h-11 w-11 items-center justify-center rounded-full border-2 ${
                    tint === option.tint ? 'border-flame' : 'border-transparent'
                  }`}
                >
                  <View className={`h-8 w-8 rounded-full ${option.dot}`} />
                </Pressable>
              ))}
            </View>
          </View>

          <Button
            title={editing ? 'Guardar cambios' : 'Crear hábito'}
            onPress={save}
            className={name.trim() ? '' : 'opacity-40'}
            disabled={!name.trim()}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}
