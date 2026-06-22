import { ApplicantCard, Badge, ChipGroup, Divider, Header, IconBadge, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { Briefcase, Clock, Pencil, Users } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockApplicants, mockMycastings } from '@/data/mock';

type FilterTab = 'All' | 'Applied' | 'Shortlisted' | 'Rejected';
const FILTER_TABS: FilterTab[] = ['All', 'Applied', 'Shortlisted', 'Rejected'];

export default function CastingDetail() {
  const insets = useSafeAreaInsets();
  const { id }    = useLocalSearchParams<{ id: string }>();
  const casting   = mockMycastings.find((c) => c.id === id) ?? mockMycastings[0];

  const [tab,        setTab]        = useState<FilterTab>('All');
  const [applicants, setApplicants] = useState(mockApplicants);

  const displayed = tab === 'All' ? applicants : applicants.filter((a) => a.status === tab);

  const statusCount = (s: FilterTab) =>
    s === 'All' ? applicants.length : applicants.filter((a) => a.status === s).length;

  const updateStatus = (appId: string, newStatus: 'Shortlisted' | 'Rejected') => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: newStatus } : a)),
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'], paddingTop: insets.top }}>
      <Header
        title="Casting Detail"
        onBack={() => router.back()}
        rightAction={{ label: 'Edit Casting', icon: Pencil, onPress: () => router.push('/filmmaker/post-casting') }}
      />

      <FlatList
        data={displayed}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32, flexGrow: 1 }}
        ListHeaderComponent={
          <View style={{ gap: 8, paddingBottom: 12 }}>
            {/* Casting summary card */}
            <View
              style={{
                backgroundColor: colorTokens['surface'],
                paddingHorizontal: 20,
                paddingTop:        20,
                paddingBottom:     12,
                gap:               16,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                <IconBadge icon={Briefcase} color="primary" size="md" />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text variant="title" weight="semibold" className="text-neutral-high" numberOfLines={2}>
                    {casting.title}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                    <Badge label={casting.productionType} variant="neutral" appearance="subtle" />
                    <Badge
                      label={casting.status === 'active' ? 'Active' : 'Closed'}
                      variant={casting.status === 'active' ? 'success' : 'neutral'}
                      appearance="subtle"
                    />
                  </View>
                </View>
              </View>

              {/* Stats row */}
              <View style={{ flexDirection: 'row', gap: 20 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Users size={14} color={colorTokens['neutral-muted']} strokeWidth={2} />
                  <Text variant="label" className="text-neutral-muted">
                    {casting.applicationsCount} applications
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Clock size={14} color={colorTokens['neutral-muted']} strokeWidth={2} />
                  <Text variant="label" className="text-neutral-muted">
                    Deadline: {casting.deadline}
                  </Text>
                </View>
              </View>

              <Divider />

            </View>

            {/* Filter chips */}
            <ChipGroup
              scrollable
              size="sm"
              options={FILTER_TABS.map((t) => ({ label: `${t} (${statusCount(t)})`, value: t }))}
              value={tab}
              onChange={(v) => setTab((v || 'All') as FilterTab)}
            />
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <View style={{ paddingHorizontal: 20, paddingTop: 40, alignItems: 'center', gap: 8 }}>
            <Text variant="body" className="text-neutral-muted">No applicants in this category.</Text>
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
              onViewProfile={() => {
                const profile = item.id.replace('appl_', 'ap_');
                router.push(`/filmmaker/actor/${profile}` as any);
              }}
              onShortlist={() => updateStatus(item.id, 'Shortlisted')}
              onReject={() => updateStatus(item.id, 'Rejected')}
            />
          </View>
        )}
      />
    </View>
  );
}
