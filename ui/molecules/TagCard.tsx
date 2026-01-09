import { View, ViewProps, Pressable } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';

export type TagCardProps = {
  name: string;
  issuerCount: number;
  marketCap: string;
  isActive?: boolean;
  onPress?: () => void;
  className?: ViewProps['className'];
};

export function TagCard({ name, issuerCount, marketCap, isActive, onPress, className }: TagCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-2xl p-2 ${isActive ? 'bg-boxLight border border-logoAccent' : 'bg-transparent border border-transparent'} ${className ?? ''}`}
    >
      <View className="flex-col">
        <AppText
          weight="bold"
          className={`text-medium ${isActive ? 'text-logoAccent' : 'text-textPrimary'}`}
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
    </Pressable>
  );
}
