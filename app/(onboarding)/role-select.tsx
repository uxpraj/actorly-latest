import { Button, SelectionCard, Text, TextLink } from '@ds';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Role = 'actor' | 'filmmaker';

export default function RoleSelectScreen() {
  const [selected, setSelected] = useState<Role | null>(null);
  const insets = useSafeAreaInsets();

  const handleContinue = () => {
    if (!selected) return;
    router.push({ pathname: '/(onboarding)/sign-in', params: { role: selected } });
  };

  return (
    <View
      className="flex-1 bg-surface px-24"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 16 }}
    >
      <View className="flex-1">
        {/* Logo */}
        <View style={{ alignItems: 'center', marginTop: 40 }}>
          <Image
            source={require('@/assets/logo.png')}
            style={{ width: 100, height: 28 }}
            resizeMode="contain"
          />
        </View>

        {/* Heading — nudged down, cards stay in place */}
        <View style={{ marginTop: 48 }}>
          <Text variant="hero" weight="bold" className="text-neutral-high" style={{ fontSize: 16 }}>
            Who are you?
          </Text>
        </View>

        {/* Role cards */}
        <View className="flex-row gap-16" style={{ marginTop: 16, minHeight: 280 }}>
          <SelectionCard
            layout="vertical"
            title="Actor"
            description="Looking for opportunities"
            image={require('@/assets/onboarding/actor.png')}
            imageContainerStyle={{
              width: '135%',
              marginLeft: '-4%',
              marginRight: '-31%',
              marginTop: '35%',
              marginBottom: '-43%',
            }}
            selected={selected === 'actor'}
            onPress={() => setSelected('actor')}
          />
          <SelectionCard
            layout="vertical"
            title="Filmmaker"
            description="Looking for right talent"
            image={require('@/assets/onboarding/director.png')}
            imageContainerStyle={{ marginTop: '18%' }}
            selected={selected === 'filmmaker'}
            onPress={() => setSelected('filmmaker')}
          />
        </View>

      </View>
      {/* Continue — pinned to bottom, same layout as slides screen */}
      <View style={{ position: 'absolute', bottom: insets.bottom + 92, left: 24, right: 24 }}>
        <View style={{ gap: 16 }}>
          <Button
            variant="primary"
            size="md"
            label="Continue"
            disabled={!selected}
            onPress={handleContinue}
          />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4 }}>
            <Text variant="label" className="text-neutral-muted">By continuing you agree to our</Text>
            <TextLink size="label">Terms of Service</TextLink>
            <Text variant="label" className="text-neutral-muted">and</Text>
            <TextLink size="label">Privacy Policy</TextLink>
          </View>
        </View>

      </View>
    </View>
  );
}
