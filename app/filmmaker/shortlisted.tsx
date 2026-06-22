import { ActorCard, EmptyState, Header, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { Heart } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockActorProfiles } from '@/data/mock';

export default function ShortlistedTalent() {
  const insets = useSafeAreaInsets();
  const [actors, setActors] = useState(mockActorProfiles.filter((a) => a.isShortlisted));

  const removeActor = (id: string) => {
    Alert.alert('Remove from shortlist?', 'You can re-add them from search anytime.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => setActors((prev) => prev.filter((a) => a.id !== id)),
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface-subtle'], paddingTop: insets.top }}>
      <Header title="Shortlisted Talent" onBack={() => router.back()} />

      <FlatList
        data={actors}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ padding: 16, gap: 10, flexGrow: 1 }}
        columnWrapperStyle={{ gap: 10 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          actors.length > 0 ? (
            <Text
              variant="label"
              className="text-neutral-muted"
              style={{ marginBottom: 4 }}
            >
              {actors.length} actor{actors.length !== 1 ? 's' : ''} shortlisted · long-press to remove
            </Text>
          ) : null
        }
        ListEmptyComponent={
          <EmptyState
            title="No shortlisted actors"
            description="Tap the heart on any actor's card to shortlist them."
            icon={Heart}
            action={{ label: 'Browse Talent', onPress: () => router.push('/filmmaker/search') }}
          />
        }
        renderItem={({ item }) => (
          <ActorCard
            name={item.name}
            screenAge={item.screenAge}
            location={item.location}
            languages={item.languages}
            imageUri={item.imageUri}
            isShortlisted
            onPress={() => router.push(`/filmmaker/actor/${item.id}` as any)}
            onShortlistToggle={() => removeActor(item.id)}
          />
        )}
      />
    </View>
  );
}
