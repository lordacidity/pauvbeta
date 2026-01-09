import { View } from 'react-native';
import { KeypadButton } from '@/ui/atoms/KeypadButton';

type TradeKeypadProps = {
  onKeyPress: (key: string) => void;
};

export function TradeKeypad({ onKeyPress }: TradeKeypadProps) {
  return (
    <View className="px-6 pb-8 pt-4">
      <View className="flex-col gap-4">
        {/* Row 1 */}
        <View className="flex-row justify-center gap-5">
          <KeypadButton value="1" onPress={onKeyPress} />
          <KeypadButton value="2" onPress={onKeyPress} />
          <KeypadButton value="3" onPress={onKeyPress} />
        </View>

        {/* Row 2 */}
        <View className="flex-row justify-center gap-5">
          <KeypadButton value="4" onPress={onKeyPress} />
          <KeypadButton value="5" onPress={onKeyPress} />
          <KeypadButton value="6" onPress={onKeyPress} />
        </View>

        {/* Row 3 */}
        <View className="flex-row justify-center gap-5">
          <KeypadButton value="7" onPress={onKeyPress} />
          <KeypadButton value="8" onPress={onKeyPress} />
          <KeypadButton value="9" onPress={onKeyPress} />
        </View>

        {/* Row 4 */}
        <View className="flex-row justify-center gap-5">
          <KeypadButton value="period" onPress={onKeyPress} label="." />
          <KeypadButton value="0" onPress={onKeyPress} />
          <KeypadButton value="delete" onPress={onKeyPress} label="⌫" />
        </View>
      </View>
    </View>
  );
}
