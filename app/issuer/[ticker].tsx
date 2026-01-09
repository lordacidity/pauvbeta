import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, router } from 'expo-router';
import { Screen } from '@/ui/templates/Screen';
import { Card } from '@/ui/molecules/Card';
import { PVHoldersBox } from '@/ui/molecules/PPHoldersBox';
import { PriceChart } from '@/ui/molecules/PriceChart';
import { ProfileHeader } from '@/ui/molecules/ProfileHeader';
import { StatsBox } from '@/ui/molecules/StatsBox';
import { TradeBox } from '@/ui/molecules/TradeBox';
import { AppText } from '@/ui/atoms/AppText';
import { deriveChangePercent, formatChange, formatPrice, getIssuerByTicker, getIssuerImageSource, type IssuerRecord } from '@/lib/issuers';

export default function IssuerDetailScreen() {
  const { ticker } = useLocalSearchParams<{ ticker?: string | string[] }>();
  const resolvedTicker = useMemo(() => {
    if (Array.isArray(ticker)) {
      return ticker[0] ?? '';
    }
    return ticker ?? '';
  }, [ticker]);

  const [issuer, setIssuer] = useState<IssuerRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const scrollRef = useRef<ScrollView | null>(null);

  useFocusEffect(
    useCallback(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }, []),
  );

  useEffect(() => {
    let isMounted = true;

    if (!resolvedTicker) {
      setIssuer(null);
      setIsLoading(false);
      return () => {
        isMounted = false;
      };
    }

    getIssuerByTicker(resolvedTicker)
      .then((match) => {
        if (isMounted) {
          setIssuer(match ?? null);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [resolvedTicker]);

  const handleBack = () => {
    // Always send users back to the issuers list to avoid landing on splash.
    router.replace('/issuers');
  };

  const priceValue = issuer?.price ?? 0;
  const priceLabel = formatPrice(priceValue);
  const changeValue = resolvedTicker ? deriveChangePercent(issuer?.ticker ?? resolvedTicker) : 0;
  const changeLabel = formatChange(changeValue);
  const imageSource = issuer ? getIssuerImageSource(issuer.imageNumber) : undefined;

  return (
    <Screen
      scroll
      scrollRef={scrollRef}
      stickyHeaderIndices={[0]}
      contentClassName="px-4 pt-4 pb-0"
      edges={['top', 'left', 'right']}
    >
      {/* Header with back button and ticker */}
      <View className="w-full flex-row items-center justify-center mb-2 relative bg-background">
        {/* Back Button - absolute positioned to left */}
        <Pressable 
          onPress={handleBack}
          className="absolute left-0 p-2 active:opacity-70 hover:opacity-80"
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <AppText className="text-textPrimary text-large" weight="bold">←</AppText>
        </Pressable>
        
        {/* Ticker centered */}
        <AppText className="text-logoAccent text-medium-large font-mono" weight="bold">
          ${resolvedTicker}
        </AppText>
      </View>

      {isLoading && (
        <AppText className="text-textMuted text-small-medium">Loading issuer...</AppText>
      )}

      {!isLoading && !issuer && (
        <AppText className="text-textMuted text-small-medium">We could not find that issuer.</AppText>
      )}

      {issuer && (
        <View className="w-full flex-col md:flex-row gap-4">
          <View className="w-full md:flex-[6] flex-col gap-4">
            <View className="rounded-lg">
              <ProfileHeader
                name={issuer.name}
                headline={issuer.headline}
                imageSource={imageSource}
                bio={issuer.bio}
              />
            </View>
            
            <Card className="rounded-xl bg-bgMain border-0" padded={false}>
              <PriceChart price={priceLabel} change={`${changeLabel} Today`} />
            </Card>
            
            <View className="w-full md:hidden">
              <Card className="rounded-xl bg-bgMain overflow-visible border-0" padded={false}>
                <TradeBox price={priceValue} ticker={issuer.ticker} />
              </Card>
            </View>
            
            <Card className="w-full md:flex-[0.6] bg-bgMain border-0 rounded-none" padded={false}>
              <StatsBox />
            </Card>
            
            <Card className="w-full md:flex-[0.6] bg-bgMain border-0 rounded-none" padded={false}>
              <PVHoldersBox />
            </Card>
          </View>

          <Card className="hidden md:flex w-full md:flex-[4] md:h-full rounded-xl bg-bgMain border-0" padded={false}>
            <TradeBox price={priceValue} ticker={issuer.ticker} />
          </Card>
        </View>
      )}
    </Screen>
  );
}