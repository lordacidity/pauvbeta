import { Text, TextProps } from 'react-native';

export type AppTextProps = TextProps & {
  className?: string;
  variant?: 'title' | 'subtitle' | 'body' | 'caption' | 'display' | 'displayLg';
  weight?: 'regular' | 'semibold' | 'bold';
};

const variantMap: Record<NonNullable<AppTextProps['variant']>, string> = {
  title: 'text-title md:text-[48px]',
  subtitle: 'text-heading md:text-[28px]',
  body: 'text-normal',
  caption: 'text-small',
  display: 'text-display md:text-display-lg',
  displayLg: 'text-display md:text-display-lg',
};

const weightMap: Record<NonNullable<AppTextProps['weight']>, string> = {
  regular: 'font-fira',
  semibold: 'font-fira-semibold',
  bold: 'font-fira-bold',
};

export function AppText({
  variant = 'body',
  weight = 'regular',
  className,
  children,
  allowFontScaling,
  ...rest
}: AppTextProps) {
  const variantClass = variantMap[variant] ?? variantMap.body;
  const weightClass = weightMap[weight] ?? weightMap.regular;
  const hasTextClass = className ? /(^|\s)text-[^\s]+/.test(className) : false;
  const sizeClass = hasTextClass ? '' : variantClass;
  const defaultColor = hasTextClass ? '' : 'text-textPrimary';
  const combined = `${sizeClass} ${weightClass} ${defaultColor} ${className ?? ''}`.trim();

  return (
    <Text {...rest} allowFontScaling={allowFontScaling ?? false} className={combined}>
      {children}
    </Text>
  );
}
