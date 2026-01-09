import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '@/ui/atoms/AppText';
import { Button } from '@/ui/atoms/Button';
import { IssuerForm } from '@/ui/molecules/IssuerForm';

type Submission = {
  ticker: string;
  fullName: string;
  email: string;
  tag: string;
};

export default function ApplicationScreen() {
  const insets = useSafeAreaInsets();
  const [lastSubmission, setLastSubmission] = useState<Submission | null>(null);

  return (
    <SafeAreaView
      className="flex-1 bg-background"
      style={{
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="flex-col gap-8 px-4 pb-12 pt-8 md:max-w-screen-xl md:self-center"
        >
          <View className="gap-4 items-center">
            <AppText className="text-textPrimary text-very-huge text-center" weight="bold">
              Request to be Issuer
            </AppText>
            <AppText className="text-boxOutline text-medium text-center md:text-medium-large">
              Have your supporters invest in you. Ten minutes to apply, completely free,
              passive income for life.
            </AppText>
          </View>

          <IssuerForm onSuccess={setLastSubmission} />

          {lastSubmission && (
            <View className="w-full max-w-xl bg-box rounded-2xl p-6 gap-4">
              <AppText className="text-textPrimary text-medium-large" weight="semibold">
                Latest submission
              </AppText>

              <View className="gap-3">
                <View className="gap-1">
                  <AppText className="text-boxOutline text-small">Desired Ticker</AppText>
                  <AppText className="text-textPrimary text-medium" weight="semibold">
                    {lastSubmission.ticker}
                  </AppText>
                </View>

                <View className="gap-1">
                  <AppText className="text-boxOutline text-small">Full Name</AppText>
                  <AppText className="text-textPrimary text-medium" weight="semibold">
                    {lastSubmission.fullName}
                  </AppText>
                </View>

                <View className="gap-1">
                  <AppText className="text-boxOutline text-small">Email</AppText>
                  <AppText className="text-textPrimary text-medium" weight="semibold">
                    {lastSubmission.email}
                  </AppText>
                </View>

                <View className="gap-1">
                  <AppText className="text-boxOutline text-small">Tag</AppText>
                  <AppText className="text-textPrimary text-medium" weight="semibold">
                    {lastSubmission.tag}
                  </AppText>
                </View>
              </View>

              <Button
                label="Submit another"
                variant="secondary"
                onPress={() => setLastSubmission(null)}
                className="w-full md:w-auto hover:opacity-95 active:opacity-90"
              />
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
