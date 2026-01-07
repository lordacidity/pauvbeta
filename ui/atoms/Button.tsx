import { Pressable, PressableProps } from 'react-native';
import { AppText } from './AppText';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'sm';

export type ButtonProps = PressableProps & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const variantClasses: Record<ButtonVariant, { container: string; text: string }> = {
  primary: {
    container: 'bg-logoAccent',
    text: 'text-background',
  },
  secondary: {
    container: 'bg-boxLight border border-boxOutline',
    text: 'text-textPrimary',
  },
  ghost: {
    container: 'bg-transparent',
    text: 'text-logoAccent',
  },
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'px-5 py-3',
  sm: 'px-4 py-2',
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  ...rest
}: ButtonProps) {
  const selectedVariant = variantClasses[variant] ?? variantClasses.primary;
  const selectedSize = sizeClasses[size] ?? sizeClasses.md;
  const base = 'rounded-xl flex-row items-center justify-center gap-2';
  const disabledClass = disabled ? 'opacity-50' : '';
  const containerClass = `${base} ${selectedVariant.container} ${selectedSize} ${disabledClass} ${className ?? ''}`.trim();

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      className={containerClass}
      {...rest}
    >
      <AppText className={`font-semibold text-normal md:text-medium-large ${selectedVariant.text}`} weight="semibold">
        {label}
      </AppText>
    </Pressable>
  );
}
