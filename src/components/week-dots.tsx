import { View } from 'react-native';

import { StyledText } from '@/components/ui/text';

const DAY_LABELS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

type Props = {
  week: boolean[];
  /** Si se pasa, los días no programados se muestran atenuados (útil para specificDays) */
  due?: boolean[];
};

// Los 7 días de la semana actual: punto lleno = hábito cumplido.
export function WeekDots({ week, due }: Props) {
  return (
    <View className="flex-row justify-between">
      {DAY_LABELS.map((label, i) => {
        const isDue = due ? due[i] : true;
        return (
          <View key={label} className="items-center gap-2">
            <StyledText variant="small" className={isDue ? '' : 'opacity-30'}>
              {label}
            </StyledText>
            <View
              className={
                week[i]
                  ? 'h-6 w-6 rounded-full bg-flame'
                  : isDue
                    ? 'h-6 w-6 rounded-full border-2 border-stone-300 dark:border-stone-700'
                    : 'h-6 w-6 rounded-full border-2 border-stone-100 dark:border-stone-900'
              }
            />
          </View>
        );
      })}
    </View>
  );
}
