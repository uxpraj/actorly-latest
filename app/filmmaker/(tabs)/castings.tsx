import { CastingManagementCard, EmptyState, Header, SegmentedControl } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { Briefcase } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockMycastings } from '@/data/mock';

export default function FilmmakerCastings() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState('active');

  const list = mockMycastings.filter((c) => c.status === tab);

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'], paddingTop: insets.top }}>
      <Header
        title="My Castings"
        onNotification={() => router.push('/filmmaker/(tabs)/notifications')}
      />

      <View
        style={{
          paddingHorizontal: 16,
          paddingTop:        12,
          paddingBottom:     12,
          backgroundColor:   colorTokens['surface'],
          gap:               12,
        }}
      >
        <SegmentedControl
          options={[
            { label: 'Active', value: 'active' },
            { label: 'Closed', value: 'closed' },
          ]}
          value={tab}
          onChange={setTab}
        />
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12, flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            title={tab === 'active' ? 'No active castings' : 'No closed castings'}
            description={
              tab === 'active'
                ? 'Post your first casting call to start receiving applications.'
                : 'Closed castings will appear here.'
            }
            icon={Briefcase}
            action={
              tab === 'active'
                ? { label: 'Post a Casting', onPress: () => router.push('/filmmaker/post-casting') }
                : undefined
            }
          />
        }
        renderItem={({ item }) => (
          <View style={{
            borderRadius:      20,
            borderWidth:       1,
            borderColor:       '#E5E7EB',
            overflow:          'hidden',
            paddingHorizontal: 16,
            paddingVertical:   12,
          }}>
            <CastingManagementCard
              title={item.title}
              productionType={item.productionType}
              postedDate={item.postedDate}
              deadline={item.deadline}
              applicationsCount={item.applicationsCount}
              status={item.status}
              onPress={() => router.push(`/filmmaker/casting/${item.id}` as any)}
              onEdit={() => router.push({ pathname: '/filmmaker/post-casting', params: { editId: item.id } } as any)}
              onClose={() => {}}
              onRepost={() => {}}
            />
          </View>
        )}
      />
    </View>
  );
}
