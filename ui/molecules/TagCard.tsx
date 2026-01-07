import { View, ViewProps } from 'react-native';
import { AppText } from '@/ui/atoms';

export type TagCardProps = {
  name: string;
  issuerCount: number;
  marketCap: string;
  className?: ViewProps['className'];
};

export function TagCard({ name, issuerCount, marketCap, className }: TagCardProps) {
  return (
    <View className={`rounded-2xl p-0.5 ${className ?? ''}`}>
      <View className="flex-col">
        <AppText
          weight="bold"
          className="text-medium text-textPrimary"
        >
          {name}
        </AppText>
        
        <View className="flex-row items-center justify-between gap-3 md:gap-1">
          <AppText
            className="text-small-medium text-textMuted"
          >
            {issuerCount} Issuers
          </AppText>
          <AppText
            weight="bold"
            className="text-small-medium text-greenAccent"
          >
            {marketCap}
          </AppText>
        </View>
      </View>
    </View>
  );
}
