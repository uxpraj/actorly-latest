import { Button, Text, TextField, TextLink } from '@ds';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GoogleIcon } from '@/components/svgs/GoogleIcon';
import { IllustrationClapboard } from '@/components/svgs/IllustrationClapboard';

export default function SignInScreen() {
  const insets = useSafeAreaInsets();
  const { role } = useLocalSearchParams<{ role?: string }>();
  const [screenName, setScreenName] = useState('');

  const handleGoogleSignIn = () => {
    if (role === 'filmmaker') {
      router.replace('/filmmaker/onboarding');
    } else {
      router.replace('/actor/(tabs)');
    }
  };

  return (
    <View
      className="flex-1 bg-surface px-24"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 16 }}
    >
      {/* Logo */}
      <View style={{ alignItems: 'center', marginTop: 40 }}>
        <Image
          source={require('@/assets/logo.png')}
          style={{ width: 100, height: 28 }}
          resizeMode="contain"
        />
      </View>

      {/* Input + button — in flow, below logo */}
      <View style={{ marginTop: 40, gap: 40 }}>
        {/* Heading */}
        <Text variant="hero" weight="bold" className="text-[28px] text-neutral-high text-center">
          Welcome to{'\n'}Actorly
        </Text>

        <View style={{ gap: 12 }}>
          <Text variant="body" className="text-neutral-high">
            What would be your screen name?
          </Text>
          <TextField
            placeholder="Arjun K"
            value={screenName}
            onChangeText={setScreenName}
            hint="Your screen name can be changed anytime."
            autoCapitalize="words"
          />
        </View>

        <View style={{ gap: 16 }}>
          <Button
            variant="outline"
            size="md"
            label="Continue with Google"
            icon={<GoogleIcon size={20} />}
            iconPosition="left"
            onPress={handleGoogleSignIn}
          />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4 }}>
            <Text variant="label" className="text-neutral-muted">By signing in you agree to our</Text>
            <TextLink size="label">Terms of Service</TextLink>
            <Text variant="label" className="text-neutral-muted">and</Text>
            <TextLink size="label">Privacy Policy</TextLink>
          </View>
        </View>
      </View>

      {/* Illustration — fills remaining space below */}
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <IllustrationClapboard size={130} />
      </View>
    </View>
  );
}
