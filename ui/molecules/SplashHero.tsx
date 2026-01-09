import { View } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';
import { PauvLogo } from '@/ui/atoms/PauvLogo';

export type SplashHeroProps = {
  tagline?: string;
  className?: string;
};

export function SplashHero({ tagline = 'Invest in People.', className }: SplashHeroProps) {
  return (
    <View className={`items-center justify-center gap-3 ${className ?? ''}`.trim()}>
      <PauvLogo variant="black" />
      <AppText weight="semibold" className="text-medium text-bgMain">
        {tagline}
      </AppText>
    </View>
  );
}
