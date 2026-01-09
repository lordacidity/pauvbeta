import { Pressable, View } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';

type TradeSubmitButtonProps = {
  quantity: string;
  tradeType: 'buy' | 'sell';
  onSubmit: () => void;
  disabled: boolean;
};

export function TradeSubmitButton({ quantity, tradeType, onSubmit, disabled }: TradeSubmitButtonProps) {
  const isBuy = tradeType === 'buy';
  const displayQuantity = quantity || '0';

  return (
    <View className="px-6">
      <Pressable
        className={`w-full rounded-2xl py-4 active:opacity-80 ${quantity ? (isBuy ? 'bg-greenAccent' : 'bg-redAccent') : 'bg-boxLight'}`}
        onPress={onSubmit}
        disabled={disabled}
      >
        <AppText 
          weight="bold" 
          className={`text-center text-medium ${quantity ? 'text-background' : 'text-boxOutline'}`}
        >
          {isBuy ? 'Buy' : 'Sell'} {displayQuantity} PV
        </AppText>
      </Pressable>
    </View>
  );
}
