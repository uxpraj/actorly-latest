import { router } from 'expo-router';
import { useEffect } from 'react';
import { Image, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SplashScreen() {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(onboarding)/slides');
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View
      className="flex-1 items-center justify-center bg-primary-high"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <Image
        source={require('@/assets/white-logo.png')}
        style={{ width: 240, height: 80 }}
        resizeMode="contain"
      />
    </View>
  );
}
