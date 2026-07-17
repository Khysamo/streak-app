import { Pressable, type PressableProps } from 'react-native';

import { StyledText } from './text';

const container = {
  primary: 'bg-flame active:bg-flame-deep',
  ghost: 'border-2 border-stone-200 dark:border-stone-800 active:bg-stone-100 dark:active:bg-stone-900',
} as const;

const label = {
  primary: 'text-white',
  ghost: 'text-stone-900 dark:text-stone-50',
} as const;

type Props = Omit<PressableProps, 'children'> & {
  title: string;
  variant?: keyof typeof container;
  className?: string;
};

export function Button({ title, variant = 'primary', className = '', ...rest }: Props) {
  return (
    <Pressable
      className={`items-center justify-center rounded-full px-6 py-4 ${container[variant]} ${className}`}
      {...rest}
    >
      <StyledText variant="strong" className={label[variant]}>
        {title}
      </StyledText>
    </Pressable>
  );
}
