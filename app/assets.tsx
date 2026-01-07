import { useCallback, useRef } from 'react';
import { View, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { IssuerAssetCard, PortfolioBox } from '@/ui/molecules';
import { AppText, USDBox } from '@/ui/atoms';

// Mock data - replace with real data later
const mockAssets = [
  {
    name: 'Jason Detimore',
    ticker: 'JDET',
    currentPrice: 2.18,
    totalValue: 218.00,
    profit: 45.32,
    profitPercent: 15.4,
  },
  {
    name: 'Sarah Mitchell',
    ticker: 'SMIT',
    currentPrice: 1.87,
    totalValue: 187.00,
    profit: -12.45,
    profitPercent: -8.2,
  },
  {
    name: 'Michael Chen',
    ticker: 'MCHE',
    currentPrice: 3.42,
    totalValue: 342.00,
    profit: 89.67,
    profitPercent: 22.1,
  },
  {
    name: 'Emily Rodriguez',
    ticker: 'EROD',
    currentPrice: 2.95,
    totalValue: 295.00,
    profit: 34.21,
    profitPercent: 11.6,
  },
  {
    name: 'Liam Patel',
    ticker: 'LPAT',
    currentPrice: 2.76,
    totalValue: 276.00,
    profit: 18.44,
    profitPercent: 7.1,
  },
  {
    name: 'Ava Robinson',
    ticker: 'AROB',
    currentPrice: 3.88,
    totalValue: 388.00,
    profit: -22.15,
    profitPercent: -5.4,
  },
  {
    name: 'Noah Williams',
    ticker: 'NWIL',
    currentPrice: 1.64,
    totalValue: 164.00,
    profit: 9.73,
    profitPercent: 6.3,
  },
  {
    name: 'Sophia Turner',
    ticker: 'STUR',
    currentPrice: 4.12,
    totalValue: 412.00,
    profit: 56.02,
    profitPercent: 15.8,
  },
];

export default function AssetsScreen() {
  const scrollRef = useRef<ScrollView | null>(null);
  useFocusEffect(
    useCallback(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }, []),
  );
  const totalAssetValue = 84929.9;
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 bg-background"
      style={{
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
    >
      <ScrollView ref={scrollRef} className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-4">
          {/* Portfolio Summary Box */}
          <PortfolioBox totalValue={totalAssetValue} performancePercent={15.4} />
          
          {/* USD Balance Box */}
          <View className="mt-3">
            <USDBox balance={2847.92} title="USD Balance" />
          </View>
          
          {/* My Assets Box */}
          <View className="w-full bg-background mt-3">
            <AppText className="text-boxOutline text-small-medium mb-3">My Assets</AppText>
            <View className="flex-col">
              {mockAssets.map((asset, index) => (
                <View key={asset.ticker} className="flex-col">
                  <IssuerAssetCard
                    name={asset.name}
                    ticker={asset.ticker}
                    currentPrice={asset.currentPrice}
                    totalValue={asset.totalValue}
                    profit={asset.profit}
                    profitPercent={asset.profitPercent}
                  />
                  {index < mockAssets.length - 1 && (
                    <View
                      className="w-full my-2 h-px bg-boxOutline opacity-50"
                    />
                  )}
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
