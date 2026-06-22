import { Button, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { router } from 'expo-router';
import { Image, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function FilmmakerOnboarding() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex:            1,
        backgroundColor: colorTokens['surface'],
        paddingTop:      insets.top + 80,
        paddingBottom:   insets.bottom + 16,
        paddingHorizontal: 24,
      }}
    >
      <View style={{ flex: 1, gap: 16 }}>
        <Image
          source={require('@/assets/logo.png')}
          style={{ width: 48, height: 48, resizeMode: 'contain' }}
        />
        <View style={{ gap: 8 }}>
          <Text variant="hero" weight="bold" className="text-[28px] text-neutral-high">
            Welcome to{'\n'}Actorly
          </Text>
          <Text variant="body" className="text-neutral-subtle">
            Find the right talent for your productions. Build your casting pipeline in minutes.
          </Text>
        </View>

        <View style={{ flex: 1 }} />

        <Button
          variant="primary"
          size="md"
          label="Get Started"
          onPress={() => router.replace('/filmmaker/(tabs)')}
        />
      </View>
    </View>
  );
}
