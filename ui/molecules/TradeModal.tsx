import { useState, useEffect } from 'react';
import { Modal, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OrderStatusScreen } from './OrderStatusScreen';
import { OrderSummary } from './OrderSummary';
import { QuantityDisplay } from './QuantityDisplay';
import { TradeHeader } from './TradeHeader';
import { TradeKeypad } from './TradeKeypad';
import { TradeSubmitButton } from './TradeSubmitButton';

type TradeModalProps = {
  visible: boolean;
  tradeType: 'buy' | 'sell';
  price: number;
  ticker: string;
  onClose: () => void;
  onSubmit: (quantity: number) => void;
};

type SubmitStatus = 'idle' | 'sending' | 'success';

export function TradeModal({ visible, tradeType, price, ticker, onClose, onSubmit }: TradeModalProps) {
  const [quantity, setQuantity] = useState('');
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');

  const handleKeyPress = (key: string) => {
    if (key === 'delete') {
      setQuantity(prev => prev.slice(0, -1));
    } else if (key === 'period') {
      setQuantity(prev => prev + '.');
    } else {
      setQuantity(prev => prev + key);
    }
  };

  const handleSubmit = () => {
    const qty = parseInt(quantity, 10);
    if (qty > 0) {
      setSubmitStatus('sending');
      onSubmit(qty);
    }
  };

  useEffect(() => {
    if (submitStatus === 'sending') {
      const sendingTimer = setTimeout(() => {
        setSubmitStatus('success');
      }, 2000);

      return () => clearTimeout(sendingTimer);
    } else if (submitStatus === 'success') {
      const successTimer = setTimeout(() => {
        setSubmitStatus('idle');
        setQuantity('');
        onClose();
      }, 3000);

      return () => clearTimeout(successTimer);
    }
  }, [submitStatus, onClose]);

  const totalValue = (parseFloat(quantity) || 0) * price;
  const isBuy = tradeType === 'buy';
  const walletBalance = 2847.92; // TODO: Get from user context

  // Status screens
  if (submitStatus !== 'idle') {
    return <OrderStatusScreen visible={visible} status={submitStatus} />;
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-background">
        {/* Black Barrier for notch/status bar */}
        <View className="w-full h-12 bg-background" />
        
        <SafeAreaView className="flex-1 bg-background" edges={[]}>
          <TradeHeader ticker={ticker} onClose={onClose} />
          
          <OrderSummary 
            price={price} 
            totalValue={totalValue} 
            walletBalance={walletBalance}
            isBuy={isBuy}
          />

          <QuantityDisplay quantity={quantity} />

          <TradeSubmitButton 
            quantity={quantity}
            tradeType={tradeType}
            onSubmit={handleSubmit}
            disabled={!quantity || parseInt(quantity, 10) === 0}
          />

          <TradeKeypad onKeyPress={handleKeyPress} />
        </SafeAreaView>
      </View>
    </Modal>
  );
}
