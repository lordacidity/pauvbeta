import { View, Pressable } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '@/ui/atoms/AppText';

export type IssuerAssetCardProps = {
  name: string;
  ticker: string;
  currentPrice: number;
  totalValue: number;
  profit: number;
  profitPercent: number;
};

export function IssuerAssetCard({
  name,
  ticker,
  currentPrice,
  totalValue,
  profit,
  profitPercent,
}: IssuerAssetCardProps) {
  const isProfit = profit >= 0;
  const profitColor = isProfit ? 'text-greenAccent' : 'text-redAccent';
  const profitSign = isProfit ? '+' : '';

  return (
    <Pressable
      onPress={() => router.push(`/issuer/${ticker}`)}
      className="w-full bg-box active:opacity-80"
      accessibilityRole="button"
    >
      <View className="flex-col">
        {/* Heading: Name and Price */}
        <View className="flex-row items-center justify-between">
          <AppText className="text-textPrimary text-medium md:text-medium-large font-semibold" weight="semibold">{name}</AppText>
          <AppText className="text-textPrimary text-medium md:text-medium-large font-semibold" weight="semibold">
            ${currentPrice.toFixed(2)}
          </AppText>
        </View>

        {/* Two Columns: Total Value and Profit */}
        <View className="flex-row">
          {/* Left Column: Total Value */}
          <View className="flex-1">
            <AppText className="text-boxOutline text-small">Total Value</AppText>
            <AppText className="text-textPrimary text-small-medium font-semibold" weight="semibold">
              ${totalValue.toFixed(2)}
            </AppText>
          </View>

          {/* Right Column: Profit */}
          <View className="flex-1">
            <AppText className="text-boxOutline text-small">Profit</AppText>
            <AppText className={`text-small-medium font-semibold ${profitColor}`} weight="semibold">
              {profitSign}${Math.abs(profit).toFixed(2)} ({profitSign}{profitPercent.toFixed(1)}%)
            </AppText>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
