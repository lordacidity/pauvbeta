import { View, ViewProps } from 'react-native';
import { AppText } from './AppText';

export type BadgeTone = 'neutral' | 'success' | 'info' | 'warning';

export type BadgeProps = ViewProps & {
  label: string;
  tone?: BadgeTone;
  className?: string;
};

const toneMap: Record<BadgeTone, { container: string; text: string; border: string }> = {
  neutral: {
    container: 'bg-boxLight',
    text: 'text-textPrimary',
    border: 'border-boxOutline',
  },
  success: {
    container: 'bg-greenAccent/10',
    text: 'text-greenAccent',
    border: 'border-greenAccent/40',
  },
  info: {
    container: 'bg-box',
    text: 'text-textPrimary',
    border: 'border-boxOutline',
  },
  warning: {
    container: 'bg-logoAccent/10',
    text: 'text-logoAccent',
    border: 'border-logoAccent/40',
  },
};

export function Badge({ label, tone = 'neutral', className, ...rest }: BadgeProps) {
  const selected = toneMap[tone] ?? toneMap.neutral;
  const containerClass = `self-start rounded-full px-3 py-1 border ${selected.container} ${selected.border} ${className ?? ''}`.trim();

  return (
    <View {...rest} className={containerClass}>
      <AppText className={`text-small md:text-normal font-semibold ${selected.text}`} weight="semibold">{label}</AppText>
    </View>
  );
}
