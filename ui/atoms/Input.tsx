import { TextInput, TextInputProps } from 'react-native';

export type InputProps = TextInputProps & {
  className?: string;
};

export function Input({ className, ...rest }: InputProps) {
  const base = 'w-full rounded-xl border border-boxOutline bg-boxLight px-4 py-3 text-normal text-textPrimary placeholder:text-boxOutline';
  const combined = `${base} ${className ?? ''}`.trim();

  return <TextInput {...rest} className={combined} />;
}
