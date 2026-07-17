import { Modal, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { StyledText } from '@/components/ui/text';
import { milestoneCopy } from '@/constants/milestones';

type Props = {
  visible: boolean;
  days: number | null;
  habitName: string;
  onClose: () => void;
};

// El único momento de "fiesta" grande de la app: un hito de racha.
// Todo lo demás (el check diario) es una animación breve, no un modal.
export function CelebrationModal({ visible, days, habitName, onClose }: Props) {
  if (days === null) return null;
  const { emoji, title, message } = milestoneCopy(days);

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View className="flex-1 items-center justify-center bg-black/70 px-8">
        <View className="w-full items-center gap-3 rounded-3xl bg-white p-8 dark:bg-stone-900">
          <StyledText className="text-7xl">{emoji}</StyledText>
          <StyledText variant="title" className="text-center">
            {title}
          </StyledText>
          <StyledText variant="small" className="text-center">
            {habitName}
          </StyledText>
          <StyledText variant="body" className="pt-2 text-center">
            {message}
          </StyledText>
          <Button title="¡Vamos!" onPress={onClose} className="mt-4 self-stretch" />
        </View>
      </View>
    </Modal>
  );
}
