import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View 
      className="flex-1 bg-black" 
      style={{
        paddingTop: insets.top, 
        paddingLeft: insets.left, 
        paddingRight: insets.right
      }}
    >
      <View className="flex-1 flex-col gap-4 p-4">
        {/* Header Section */}
        <View className="w-full h-32 bg-gray-800" accessibilityRole="header" />
        <View className="flex-1 bg-gray-800" />
      </View>
    </View>
  );
}
