import { Text as RNText, type TextProps } from 'react-native';

// Toda la tipografía de la app pasa por aquí: una sola fuente (Nunito),
// jerarquía por peso y tamaño. Si un texto necesita otro estilo, se agrega
// una variante — no clases sueltas repetidas por las pantallas.
const variants = {
  title: 'font-nunito-extrabold text-3xl text-stone-900 dark:text-stone-50',
  heading: 'font-nunito-bold text-xl text-stone-900 dark:text-stone-50',
  strong: 'font-nunito-bold text-base text-stone-900 dark:text-stone-50',
  body: 'font-nunito text-base text-stone-700 dark:text-stone-300',
  small: 'font-nunito text-sm text-stone-500 dark:text-stone-400',
} as const;

type Props = TextProps & {
  variant?: keyof typeof variants;
  className?: string;
};

export function StyledText({ variant = 'body', className = '', ...rest }: Props) {
  return <RNText className={`${variants[variant]} ${className}`} {...rest} />;
}
