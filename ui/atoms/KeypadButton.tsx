import { Pressable } from 'react-native';
import { AppText } from './AppText';

type KeypadButtonProps = {
  value: string;
  onPress: (value: string) => void;
  label?: string;
};

export function KeypadButton({ value, onPress, label }: KeypadButtonProps) {
  return (
    <Pressable
      className="flex-1 min-w-[72px] max-w-[105px] items-center justify-center rounded-2xl active:opacity-60 py-5 bg-box"
      onPress={() => onPress(value)}
    >
      <AppText weight="semibold" className="text-textPrimary text-medium-large md:text-heading">
        {label || value}
      </AppText>
    </Pressable>
  );
}
