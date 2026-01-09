import { View } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';

type OrderStatusScreenProps = {
  status: 'idle' | 'sending' | 'success';
};

export function OrderStatusScreen({ status }: OrderStatusScreenProps) {
  return (
    <View className="flex-1 bg-greenAccent items-center justify-center w-full h-full">
      <AppText weight="bold" className="text-background text-heading md:text-title">
        {status === 'sending' ? 'Submitting order...' : 'Order successful!'}
      </AppText>
    </View>
  );
}
