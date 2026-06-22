import { ApplicantCard, EmptyState, Header, SegmentedControl, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { Users } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockApplicants, mockMycastings } from '@/data/mock';

const SEGMENTS = [
  { label: 'All',         value: 'all' },
  { label: 'Shortlisted', value: 'Shortlisted' },
  { label: 'Pending',     value: 'pending' },
  { label: 'Rejected',    value: 'Rejected' },
];

export default function CastingApplicants() {
  const insets = useSafeAreaInsets();
  const { id }    = useLocalSearchParams<{ id: string }>();
  const casting   = mockMycastings.find((c) => c.id === id) ?? mockMycastings[0];

  const [segment,    setSegment]    = useState('all');
  const [applicants, setApplicants] = useState(mockApplicants);

  const displayed = applicants.filter((a) => {
    if (segment === 'all')         return true;
    if (segment === 'Shortlisted') return a.status === 'Shortlisted';
    if (segment === 'Rejected')    return a.status === 'Rejected';
    if (segment === 'pending')     return a.status === 'Applied' || a.status === 'Viewed';
    return true;
  });

  const updateStatus = (appId: string, newStatus: 'Shortlisted' | 'Rejected') => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: newStatus } : a)),
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface-subtle'], paddingTop: insets.top }}>
      <Header title="Applicants" onBack={() => router.back()} />

      <FlatList
        data={displayed}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32, flexGrow: 1 }}
        ListHeaderComponent={
          <View style={{ gap: 12 }}>
            <View
              style={{
                paddingHorizontal: 20,
                paddingVertical:   12,
                backgroundColor:   colorTokens['surface'],
                borderBottomWidth: 1,
                borderBottomColor: colorTokens['neutral-faint'],
              }}
            >
              <Text variant="body" weight="semibold" className="text-neutral-high" numberOfLines={2}>
                {casting.title}
              </Text>
              <Text variant="label" className="text-neutral-muted" style={{ marginTop: 2 }}>
                {casting.applicationsCount} total applications
              </Text>
            </View>

            <View style={{ paddingHorizontal: 20 }}>
              <SegmentedControl
                options={SEGMENTS}
                value={segment}
                onChange={setSegment}
              />
            </View>
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <View style={{ flex: 1, paddingTop: 24 }}>
            <EmptyState
              title="No applicants here"
              description="Check a different tab or wait for more applications."
              icon={Users}
            />
          </View>
        }
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: 16 }}>
            <ApplicantCard
              name={item.name}
              imageUri={item.imageUri}
              screenAge={item.screenAge}
              location={item.location}
              languages={item.languages}
              appliedDate={item.appliedDate}
              status={item.status}
              onViewProfile={() => router.push(`/filmmaker/actor/ap_1` as any)}
              onShortlist={() => updateStatus(item.id, 'Shortlisted')}
              onReject={() => updateStatus(item.id, 'Rejected')}
            />
          </View>
        )}
      />
    </View>
  );
}
