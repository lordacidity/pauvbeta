import { View } from 'react-native';
import { AppText } from '@/ui/atoms/AppText';

export type PVHolder = {
  name: string;
  pv: number;
  percentage: number;
};

export type PVHoldersBoxProps = {
  holders?: PVHolder[];
};

const defaultHolders: PVHolder[] = [
  { name: 'Alice Johnson', pv: 15000, percentage: 3.0 },
  { name: 'Bob Smith', pv: 12500, percentage: 2.5 },
  { name: 'Carol Williams', pv: 10000, percentage: 2.0 },
  { name: 'David Brown', pv: 8750, percentage: 1.75 },
  { name: 'Emma Davis', pv: 7500, percentage: 1.5 },
];

export function PVHoldersBox({ holders = defaultHolders }: PVHoldersBoxProps) {
  return (
    <View className="flex-col w-full">
      {/* Header */}
      <View className="flex-row justify-start pb-4">
        <AppText weight="bold" className="text-large text-textPrimary">
          PV Holders
        </AppText>
      </View>
      
      {/* Table */}
      <View className="flex-col w-full">
        {/* Table Header */}
        <View className="flex-row pb-2 border-b border-boxOutline/70">
          <View className="flex-1">
            <AppText className="text-boxOutline text-small-medium">Name</AppText>
          </View>
          <View className="w-24">
            <AppText className="text-boxOutline text-small-medium text-right">PV</AppText>
          </View>
          <View className="w-16">
            <AppText className="text-boxOutline text-small-medium text-right">%</AppText>
          </View>
        </View>
        
        {/* Table Rows */}
        {holders.map((holder, index) => (
          <View 
            key={index} 
            className="flex-row py-3 border-b border-white/20"
          >
            <View className="flex-1">
              <AppText className="text-textPrimary text-small-medium">{holder.name}</AppText>
            </View>
            <View className="w-24">
              <AppText className="text-textPrimary text-small-medium text-right">
                {holder.pv.toLocaleString()}
              </AppText>
            </View>
            <View className="w-16">
              <AppText className="text-textPrimary text-small-medium text-right">
                {holder.percentage.toFixed(2)}%
              </AppText>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
