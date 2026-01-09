import { useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/ui/atoms/Button';
import { AppText } from '@/ui/atoms/AppText';

export default function AccountScreen() {
  const [myInfoExpanded, setMyInfoExpanded] = useState(false);
  const [contactSupportExpanded, setContactSupportExpanded] = useState(false);

  const handleLogout = () => {
    // TODO: Implement logout
    console.log('Logout pressed');
  };
  
  const insets = useSafeAreaInsets();

  return (
    <View 
      className="flex-1 bg-background" 
      style={{
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingRight: insets.right
      }}
    >
      <View className="flex-1 flex-col gap-6 p-4 items-center pt-12">
        {/* Main Black Box */}
        <View className="w-full max-w-md bg-box rounded-2xl p-6 gap-4">
          {/* Username Header */}
          <AppText className="text-textPrimary text-very-huge md:text-very-huge text-center mb-4" weight="bold">
            @username
          </AppText>

          {/* My Info Button & Dropdown */}
          <View className="w-full gap-2">
            <Button
              label="My Info"
              variant="secondary"
              onPress={() => setMyInfoExpanded(!myInfoExpanded)}
              className="w-full border-0"
            />
            {myInfoExpanded && (
              <View className="bg-box rounded-xl p-4 gap-3">
                <View className="gap-1">
                  <AppText className="text-boxOutline text-normal">Email</AppText>
                  <AppText className="text-textPrimary text-normal md:text-medium-large">user@example.com</AppText>
                </View>
                <View className="gap-1">
                  <AppText className="text-boxOutline text-normal">Account Created</AppText>
                  <AppText className="text-textPrimary text-normal md:text-medium-large">January 1, 2026</AppText>
                </View>
                <View className="gap-1">
                  <AppText className="text-boxOutline text-normal">Portfolio Value</AppText>
                  <AppText className="text-textPrimary text-normal md:text-medium-large">$0.00</AppText>
                </View>
                <View className="gap-1">
                  <AppText className="text-boxOutline text-normal">Total Trades</AppText>
                  <AppText className="text-textPrimary text-normal md:text-medium-large">0</AppText>
                </View>
              </View>
            )}
          </View>

          {/* Contact Support Button & Dropdown */}
          <View className="w-full gap-2">
            <Button
              label="Contact Support"
              variant="secondary"
              onPress={() => setContactSupportExpanded(!contactSupportExpanded)}
              className="w-full border-0"
            />
            {contactSupportExpanded && (
              <View className="bg-box rounded-xl p-4 gap-3">
                <View className="gap-1">
                  <AppText className="text-boxOutline text-normal">Email Support</AppText>
                  <AppText className="text-textPrimary text-normal md:text-medium-large">support@pauvbeta.com</AppText>
                </View>
                <View className="gap-1">
                  <AppText className="text-boxOutline text-normal">FAQ</AppText>
                  <AppText className="text-textPrimary text-normal md:text-medium-large">Visit our help center</AppText>
                </View>
                <View className="gap-1">
                  <AppText className="text-boxOutline text-normal">Discord</AppText>
                  <AppText className="text-textPrimary text-normal md:text-medium-large">Join our community</AppText>
                </View>
                <View className="gap-1">
                  <AppText className="text-boxOutline text-normal">Response Time</AppText>
                  <AppText className="text-textPrimary text-normal md:text-medium-large">Within 24 hours</AppText>
                </View>
              </View>
            )}
          </View>

          {/* Log Out Button - Red */}
          <Button
            label="Log Out"
            variant="primary"
            onPress={handleLogout}
            className="w-full bg-redAccent"
          />
        </View>
      </View>
    </View>
  );
}
