import { View } from 'react-native';
import { AppText } from './AppText';

export type USDBoxProps = {
  balance: number;
  title?: string;
};

export function USDBox({ balance, title }: USDBoxProps) {
  const formattedBalance = balance.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <View className="w-full bg-background">
      <View className="flex-row items-center justify-between">
        {title && (
          <AppText className="text-boxOutline text-small-medium">{title}</AppText>
        )}
        <AppText
          weight="bold"
          className="text-textPrimary text-medium md:text-medium-large tracking-[-1px]"
        >
          ${formattedBalance}
        </AppText>
      </View>
    </View>
  );
}
