import { View } from 'react-native';

import { StyledText } from '@/components/ui/text';

const DAY_LABELS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

// Los 7 días de la semana actual: punto lleno = hábito cumplido.
export function WeekDots({ week }: { week: boolean[] }) {
  return (
    <View className="flex-row justify-between">
      {DAY_LABELS.map((label, i) => (
        <View key={label} className="items-center gap-2">
          <StyledText variant="small">{label}</StyledText>
          <View
            className={
              week[i]
                ? 'h-6 w-6 rounded-full bg-flame'
                : 'h-6 w-6 rounded-full border-2 border-stone-300 dark:border-stone-700'
            }
          />
        </View>
      ))}
    </View>
  );
}
