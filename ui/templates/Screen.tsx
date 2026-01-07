import type { ReactNode, RefObject } from 'react';
import { ScrollView, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets, Edge } from 'react-native-safe-area-context';

export type ScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  className?: string;
  contentClassName?: string;
  backgroundClassName?: string;
  edges?: Edge[];
  stickyHeaderIndices?: number[];
  scrollRef?: RefObject<ScrollView>;
};

const defaultPadding = 'px-6 pb-8 pt-2';
const defaultBackground = 'bg-background';

export function Screen({
  children,
  scroll = false,
  className,
  contentClassName,
  backgroundClassName,
  edges,
  stickyHeaderIndices,
  scrollRef,
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  
  const safeAreaStyle: ViewStyle = {
    paddingTop: edges?.includes('top') || !edges ? insets.top : 0,
    paddingBottom: edges?.includes('bottom') || !edges ? insets.bottom : 0,
    paddingLeft: edges?.includes('left') || !edges ? insets.left : 0,
    paddingRight: edges?.includes('right') || !edges ? insets.right : 0,
  };

  const safeAreaClass = `flex-1 ${backgroundClassName ?? defaultBackground} ${className ?? ''}`.trim();
  const contentClass = `${defaultPadding} ${contentClassName ?? ''}`.trim();

  if (scroll) {
    return (
      <View style={safeAreaStyle} className={safeAreaClass}>
        <ScrollView
          ref={scrollRef}
          className="flex-1"
          contentContainerClassName={contentClass}
          stickyHeaderIndices={stickyHeaderIndices}
        >
          {children}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={safeAreaStyle} className={safeAreaClass}>
      <View className={`flex-1 ${contentClass}`}>{children}</View>
    </View>
  );
}
