import { useState, useEffect, useRef } from 'react';
import { Modal, View, Animated, Dimensions, StyleSheet } from 'react-native';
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
  status: 'idle' | 'sending' | 'success'; 
  onClose: () => void;
  onSubmit: (quantity: number) => void;
};

export function TradeModal({ visible, tradeType, price, ticker, status, onClose, onSubmit }: TradeModalProps) {
  const [quantity, setQuantity] = useState('');
  const slideAnim = useRef(new Animated.Value(0)).current;
  const screenHeight = Dimensions.get('window').height;

  useEffect(() => {
    if (visible && status === 'idle') {
      slideAnim.setValue(0);
    }
  }, [visible, status]);

  useEffect(() => {
    if (status === 'sending') {
      Animated.timing(slideAnim, {
        toValue: screenHeight,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [status, screenHeight]);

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
      onSubmit(qty);
      setQuantity('');
    }
  };

  const totalValue = (parseFloat(quantity) || 0) * price;
  const isBuy = tradeType === 'buy';
  const walletBalance = 2847.92; // TODO: Get from user context

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <View style={{ flex: 1 }}>
        {/* Layer 0: Status Screen (Always rendered behind, revealed when form slides down) */}
        <View style={[StyleSheet.absoluteFill, { zIndex: 0 }]}>
          <OrderStatusScreen status={status} />
        </View>

        {/* Layer 1: Trade Form (Slides down on submit) */}
        <Animated.View 
          style={[
            StyleSheet.absoluteFill, 
            { zIndex: 1, transform: [{ translateY: slideAnim }] }
          ]}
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
        </Animated.View>
      </View>
    </Modal>
  );
}
