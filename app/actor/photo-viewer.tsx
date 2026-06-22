import { Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { X } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Dimensions, FlatList, Image, NativeScrollEvent, NativeSyntheticEvent,
  TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockActor } from '@/data/mock';

const { width: SCREEN_W } = Dimensions.get('window');

export default function PhotoViewer() {
  const insets  = useSafeAreaInsets();
  const params  = useLocalSearchParams<{ index?: string }>();
  const photos  = mockActor.photos.filter(Boolean) as string[];
  const initial = Math.min(parseInt(params.index ?? '0', 10), photos.length - 1);

  const [current, setCurrent] = useState(initial);
  const listRef = useRef<FlatList>(null);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_W);
    setCurrent(idx);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['shadow'] }}>
      {/* Top bar */}
      <View
        style={{
          position:          'absolute',
          top:               insets.top + 8,
          left:              0,
          right:             0,
          paddingHorizontal: 16,
          flexDirection:     'row',
          justifyContent:    'space-between',
          alignItems:        'center',
          zIndex:            10,
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={12}
          style={{
            width:           40,
            height:          40,
            borderRadius:    1000,
            backgroundColor: 'rgba(255,255,255,0.15)',
            alignItems:      'center',
            justifyContent:  'center',
          }}
        >
          <X size={22} color={colorTokens['surface']} strokeWidth={2} />
        </TouchableOpacity>

        <View
          style={{
            paddingHorizontal: 12,
            paddingVertical:   6,
            borderRadius:      1000,
            backgroundColor:   'rgba(255,255,255,0.15)',
          }}
        >
          <Text variant="label" weight="medium" style={{ color: colorTokens['surface'] }}>
            {current + 1} of {photos.length}
          </Text>
        </View>
      </View>

      {/* Photo carousel */}
      <FlatList
        ref={listRef}
        data={photos}
        keyExtractor={(_, i) => String(i)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        initialScrollIndex={initial}
        getItemLayout={(_, i) => ({ length: SCREEN_W, offset: SCREEN_W * i, index: i })}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View
            style={{
              width:          SCREEN_W,
              flex:           1,
              alignItems:     'center',
              justifyContent: 'center',
            }}
          >
            <Image
              source={{ uri: item }}
              style={{ width: SCREEN_W, height: '100%' }}
              resizeMode="contain"
            />
          </View>
        )}
      />

      {/* Dot indicators */}
      {photos.length > 1 && (
        <View
          style={{
            position:       'absolute',
            bottom:         insets.bottom + 20,
            left:           0,
            right:          0,
            flexDirection:  'row',
            justifyContent: 'center',
            gap:            6,
          }}
        >
          {photos.map((_, i) => (
            <View
              key={i}
              style={{
                width:         i === current ? 20 : 6,
                height:        6,
                borderRadius:  3,
                backgroundColor: i === current
                  ? colorTokens['surface']
                  : 'rgba(255,255,255,0.4)',
              }}
            />
          ))}
        </View>
      )}
    </View>
  );
}
