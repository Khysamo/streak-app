import { type ReactNode } from 'react';
import { View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

type Props = {
  children: ReactNode;
  /** En pantallas con header de navegación, omitir 'top' */
  edges?: Edge[];
  className?: string;
};

// SafeAreaView controla sus paddings con estilos inline (los bordes seguros
// del dispositivo), así que el padding de contenido vive en un View interno
// para que no se pisen.
export function Screen({ children, edges = ['top'], className = '' }: Props) {
  return (
    <SafeAreaView edges={edges} className="flex-1 bg-white dark:bg-stone-950">
      <View className={`flex-1 px-5 ${className}`}>{children}</View>
    </SafeAreaView>
  );
}
