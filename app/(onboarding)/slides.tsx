import { Button, PagerDots, Text } from '@ds';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Dimensions, FlatList, Image, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IllustrationActor } from '@/components/svgs/IllustrationActor';
import { IllustrationFilmmaker } from '@/components/svgs/IllustrationFilmmaker';
import { IllustrationProfile } from '@/components/svgs/IllustrationProfile';

const { width } = Dimensions.get('window');

const slides = [
  {
    key: 'actor',
    illustration: <IllustrationActor size={160} />,
    headline: 'For actors looking for their\nbig break',
    subtext: 'Showcase your talent to casting directors and filmmakers across India.',
  },
  {
    key: 'filmmaker',
    illustration: <IllustrationFilmmaker size={160} />,
    headline: 'For filmmakers finding\nfresh talent',
    subtext: 'Search and discover actors by language, look, and experience — in seconds.',
  },
  {
    key: 'profile',
    illustration: <IllustrationProfile size={160} />,
    headline: 'Your profile, your reel,\nyour chance',
    subtext: 'Build your lookbook, add your reel, and let opportunities come to you.',
  },
];

export default function SlidesScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const insets = useSafeAreaInsets();

  const goNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    }
  };

  const handleGetStarted = () => router.push('/(onboarding)/role-select');
  const handleSkip = () => router.push('/(onboarding)/role-select');

  const isLast = currentIndex === slides.length - 1;

  return (
    <View
      className="flex-1 bg-surface"
      style={{ paddingTop: insets.top }}
    >
      {/* Logo — centered, nudged down */}
      <View style={{ alignItems: 'center', marginTop: 40 }}>
        <Image
          source={require('@/assets/logo.png')}
          style={{ width: 100, height: 28 }}
          resizeMode="contain"
        />
      </View>

      {/* Spacer — pushes content down */}
      <View style={{ flex: 0.15 }} />

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        style={{ flexGrow: 0 }}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(idx);
        }}
        renderItem={({ item }) => (
          <View style={{ width }} className="items-center px-32 gap-32">
            <View className="items-center">{item.illustration}</View>
            <View className="items-center gap-12">
              <Text variant="headline" weight="bold" className="text-[20px] text-neutral-high text-center">
                {item.headline}
              </Text>
              <Text variant="body" className="text-neutral-subtle text-center">
                {item.subtext}
              </Text>
            </View>
          </View>
        )}
      />

      {/* DS PagerDots */}
      <View className="items-center py-16">
        <PagerDots count={slides.length} activeIndex={currentIndex} />
      </View>

      {/* Buttons + copyright — pinned to bottom */}
      <View style={{ position: 'absolute', bottom: insets.bottom + 8, left: 24, right: 24, gap: 40 }}>
        <View style={{ gap: 24 }}>
          {isLast ? (
            <Button variant="primary" size="md" label="Get Started" onPress={handleGetStarted} />
          ) : (
            <Button variant="primary" size="md" label="Next" onPress={goNext} />
          )}
          <TouchableOpacity
            onPress={handleSkip}
            disabled={isLast}
            activeOpacity={0.7}
            style={{
              borderWidth:     1,
              borderColor:     '#D1D5DB',
              borderRadius:    12,
              paddingVertical: 12,
              alignItems:      'center',
              opacity:         isLast ? 0.4 : 1,
            }}
          >
            <Text variant="body" weight="medium" className="text-neutral-subtle">
              Skip Introduction
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ alignItems: 'center' }}>
          <Text variant="caption" className="text-neutral-disabled">
            © 2025 Actorly. All rights reserved.
          </Text>
        </View>
      </View>
    </View>
  );
}
