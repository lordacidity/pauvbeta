import { forwardRef } from 'react';
import { TextInput, TextInputProps, StyleProp, ViewStyle } from 'react-native';

export type InputProps = TextInputProps & {
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export const Input = forwardRef<TextInput, InputProps>(({ className, style, ...rest }, ref) => {
  const base = 'w-full h-12 rounded-xl border border-boxOutline bg-boxLight px-4 text-normal text-textPrimary placeholder:text-boxOutline';
  const combined = `${base} ${className ?? ''}`.trim();

  return (
    <TextInput 
      ref={ref} 
      {...rest} 
      className={combined} 
      placeholderTextColor={rest.placeholderTextColor} 
      style={[{ lineHeight: undefined }, style]} // Remove lineHeight to allow native vertical centering
    />
  );
});

Input.displayName = 'Input';
