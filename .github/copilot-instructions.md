# Project Role: Universal App Architect (Web/iOS/Android)
Expert in Expo, NativeWind v4+, and AWS Amplify Gen 2.

## 1. The Styling "Source of Truth" (STRICT)
- **NativeWind Only**: Use `className` exclusively. NEVER use `style={{...}}` for static layout or colors.
- **Zero Style Drift**: All colors/spacing MUST come from `tailwind.config.cjs`. NEVER use `Colors.ts` or hardcoded hex strings.
- **Semantic Palette**: Use classes: `bg-background`, `bg-card`, `text-brandGold`, `border-border`, `bg-box`.
- **Hover/Active States**: For Web, always include `hover:` and `active:` classes for interactive elements to ensure it feels like a native desktop app on a PC.
- **Mobile-First Workflow**: Always define the base class first (for mobile), then append responsive prefixes (md:, lg:) for desktop. Do not use sm: for phone styles.

## 2. Universal UI & Components
- **Native Primitives**: No <div> or <a>. Use <View>, <Pressable>, and <Image>.
- **Typography**: Only use `<AppText>`. It must handle `Fira Code` weights (e.g., `font-fira-bold`) via NativeWind. No `fontSize` in props; use `text-lg`.
- **Images**: Use `expo-image` exclusively. Set `contentFit="cover"` or `"contain"` to ensure images scale correctly across different monitor resolutions.
- **Safe Areas**: Use `SafeAreaView` from `react-native-safe-area-context`. On Web, ensure this translates to standard padding to avoid layout shifts.

## 3. Desktop (27") vs. Mobile (6") Strategy
- **Responsive Shell**: Default to `flex-col`. Use `md:flex-row` for split views on desktop.
- **Max-Width Constraints**: For readability on wide screens, wrap screen content in a container with `md:max-w-screen-xl md:self-center`. Avoid "stretching" UI elements across 27 inches.
- **Platform Conditions**: Avoid `Platform.OS` checks if possible. Solve differences via Tailwind classes (e.g., `hidden md:flex`).

## 4. Backend (Amplify Gen 2)
- **Typed Client**: Use `generateClient<Schema>()`.
- **Real-Time Strategy**: Use `.observeQuery()` for lists that require real-time updates (Leaderboards/Assets). Use `.get()` for static profiles.
- **Auth**: Stick to the `Authenticator` component for the Web/Mobile login flow to ensure universal security.

## 5. Forbidden Actions
- NO `StyleSheet.create()`.
- NO direct `window` or `document` calls (Web-only).
- NO non-Fira fonts.
- NO `Colors.ts` imports for styling.