import '../amplify'; // Initializes Amplify for the entire app
import '../global.css';
import { Link, Stack, Tabs } from 'expo-router';
import { Asset } from 'expo-asset';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, Platform, Pressable, Text, TextInput, View, Animated, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView, initialWindowMetrics, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useFonts, FiraCode_400Regular, FiraCode_500Medium, FiraCode_600SemiBold, FiraCode_700Bold } from '@expo-google-fonts/fira-code';
import { SplashHero } from '@/ui/molecules';
import '@/lib/amplify';
import { AppText } from '@/ui/atoms';
import { palette } from '@/ui/theme/tokens';


const issuerImageUrls = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
];

const localImages = [
  require('../assets/pauv_logo_gold.png'),
  require('../assets/pauv_logo_black.png'),
  require('../assets/issuers.png'),
  require('../assets/leaderboard.png'),
  require('../assets/assets.png'),
  require('../assets/account.png'),
] as const;

function SplashOverlay({ onAnimationFinish }: { onAnimationFinish: () => void }) {
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let isMounted = true;
    
    const preload = async () => {
      const remotePrefetches = issuerImageUrls.map((uri) => Image.prefetch(uri).catch(() => null));
      const localPreloads = Asset.loadAsync(localImages).catch(() => null);
      // Wait for at least 3 seconds AND preloading
      const minimumDuration = new Promise((resolve) => setTimeout(resolve, 3000));

      await Promise.allSettled([...remotePrefetches, localPreloads, minimumDuration]);
      if (!isMounted) return;

      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished && isMounted) {
          onAnimationFinish();
        }
      });
    };

    preload();
    return () => { isMounted = false; };
  }, []);

  return (
    <Animated.View
      style={[StyleSheet.absoluteFillObject, { opacity: fadeAnim, zIndex: 1000 }]}
      className="bg-logoAccent"
      pointerEvents="none"
    >
      <View
        className="flex-1 items-center justify-center"
        style={{
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <SplashHero tagline="Invest in People." />
      </View>
    </Animated.View>
  );
}

const icons = {
  issuers: require('../assets/issuers.png'),
  leaderboard: require('../assets/leaderboard.png'),
  assets: require('../assets/assets.png'),
  account: require('../assets/account.png'),
} as const;

const pauvGold = require('../assets/pauv_logo_gold.png');

function renderIcon(key: keyof typeof icons) {
  return ({ focused }: { focused: boolean }) => (
    <Image
      source={icons[key]}
      className={`w-8 h-8 ${focused ? 'opacity-100' : 'opacity-70'}`}
      contentFit="contain"
      tintColor={focused ? undefined : palette.textPrimary}
    />
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    FiraCode_400Regular,
    FiraCode_500Medium,
    FiraCode_600SemiBold,
    FiraCode_700Bold,
  });

  const [splashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    if (!fontsLoaded) return;
    const defaultStyle = { fontFamily: 'FiraCode_400Regular' } as const;

    (Text as any).defaultProps = (Text as any).defaultProps || {};
    const textExisting = (Text as any).defaultProps.style;
    (Text as any).defaultProps.style = [defaultStyle, textExisting].flat().filter(Boolean);

    (TextInput as any).defaultProps = (TextInput as any).defaultProps || {};
    const inputExisting = (TextInput as any).defaultProps.style;
    (TextInput as any).defaultProps.style = [defaultStyle, inputExisting].flat().filter(Boolean);
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }


  const isWeb = Platform.OS === 'web';
  const navLinks = [
    { href: '/issuers', label: 'Issuers' },
    { href: '/leaderboard', label: 'Leaderboard' },
    { href: '/assets', label: 'Assets' },
  ];

  const { width, height } = Dimensions.get('window');
  const fallbackInsets = {
    top: Platform.OS === 'ios' ? 44 : 24,
    bottom: Platform.OS === 'ios' ? 16 : 0,
    left: 0,
    right: 0,
  } as const;
  const providerInitialMetrics = initialWindowMetrics ?? {
    frame: { x: 0, y: 0, width, height },
    insets: fallbackInsets,
  };

  return (
    <SafeAreaProvider initialMetrics={providerInitialMetrics}>
      <StatusBar style="light" backgroundColor={palette.background} translucent={false} />
      {/* Splash Overlay rendered on top of everything */}
      {splashVisible && <SplashOverlay onAnimationFinish={() => setSplashVisible(false)} />}
      
      <View className="flex-1 bg-background">
        {isWeb && (
          <SafeAreaView edges={['top']} className="bg-background">
            <View className="h-16 border-b border-boxOutline flex-row items-center justify-between px-6 md:px-10">
              <View className="flex-row gap-6 items-center">
                <Image
                  source={pauvGold}
                  className="w-[100px] h-8"
                  contentFit="contain"
                />
                {navLinks.map((item) => (
                  <Link key={item.href} href={item.href} asChild>
                    <Pressable>
                      <AppText className="text-textPrimary text-normal">{item.label}</AppText>
                    </Pressable>
                  </Link>
                ))}
              </View>
              <Link href="/account" asChild>
                <Pressable>
                  <Image
                    source={icons.account}
                    className="w-8 h-8"
                    contentFit="contain"
                  />
                </Pressable>
              </Link>
            </View>
          </SafeAreaView>
        )}

        <View className="flex-1">
          {isWeb ? (
            <Stack screenOptions={{ headerShown: false }} />
          ) : (
            // Native Tab Navigation
            <Tabs
              initialRouteName="issuers"
              screenOptions={{
                headerShown: false,
                unmountOnBlur: true,
                tabBarActiveTintColor: palette.textPrimary,
                tabBarInactiveTintColor: palette.boxOutline,
                tabBarShowLabel: false,
                tabBarStyle: {
                  backgroundColor: palette.background,
                  borderTopColor: 'transparent',
                  borderTopWidth: 0,
                  elevation: 0,
                  paddingBottom: 12,
                  paddingTop: 8,
                  height: 96,
                },
              }}
            >
              {/* Index redirects to issuers, so we can keep it hidden or just handled by router */}
              <Tabs.Screen name="index" options={{ href: null, tabBarStyle: { display: 'none' } }} />
              <Tabs.Screen name="issuer/[ticker]" options={{ href: null, tabBarStyle: { display: 'none' } }} />

              <Tabs.Screen
                name="issuers"
                options={{ title: 'Issuers', tabBarLabel: 'Issuers', tabBarIcon: renderIcon('issuers') }}
              />
              <Tabs.Screen
                name="leaderboard"
                options={{ title: 'Leaderboard', tabBarLabel: 'Leaderboard', tabBarIcon: renderIcon('leaderboard') }}
              />
              <Tabs.Screen
                name="assets"
                options={{ title: 'Assets', tabBarLabel: 'Assets', tabBarIcon: renderIcon('assets') }}
              />
              <Tabs.Screen
                name="account"
                options={{ title: 'Account', tabBarLabel: 'Account', tabBarIcon: renderIcon('account') }}
              />
            </Tabs>
          )}
        </View>
      </View>
    </SafeAreaProvider>
  );
}
