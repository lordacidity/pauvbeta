import { useRef, useState } from 'react';
import { Keyboard, TextInput, TouchableWithoutFeedback, View } from 'react-native';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '@/amplify/data/resource';
import { AppText } from '@/ui/atoms/AppText';
import { Button } from '@/ui/atoms/Button';
import { Input } from '@/ui/atoms/Input';

const client = generateClient<Schema>();

type FormValues = {
  ticker: string;
  fullName: string;
  email: string;
  tag: string;
};

type IssuerFormProps = {
  onSuccess?: (payload: FormValues) => void;
};

const isValidEmail = (value: string) => /\S+@\S+\.\S+/.test(value.trim());

export function IssuerForm({ onSuccess }: IssuerFormProps) {
  const [values, setValues] = useState<FormValues>({ ticker: '', fullName: '', email: '', tag: '' });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fullNameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const tagRef = useRef<TextInput>(null);

  const updateField = (key: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setSent(false);
  };

  const handleSubmit = async () => {
    const ticker = values.ticker.trim();
    const fullName = values.fullName.trim();
    const email = values.email.trim();
    const tag = values.tag.trim();

    if (!ticker || !fullName || !email || !tag || !isValidEmail(email) || submitting) {
      return;
    }

    if (!client.mutations?.sendIssuerForm) {
      setError('Issuer submissions are temporarily unavailable. Please try again soon.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const { data, errors } = await client.mutations.sendIssuerForm({
        ticker,
        fullName,
        email,
        tag,
      });

      if (errors?.length || !data?.success) {
        throw new Error(errors?.[0]?.message ?? 'Unable to send issuer form.');
      }

      setSent(true);
      onSuccess?.({ ticker, fullName, email, tag });
    } catch (err) {
      console.error('Issuer form submission failed', err);
      setError('We could not send your request right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const dismissKeyboard = () => Keyboard.dismiss();

  const isValid = Boolean(
    values.ticker.trim() &&
      values.fullName.trim() &&
      values.email.trim() &&
      values.tag.trim() &&
      isValidEmail(values.email),
  );

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard} accessible={false}>
      <View className="w-full max-w-xl bg-box rounded-2xl p-6 gap-5 shadow-sm">
        <View className="gap-1">
          <AppText className="text-textPrimary text-medium" weight="semibold">
            Desired Ticker
          </AppText>
          <Input
            placeholder="e.g., JOHN"
            value={values.ticker}
            onChangeText={(text) => updateField('ticker', text.toUpperCase())}
            returnKeyType="next"
            autoCapitalize="characters"
            onSubmitEditing={() => fullNameRef.current?.focus()}
          />
          <AppText className="text-boxOutline text-small">
            Your unique trading symbol (2-6 characters).
          </AppText>
        </View>

        <View className="gap-1">
          <AppText className="text-textPrimary text-medium" weight="semibold">
            Full Name
          </AppText>
          <Input
            ref={fullNameRef}
            placeholder="John Doe"
            value={values.fullName}
            onChangeText={(text) => updateField('fullName', text)}
            returnKeyType="next"
            autoCapitalize="words"
            onSubmitEditing={() => emailRef.current?.focus()}
          />
        </View>

        <View className="gap-1">
          <AppText className="text-textPrimary text-medium" weight="semibold">
            Email
          </AppText>
          <Input
            ref={emailRef}
            placeholder="you@example.com"
            value={values.email}
            onChangeText={(text) => updateField('email', text)}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => tagRef.current?.focus()}
          />
          <AppText className="text-boxOutline text-small">
            We will confirm ownership of this inbox.
          </AppText>
        </View>

        <View className="gap-1">
          <AppText className="text-textPrimary text-medium" weight="semibold">
            Tag
          </AppText>
          <Input
            ref={tagRef}
            placeholder="e.g., Artist, Athlete, Creator"
            value={values.tag}
            onChangeText={(text) => updateField('tag', text)}
            returnKeyType="done"
            autoCapitalize="words"
          />
          <AppText className="text-boxOutline text-small">
            A short descriptor of your profession or category.
          </AppText>
        </View>

        {sent && (
          <View className="rounded-xl bg-boxLight border border-boxOutline p-4 gap-1">
            <AppText className="text-logoAccent text-medium" weight="semibold">
              Success
            </AppText>
            <AppText className="text-textPrimary text-small">
              We received your request. Expect a reply within 2-3 business days.
            </AppText>
          </View>
        )}

        {error && (
          <AppText className="text-brandGold text-small" weight="semibold">
            {error}
          </AppText>
        )}

        <Button
          label={submitting ? 'Submitting...' : 'Submit application'}
          onPress={handleSubmit}
          disabled={!isValid || submitting}
          className="w-full md:w-auto hover:opacity-95 active:opacity-90"
        />
      </View>
    </TouchableWithoutFeedback>
  );
}
