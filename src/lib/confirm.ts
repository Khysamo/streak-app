import { Alert, Platform } from 'react-native';

// Alert.alert no está implementado en react-native-web, así que en web
// caemos al confirm() del navegador.
export function confirmAction(options: {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
}) {
  const { title, message, confirmLabel, onConfirm } = options;

  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) {
      onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmLabel, style: 'destructive', onPress: onConfirm },
  ]);
}
