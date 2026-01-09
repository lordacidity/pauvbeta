import { View } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';

type QuantityDisplayProps = {
  quantity: string;
};

export function QuantityDisplay({ quantity }: QuantityDisplayProps) {
  const formatQuantityDisplay = (value: string) => {
    if (!value) return '0';
    const [intPartRaw, decPart] = value.split('.');
    const intPart = intPartRaw || '0';
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return decPart !== undefined ? `${formattedInt}.${decPart}` : formattedInt;
  };

  return (
    <View className="flex-1 items-center justify-center px-6 py-12">
      <AppText weight="bold" className="text-textPrimary text-title md:text-title">
        {formatQuantityDisplay(quantity)}
      </AppText>
    </View>
  );
}
