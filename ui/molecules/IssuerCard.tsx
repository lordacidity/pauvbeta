import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Image, ImageSourcePropType } from 'expo-image';
import { cssInterop } from 'nativewind';
import { useRouter } from 'expo-router';
import { AppText } from '@/ui/atoms/AppText';
import { Badge } from '@/ui/atoms/Badge';

cssInterop(Image, { className: "style" });

const placeholderImage = require('../../assets/placeholder.png');

export type IssuerCardProps = {
  name: string;
  ticker: string;
  price: string;
  change: string;
  tag: string;
  imageUrl?: string;
  imageSource?: ImageSourcePropType;
};

// Example random data for testing
export const MOCK_ISSUER_DATA: IssuerCardProps = {
  name: 'TechCorp Industries',
  ticker: 'TECH',
  price: '$124.50',
  change: '+5.2%',
  tag: 'Technology',
};

export function IssuerCard({ name, ticker, price, change, tag, imageUrl, imageSource }: IssuerCardProps) {
  const [loadFailed, setLoadFailed] = useState(false);
  const router = useRouter();
  
  // Use local placeholder if no URL or if loading failed
  const resolvedSource: ImageSourcePropType = 
    (imageSource && !loadFailed)
      ? imageSource
      : imageUrl && !loadFailed
        ? { uri: imageUrl }
        : placeholderImage;
  
  // Determine if change is positive or negative
  const isPositive = change.startsWith('+');
  const changeColorClass = isPositive ? 'text-greenAccent' : 'text-redAccent';

  return (
    <Pressable 
      onPress={() => router.push(`/issuer/${ticker}`)}
      className="w-full flex-row items-center pl-0 pr-2 py-2 md:pr-3 md:py-3 rounded-2xl bg-black h-[100px] md:h-[120px] active:opacity-70"
    >
      <View className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] rounded-2xl bg-box shrink-0">
        <Image
          source={resolvedSource}
          onError={() => setLoadFailed(true)}
          className="w-full h-full rounded-2xl"
          contentFit="cover"
          cachePolicy="memory-disk"
        />
      </View>

      <View className="flex-1 h-full justify-between px-2 ml-1">
        <AppText 
          weight="semibold"
          className="uppercase tracking-wide text-small-medium text-logoAccent"
        >
          ${ticker}
        </AppText>

        <View className="flex-col gap-0.5 flex-1 justify-center">
          <AppText
            weight="bold"
            className="text-medium text-textPrimary"
            numberOfLines={1}
          >
            {name}
          </AppText>
          <AppText weight="semibold" className="text-small-medium text-textMuted">{tag}
          </AppText>
        </View>

        <View className="flex-row items-center justify-between">
          <AppText 
            weight="semibold"
            className="text-medium text-textPrimary"
          >
            {price}
          </AppText>
          <AppText 
            weight="bold"
            className={`text-small-medium ${changeColorClass}`}
          >
            {change}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}
