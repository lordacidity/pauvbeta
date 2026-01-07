import { Modal, View } from 'react-native';
import { AppText } from '@/ui/atoms';

type OrderStatusScreenProps = {
  visible: boolean;
  status: 'sending' | 'success';
};

export function OrderStatusScreen({ visible, status }: OrderStatusScreenProps) {
  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent={false}
      onRequestClose={() => {}}
    >
      <View className="flex-1 bg-greenAccent items-center justify-center">
        <AppText weight="bold" className="text-background text-heading md:text-title">
          {status === 'sending' ? 'Sending order...' : 'Order successful!'}
        </AppText>
      </View>
    </Modal>
  );
}
