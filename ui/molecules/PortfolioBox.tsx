import { View } from 'react-native';
import { Image } from 'expo-image';
import { Svg, Polyline } from 'react-native-svg';
import { AppText } from '@/ui/atoms/AppText';
import { palette } from '@/ui/theme/tokens';

export type PortfolioBoxProps = {
  totalValue: number;
  performancePercent: number;
};

const pauvGold = require('../../assets/pauv_logo_gold.png');

export function PortfolioBox({ totalValue, performancePercent }: PortfolioBoxProps) {
  const isPositive = performancePercent >= 0;
  const performanceColor = isPositive ? 'text-greenAccent' : 'text-redAccent';
  const performanceSign = isPositive ? '+' : '';
  
  // Format number with commas
  const formattedValue = totalValue.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // Generate fake chart data (50 points)
  const generateChartData = () => {
    const points: string[] = [];
    const width = 350;
    const height = 320;
    const numPoints = 50;
    let value = 150;
    
    for (let i = 0; i < numPoints; i++) {
      const x = (i / (numPoints - 1)) * width;
      value += (Math.random() - 0.45) * 20; // Slightly upward trend
      value = Math.max(50, Math.min(270, value)); // Keep within bounds
      const y = height - value;
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  };

  const chartPoints = generateChartData();

  return (
    <View className="w-full bg-background">
      <AppText className="text-boxOutline text-small-medium mb-1">Total Portfolio Value</AppText>
      <View className="flex-row items-center justify-between">
        <AppText
          weight="bold"
          className="text-textPrimary text-very-huge md:text-very-huge tracking-[-2px]"
        >
          ${formattedValue}
        </AppText>
        <AppText
          className={`text-medium font-semibold ${performanceColor} self-center`}
          weight="semibold"
        >
          {performanceSign}
          {performancePercent.toFixed(1)}%
        </AppText>
      </View>
      
      {/* Chart with fake data */}
      <View className="w-full h-80 bg-background">
        <View className="flex-row justify-end pr-2 pt-2">
          <Image
            source={pauvGold}
            className="w-[72px] h-6"
            contentFit="contain"
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <Svg width="350" height="320" viewBox="0 0 350 320">
            <Polyline
              points={chartPoints}
              fill="none"
              stroke={isPositive ? palette.greenAccent : palette.redAccent}
              strokeWidth="2"
            />
          </Svg>
        </View>
      </View>
    </View>
  );
}
