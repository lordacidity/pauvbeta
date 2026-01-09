import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, TextInput, View, Keyboard } from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { IssuerCard } from '@/ui/molecules/IssuerCard';
import { TagCard } from '@/ui/molecules/TagCard';
import { AppText } from '@/ui/atoms/AppText';
import { deriveChangePercent, formatChange, formatPrice, getIssuerImageSource, loadIssuers, type IssuerRecord } from '@/lib/issuers';

const pauvBlack = require('../assets/pauv_logo_black.png');
const filters = ['Biggest Names', 'Trending', 'Newest', 'Alphabetical'];
const tags = ['Singer', 'Actor', 'Athlete', 'Influencer', 'Streamer'];

function sortIssuers(list: IssuerRecord[], filter: string) {
  const sorted = [...list];

  switch (filter) {
    case 'Alphabetical':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'Trending':
      return sorted.sort(
        (a, b) => deriveChangePercent(b.ticker) - deriveChangePercent(a.ticker),
      );
    case 'Newest':
      return sorted.sort((a, b) => b.imageNumber - a.imageNumber);
    default:
      return sorted;
  }
}

export default function IssuersScreen() {
  const scrollRef = useRef<ScrollView | null>(null);
  const searchInputRef = useRef<TextInput | null>(null);
  useFocusEffect(
    useCallback(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }, []),
  );

  const [selectedFilter, setSelectedFilter] = useState<string>(filters[0]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [issuers, setIssuers] = useState<IssuerRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    loadIssuers()
      .then((loaded) => {
        if (isMounted) {
          setIssuers(loaded);
        }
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

  const sortedIssuers = useMemo(
    () => sortIssuers(issuers, selectedFilter),
    [issuers, selectedFilter],
  );

  const filteredIssuers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    
    // First apply tag filter if present
    let result = sortedIssuers;
    if (selectedTag) {
      result = result.filter((issuer) => issuer.tag === selectedTag);
    }

    if (!query) {
      return result;
    }

    return result.filter((issuer) => {
      return (
        issuer.name.toLowerCase().includes(query) ||
        issuer.ticker.toLowerCase().includes(query) ||
        issuer.tag.toLowerCase().includes(query) ||
        issuer.headline.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, sortedIssuers, selectedTag]);

  const hasSearchQuery = searchQuery.trim().length > 0;

  const handleClearSearch = useCallback(() => {
    searchInputRef.current?.clear();
    searchInputRef.current?.blur();
    setSearchQuery('');
    Keyboard.dismiss();
  }, []);

  const getTagStats = (tagName: string) => {
    const count = issuers.filter(i => i.tag === tagName).length;
    // Mock market cap for now, or calculate based on price * arbitrary supply
    const cap = (count * 1.5).toFixed(2); 
    return { count, cap: `$${cap}M` };
  };

  const handleTagPress = (tag: string) => {
    if (selectedTag === tag) {
      setSelectedTag(null);
    } else {
      setSelectedTag(tag);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'left', 'right']}>
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerClassName="flex-col gap-2 p-4 pb-6"
      >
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
              {tags.map((tag) => {
                const stats = getTagStats(tag);
                return (
                  <View key={tag} className="flex-row">
                    <TagCard
                      name={tag}
                      issuerCount={stats.count}
                      marketCap={stats.cap}
                      isActive={selectedTag === tag}
                      onPress={() => handleTagPress(tag)}
                      className="shrink-0 min-w-[160px] px-2"
                    />
                    <View className="w-[1px] h-full bg-boxOutline mx-2" />
                  </View>
                );
              })}
            </ScrollView>

            <View className="hidden md:flex flex-col p-2">
              {tags.map((tag, index) => {
                const stats = getTagStats(tag);
                return (
                  <View key={tag} className="flex-col">
                    <TagCard
                      name={tag}
                      issuerCount={stats.count}
                      marketCap={stats.cap}
                      isActive={selectedTag === tag}
                      onPress={() => handleTagPress(tag)}
                    />
                    {index < tags.length - 1 && (
                      <View className="w-full h-[1px] bg-boxOutline my-2" />
                    )}
                  </View>
                );
              })}
            </View>
          </View>

          <View className="flex-1 md:flex-[0.8] flex-col gap-2">
            <View className="w-full flex-col gap-2">
              <View className="h-12 flex-row items-center rounded-xl px-4 bg-background border border-border">
                {hasSearchQuery ? (
                  <Pressable
                    onPress={handleClearSearch}
                    className="mr-2 p-1 hover:opacity-90 active:opacity-80"
                  >
                    <AppText className="text-textMuted text-large">←</AppText>
                  </Pressable>
                ) : (
                  <View className="mr-2 p-1">
                    <AppText className="text-textMuted text-large">⌕</AppText>
                  </View>
                )}
                <TextInput
                  placeholder="Search issuers"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoCapitalize="none"
                  ref={searchInputRef}
                  className="flex-1 h-full text-small-medium text-textPrimary placeholder:text-boxOutline font-fira-semibold"
                />
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="flex-row gap-2"
              >
                {filters.map((filter) => (
                  <Pressable
                    key={filter}
                    onPress={() => setSelectedFilter(filter)}
                    className={`px-3 py-1.5 rounded-lg ${selectedFilter === filter ? 'bg-textPrimary' : 'bg-transparent'} hover:bg-box active:opacity-70`}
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
              {isLoading && (
                <AppText className="text-textMuted text-small-medium">Loading issuers...</AppText>
              )}

              {!isLoading && filteredIssuers.length === 0 && (
                <AppText className="text-textMuted text-small-medium">No issuers match your search yet.</AppText>
              )}

              {filteredIssuers.map((issuer) => {
                const changeValue = deriveChangePercent(issuer.ticker);
                const changeLabel = formatChange(changeValue);
                const imageSource = getIssuerImageSource(issuer.imageNumber);

                return (
                  <View
                    key={issuer.ticker}
                    className="w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]"
                  >
                    <IssuerCard
                      name={issuer.name}
                      ticker={issuer.ticker}
                      price={formatPrice(issuer.price)}
                      change={changeLabel}
                      tag={issuer.tag}
                      imageSource={imageSource}
                    />
                  </View>
                );
              })}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
