import { View, ViewProps } from 'react-native';

export type CardProps = ViewProps & {
  padded?: boolean;
  elevated?: boolean;
  className?: string;
};

export function Card({ padded = true, elevated = false, className, children, ...rest }: CardProps) {
  const paddingClass = padded ? 'p-6 md:p-8' : '';
  const elevationClass = elevated ? 'shadow-xl' : 'shadow-md';
  const combined = `w-full rounded-3xl border border-boxOutline bg-box ${paddingClass} ${elevationClass} ${className ?? ''}`.trim();

  return (
    <View {...rest} className={combined}>
      {children}
    </View>
  );
}
