import { Image } from 'expo-image';

export type PauvLogoProps = {
  variant?: 'black' | 'gold';
  className?: string;
};

const logos = {
  black: require('../../assets/pauv_logo_black.png'),
  gold: require('../../assets/pauv_logo_gold.png'),
} as const;

export function PauvLogo({ variant = 'black', className }: PauvLogoProps) {
  return (
    <Image
      source={logos[variant]}
      className={`w-[220px] h-[70px] ${className ?? ''}`.trim()}
      contentFit="contain"
      transition={0}
      accessibilityLabel={`Pauv logo ${variant}`}
    />
  );
}
