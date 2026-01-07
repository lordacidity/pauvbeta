import { useCallback, useRef } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, router } from 'expo-router';
import { Screen } from '@/ui/templates';
import { Card, PVHoldersBox, PriceChart, ProfileHeader, StatsBox, TradeBox } from '@/ui/molecules';
import { AppText } from '@/ui/atoms';

export default function IssuerDetailScreen() {
  const { ticker } = useLocalSearchParams();
  const scrollRef = useRef<ScrollView | null>(null);

  useFocusEffect(
    useCallback(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }, []),
  );

  const handleBack = () => {
    // Always send users back to the issuers list to avoid landing on splash.
    router.replace('/issuers');
  };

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
          className="absolute left-0 p-2"
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <AppText className="text-textPrimary text-medium-large" weight="semibold">←</AppText>
        </Pressable>
        
        {/* Ticker centered */}
        <AppText className="text-logoAccent text-medium-large font-mono" weight="bold">
          ${ticker}
        </AppText>
      </View>

      {/* Two column layout: 60/40 split */}
      <View className="w-full flex-col md:flex-row gap-4">
        {/* Left Column (60%) - 3 stacked boxes */}
        <View className="w-full md:flex-[6] flex-col gap-4">
          {/* Box 1 - Profile Header */}
          <View className="rounded-lg">
            <ProfileHeader
              name="Jason Detimore"
              headline="High School Football Star"
              imageUrl="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              bio="Senior quarterback with exceptional arm strength and field vision. Led team to state championships two years running. Committed to pursuing athletic and academic excellence."
            />
          </View>
          
          {/* Box 2 - Price Chart */}
          <Card className="rounded-xl bg-bgMain border-0" padded={false}>
            <PriceChart price="$2.18" />
          </Card>
          
          {/* Trade Box - appears after Price on mobile, in right column on desktop */}
          <View className="w-full md:hidden">
            <Card className="rounded-xl bg-bgMain overflow-visible border-0" padded={false}>
              <TradeBox price={2.18} />
            </Card>
          </View>
          
          {/* Box 3 - Stats */}
          <Card className="w-full md:flex-[0.6] bg-bgMain border-0 rounded-none" padded={false}>
            <StatsBox />
          </Card>
          
          {/* Box 4 - PV Holders */}
          <Card className="w-full md:flex-[0.6] bg-bgMain border-0 rounded-none" padded={false}>
            <PVHoldersBox />
          </Card>
        </View>

        {/* Right Column (40%) - Trading Interface (desktop only) */}
        <Card className="hidden md:flex w-full md:flex-[4] md:h-full rounded-xl bg-bgMain border-0" padded={false}>
          <TradeBox price={2.18} />
        </Card>
      </View>
    </Screen>
  );
}