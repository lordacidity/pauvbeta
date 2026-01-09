import { View } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';

export type StatsBoxProps = {
  totalValue?: string;
  circulatingSupply?: string;
  holders?: string;
  rank?: string;
  change24h?: string;
  change30d?: string;
};

export function StatsBox({
  totalValue = '$1.2M',
  circulatingSupply = '500K',
  holders = '1,234',
  rank = '#47',
  change24h = '+4.15%',
  change30d = '+12.8%',
}: StatsBoxProps) {
  const StatItem = ({ label, value, isGreen }: { label: string; value: string; isGreen?: boolean }) => (
    <View className="flex-col gap-1">
      <AppText className="text-boxOutline text-small">
        {label}
      </AppText>
      <AppText 
        weight="semibold" 
        className={`text-medium ${isGreen ? 'text-greenAccent' : 'text-textPrimary'}`}
      >
        {value}
      </AppText>
    </View>
  );

  return (
    <View className="flex-col w-full">
      {/* Header with title aligned to top left */}
      <View className="flex-row justify-start pb-4">
        <AppText weight="bold" className="text-large text-textPrimary">
          Quick Stats
        </AppText>
      </View>
      
      {/* Stats Grid - 2 columns */}
      <View className="flex-row flex-wrap w-full">
        <View className="w-1/2 pb-4">
          <StatItem label="Total Value" value={totalValue} />
        </View>
        <View className="w-1/2 pb-4">
          <StatItem label="Circulating Supply" value={circulatingSupply} />
        </View>
        
        <View className="w-1/2 pb-4">
          <StatItem label="Holders" value={holders} />
        </View>
        <View className="w-1/2 pb-4">
          <StatItem label="Rank" value={rank} />
        </View>
        
        <View className="w-1/2 pb-4">
          <StatItem label="24hr Change" value={change24h} isGreen />
        </View>
        <View className="w-1/2 pb-4">
          <StatItem label="30d Change" value={change30d} isGreen />
        </View>
      </View>
    </View>
  );
}
