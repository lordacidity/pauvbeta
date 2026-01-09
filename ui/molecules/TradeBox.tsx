import { useState, useEffect } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';
import { TradeModal } from './TradeModal';

export type TradeBoxProps = {
  price: number;
  ticker?: string;
};

type SubmitStatus = 'idle' | 'sending' | 'success';

export function TradeBox({ price, ticker = 'STOCK' }: TradeBoxProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');

  const handleBuyPress = () => {
    setTradeType('buy');
    setModalVisible(true);
  };

  const handleSellPress = () => {
    setTradeType('sell');
    setModalVisible(true);
  };

  const handleClose = () => {
    setModalVisible(false);
  };

  const handleSubmit = (quantity: number) => {
    // TODO: Implement actual buy/sell logic
    console.log(`${tradeType} ${quantity} PV at $${price}`);
    setSubmitStatus('sending');
  };

  useEffect(() => {
    if (submitStatus === 'sending') {
      const sendingTimer = setTimeout(() => {
        setSubmitStatus('success');
      }, 2000);

      return () => clearTimeout(sendingTimer);
    } else if (submitStatus === 'success') {
      const successTimer = setTimeout(() => {
        setModalVisible(false);
        // Reset status after a delay to ensure modal is closed before resetting
        // or rely on modal closing animation. 
        // Setting it immediately might cause a flash of the form if the modal is still visible.
        // However, we want to reset it for next time.
        setTimeout(() => setSubmitStatus('idle'), 300);
      }, 2000);

      return () => clearTimeout(successTimer);
    }
  }, [submitStatus]);

  return (
    <View className="flex-col gap-3 w-full">
      {/* Buy/Sell Buttons */}
      <View className="flex-row gap-2 w-full">
        {/* Buy Button */}
        <Pressable 
          className="flex-1 rounded-2xl py-3 active:opacity-80 bg-greenAccent"
          onPress={handleBuyPress}
        >
          <AppText weight="bold" className="text-center text-small-medium text-background">
            Buy
          </AppText>
        </Pressable>
        
        {/* Sell Button */}
        <Pressable 
          className="flex-1 rounded-2xl py-3 active:opacity-80 bg-redAccent"
          onPress={handleSellPress}
        >
          <AppText weight="bold" className="text-center text-small-medium text-background">
            Sell
          </AppText>
        </Pressable>
      </View>

      {/* Wallet and Holdings Info */}
      <View className="flex-col gap-1">
        <AppText className="text-textPrimary text-small-medium">
          Your Wallet: <AppText className="text-boxOutline text-small-medium">$2,847.92</AppText>
        </AppText>
        <AppText className="text-textPrimary text-small-medium">
          Your Holdings: <AppText className="text-boxOutline text-small-medium">156 PV</AppText>
        </AppText>
      </View>

      <TradeModal
        visible={modalVisible}
        tradeType={tradeType}
        price={price}
        ticker={ticker}
        status={submitStatus}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
    </View>
  );
}
