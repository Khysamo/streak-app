import { View, type ViewProps } from 'react-native';

type Props = ViewProps & { className?: string };

export function Card({ className = '', ...rest }: Props) {
  return (
    <View
      className={`rounded-3xl bg-stone-100 p-5 dark:bg-stone-900 ${className}`}
      {...rest}
    />
  );
}
