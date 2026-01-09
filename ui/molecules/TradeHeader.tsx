import { Pressable, View } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';

type TradeHeaderProps = {
  ticker: string;
  onClose: () => void;
};

export function TradeHeader({ ticker, onClose }: TradeHeaderProps) {
  return (
    <View className="flex-row justify-between items-end px-6 py-6">
      <Pressable onPress={onClose}>
        <AppText className="text-textPrimary text-medium pb-1">Cancel</AppText>
      </Pressable>
      <AppText className="text-logoAccent text-medium pb-1">
        ${ticker}
      </AppText>
      <View className="w-16" />
    </View>
  );
}
