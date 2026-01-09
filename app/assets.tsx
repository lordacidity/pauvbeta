import { useEffect, useMemo, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IssuerAssetCard } from '@/ui/molecules/IssuerAssetCard';
import { PortfolioBox } from '@/ui/molecules/PortfolioBox';
import { AppText } from '@/ui/atoms/AppText';
import { USDBox } from '@/ui/atoms/USDBox';
import { loadIssuers, type IssuerRecord } from '@/lib/issuers';

type EnrichedHolding = {
  name: string;
  ticker: string;
  currentPrice: number;
  quantity: number;
  totalValue: number;
  profit: number;
  profitPercent: number;
};

export default function AssetsScreen() {
  const insets = useSafeAreaInsets();
  const [holdings, setHoldings] = useState<EnrichedHolding[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    loadIssuers()
      .then((records: IssuerRecord[]) => {
        if (!isMounted) {
          return;
        }

        const enriched = records.map((issuer, index) => {
          const quantity = 20 + index * 5;
          const profitPercent = (index % 2 === 0 ? 1 : -1) * (5 + index);
          const totalValue = issuer.price * quantity;
          const profit = totalValue * (profitPercent / 100);

          return {
            name: issuer.name,
            ticker: issuer.ticker,
            currentPrice: issuer.price,
            quantity,
            totalValue,
            profit,
            profitPercent,
          };
        });

        setHoldings(enriched);
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const portfolioValue = useMemo(
    () => holdings.reduce((sum, holding) => sum + holding.totalValue, 0),
    [holdings],
  );

  const portfolioProfit = useMemo(
    () => holdings.reduce((sum, holding) => sum + holding.profit, 0),
    [holdings],
  );

  const performancePercent = portfolioValue ? (portfolioProfit / portfolioValue) * 100 : 0;

  return (
    <View
      className="flex-1 bg-background"
      style={{
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
    >
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-4 pb-6">
          <View className="items-center pb-2 pt-2">
            <AppText weight="bold" className="text-large text-textPrimary">My Assets</AppText>
          </View>

          <PortfolioBox totalValue={portfolioValue} performancePercent={performancePercent} />
          
          <View className="mt-3">
            <USDBox balance={2847.92} title="USD Balance" />
          </View>
          
          <View className="w-full bg-background mt-3">
            <AppText className="text-boxOutline text-small-medium mb-3">My Issuers</AppText>
            <View className="flex-col">
              {isLoading && (
                <AppText className="text-textMuted text-small-medium">Loading holdings...</AppText>
              )}

              {!isLoading && holdings.length === 0 && (
                <AppText className="text-textMuted text-small-medium">No holdings to show yet.</AppText>
              )}

              {holdings.map((asset, index) => (
                <View key={asset.ticker} className="flex-col">
                  <IssuerAssetCard
                    name={asset.name}
                    ticker={asset.ticker}
                    currentPrice={asset.currentPrice}
                    totalValue={asset.totalValue}
                    profit={asset.profit}
                    profitPercent={asset.profitPercent}
                  />
                  {index < holdings.length - 1 && (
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
