import { View, ViewProps } from 'react-native';
import { AppText } from '../atoms';

export type SectionHeaderProps = ViewProps & {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
};

export function SectionHeader({ title, subtitle, actions, className, ...rest }: SectionHeaderProps) {
  const containerClass = `flex-col md:flex-row md:items-center md:justify-between gap-2 ${className ?? ''}`.trim();

  return (
    <View {...rest} className={containerClass}>
      <View className="gap-1">
        <AppText variant="subtitle" weight="bold">{title}</AppText>
        {subtitle ? <AppText className="text-textMuted">{subtitle}</AppText> : null}
      </View>
      {actions ? <View className="flex-row items-center gap-2 self-start md:self-auto">{actions}</View> : null}
    </View>
  );
}
