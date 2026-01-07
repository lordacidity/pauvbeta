import { useCallback, useRef, useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { IssuerCard, TagCard } from '@/ui/molecules';
import { AppText } from '@/ui/atoms';

const pauvBlack = require('../assets/pauv_logo_black.png');

export default function IssuersScreen() {
  const scrollRef = useRef<ScrollView | null>(null);
  useFocusEffect(
    useCallback(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }, []),
  );
  const [selectedFilter, setSelectedFilter] = useState('Biggest Names');
  const filters = ['Biggest Names', 'Trending', 'Newest', 'Alphabetical'];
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
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerClassName="flex-col gap-2 p-4"
      >
        {/* Header Section */}
        <View className="w-full h-32 bg-logoAccent rounded-lg justify-center px-3" accessibilityRole="header">
          <View className="flex-col items-start gap-1">
            <Image
              source={pauvBlack}
              className="w-[200px] h-[50px]"
              contentFit="contain"
            />
            <AppText
              weight="semibold"
              className="text-medium text-bgMain"
            >
              Invest in People.
            </AppText>
          </View>
        </View>
        <View className="flex-1 flex-col md:flex-row gap-2">
          <View className="w-full md:w-auto md:h-auto md:flex-[0.2] rounded-xl overflow-hidden bg-box border border-border">
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              className="md:hidden"
              contentContainerClassName="flex-row p-2 gap-2"
            >
              <TagCard name="Music" issuerCount={61} marketCap="$99.41M" className="shrink-0 min-w-[160px] px-2" />
              <View className="w-[1px] h-full bg-boxOutline" />
              <TagCard name="Sports" issuerCount={45} marketCap="$87.23M" className="shrink-0 min-w-[160px] px-2" />
              <View className="w-[1px] h-full bg-boxOutline" />
              <TagCard name="Gaming" issuerCount={38} marketCap="$65.89M" className="shrink-0 min-w-[160px] px-2" />
              <View className="w-[1px] h-full bg-boxOutline" />
              <TagCard name="Technology" issuerCount={52} marketCap="$78.65M" className="shrink-0 min-w-[180px] px-2" />
              <View className="w-[1px] h-full bg-boxOutline" />
              <TagCard name="Entertainment" issuerCount={29} marketCap="$54.32M" className="shrink-0 min-w-[190px] px-2" />
              <View className="w-[1px] h-full bg-boxOutline" />
              <TagCard name="Art" issuerCount={33} marketCap="$42.19M" className="shrink-0 min-w-[140px] px-2" />
            </ScrollView>
            <View className="hidden md:flex flex-col p-2">
            <TagCard name="Music" issuerCount={61} marketCap="$99.41M" />
            <View className="w-full h-[1px] bg-boxOutline" />
            <TagCard name="Sports" issuerCount={45} marketCap="$87.23M" />
            <View className="w-full h-[1px] bg-boxOutline" />
            <TagCard name="Gaming" issuerCount={38} marketCap="$65.89M" />
            <View className="w-full h-[1px] bg-boxOutline" />
            <TagCard name="Technology" issuerCount={52} marketCap="$78.65M" />
            <View className="w-full h-[1px] bg-boxOutline" />
            <TagCard name="Entertainment" issuerCount={29} marketCap="$54.32M" />
            <View className="w-full h-[1px] bg-boxOutline" />
            <TagCard name="Art" issuerCount={33} marketCap="$42.19M" />
            </View>
          </View>
          <View className="flex-1 md:flex-[0.8] flex-col gap-2">
            {/* Navigation Box */}
            <View className="w-full flex-col gap-2">
              <TextInput
                placeholder="Search issuers"
                className="h-12 rounded-xl px-4 text-small-medium text-textPrimary bg-background border border-border placeholder:text-boxOutline font-fira-semibold"
              />
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="flex-row gap-2"
              >
                {filters.map((filter) => (
                  <Pressable
                    key={filter}
                    onPress={() => setSelectedFilter(filter)}
                    className={`px-3 py-1.5 rounded-lg ${selectedFilter === filter ? 'bg-textPrimary' : 'bg-transparent'}`}
                  >
                    <AppText
                      weight="semibold"
                      className={`text-small-medium ${selectedFilter === filter ? 'text-bgMain' : 'text-textMuted'}`}
                    >
                      {filter}
                    </AppText>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
            
            <View className="flex-1 flex-col md:flex-row md:flex-wrap gap-2">
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Jason Detimore"
                  ticker="KPTICK41"
                  price="$43.12"
                  change="+4.17%"
                  tag="HS Football"
                  imageUrl="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Sarah Mitchell"
                  ticker="SMITCH22"
                  price="$38.45"
                  change="+2.8%"
                  tag="Basketball"
                  imageUrl="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Marcus Chen"
                  ticker="MCHEN88"
                  price="$51.20"
                  change="-1.5%"
                  tag="Track & Field"
                  imageUrl="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Emily Rodriguez"
                  ticker="EROD15"
                  price="$29.87"
                  change="+6.3%"
                  tag="Soccer"
                  imageUrl="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="David Thompson"
                  ticker="DTHOM99"
                  price="$47.65"
                  change="-2.1%"
                  tag="Baseball"
                  imageUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Alicia Washington"
                  ticker="AWASH33"
                  price="$55.90"
                  change="+3.4%"
                  tag="Tennis"
                  imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Diego Alvarez"
                  ticker="DALV12"
                  price="$41.05"
                  change="+1.2%"
                  tag="Soccer"
                  imageUrl="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Hannah Lee"
                  ticker="HLEE07"
                  price="$36.78"
                  change="-0.9%"
                  tag="Swimming"
                  imageUrl="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Omar Rahman"
                  ticker="ORAH21"
                  price="$58.92"
                  change="+3.9%"
                  tag="Esports"
                  imageUrl="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Priya Nair"
                  ticker="PNAIR3"
                  price="$33.14"
                  change="+0.4%"
                  tag="Cricket"
                  imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
              <View className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]">
                <IssuerCard
                  name="Maya Carter"
                  ticker="MCART8"
                  price="$47.33"
                  change="-2.6%"
                  tag="Dance"
                  imageUrl="https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
