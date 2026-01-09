import { View } from 'react-native';
import { Image } from 'expo-image';
import { useMemo } from 'react';
import { AppText } from '@/ui/atoms/AppText';

const pauvGold = require('../../assets/pauv_logo_gold.png');

export type PriceChartProps = {
  price: string;
  change?: string;
  chartData?: number[];
};

function createRandomChartData() {
  const points: number[] = [];
  const numPoints = 50;
  let value = 60; // mid-range start

  for (let i = 0; i < numPoints; i++) {
    value += (Math.random() - 0.45) * 12; // slight upward bias
    value = Math.max(20, Math.min(90, value)); // clamp to keep on-screen
    points.push(value);
  }

  return points;
}

export function PriceChart({ price, change = '+4.15% Today', chartData }: PriceChartProps) {
  const series = useMemo(() => chartData ?? createRandomChartData(), [chartData]);

  return (
    <View className="flex-col gap-3">
      {/* Header with logo */}
      <View className="flex-row items-start justify-between">
        <View className="flex-col gap-1">
          <AppText
            weight="bold"
            className="text-huge text-textPrimary"
            allowFontScaling={false}
          >
            {price}
          </AppText>
          <AppText weight="semibold" className="text-boxOutline text-small-medium text-greenAccent">
            {change}
          </AppText>
        </View>
        <Image
          source={pauvGold}
          className="w-20 h-[26px]"
          contentFit="contain"
        />
      </View>
      
      {/* Line chart - 4:3 aspect ratio */}
      <View className="w-full overflow-hidden bg-transparent aspect-[4/3]">
        <View className="w-full h-full relative">
          {series.map((height, i) => {
            if (i === series.length - 1) return null;
            
            const nextHeight = series[i + 1];
            const x1 = (i / (series.length - 1)) * 100;
            const y1 = 100 - height;
            const x2 = ((i + 1) / (series.length - 1)) * 100;
            const y2 = 100 - nextHeight;
            
            const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
            const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
            
            return (
              <View
                key={i}
                className="absolute bg-greenAccent h-[2px]"
                style={{
                  left: `${x1}%`,
                  top: `${y1}%`,
                  width: `${length}%`,
                  transform: [{ rotate: `${angle}deg` }],
                  transformOrigin: 'left center',
                }}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}
