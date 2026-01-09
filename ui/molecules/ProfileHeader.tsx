import { useState } from 'react';
import { View } from 'react-native';
import { Image, ImageSourcePropType } from 'expo-image';
import { cssInterop } from 'nativewind';
import { AppText } from '@/ui/atoms/AppText';

export type ProfileHeaderProps = {
  name: string;
  headline: string;
  imageUrl?: string;
  imageSource?: ImageSourcePropType;
  bio?: string;
};

cssInterop(Image, { className: "style" });

export function ProfileHeader({ name, headline, imageUrl, imageSource, bio }: ProfileHeaderProps) {
  const [loadFailed, setLoadFailed] = useState(false);
  const placeholderImage = require('../../assets/placeholder.png');
  const displaySource =
    imageSource && !loadFailed
      ? imageSource
      : imageUrl && !loadFailed
        ? { uri: imageUrl }
        : placeholderImage;

  return (
    <View className="flex-col gap-2 w-full">
      <View className="flex-row items-center gap-4">
        <Image
          source={displaySource}
          onError={() => setLoadFailed(true)}
          className="w-20 h-20 rounded-full"
          contentFit="cover"
          cachePolicy="memory-disk"
        />
        <View className="flex-1 min-w-0">
          <AppText 
            weight="bold" 
            className="text-huge text-textPrimary" 
            numberOfLines={1}
            allowFontScaling={false}
          >
            {name}
          </AppText>
          <AppText className="text-boxOutline text-medium">
            {headline}
          </AppText>
        </View>
      </View>
      {bio && (
        <AppText className="text-boxOutline text-small">
          {bio}
        </AppText>
      )}
    </View>
  );
}
