import { View } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';

type OrderSummaryProps = {
  price: number;
  totalValue: number;
  walletBalance: number;
  isBuy: boolean;
};

export function OrderSummary({ price, totalValue, walletBalance, isBuy }: OrderSummaryProps) {
  return (
    <View className="px-6 py-4 flex-row items-start justify-between gap-4">
      <View className="flex-1">
        <AppText className="text-boxOutline text-small-medium mb-1">Current Price</AppText>
        <AppText weight="bold" className="text-textPrimary text-large md:text-title">
          ${price.toFixed(2)}
        </AppText>
      </View>

      <View className="flex-1 items-end">
        <AppText className="text-boxOutline text-small-medium mb-1">Order Value</AppText>
        <AppText 
          weight="bold" 
          className={`text-heading md:text-[28px] ${isBuy ? 'text-greenAccent' : 'text-redAccent'}`}
        >
          ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </AppText>
        <AppText className="text-boxOutline text-small-medium text-right mt-2">
          Your Wallet: ${walletBalance.toFixed(2)}
        </AppText>
      </View>
    </View>
  );
}
