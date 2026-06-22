import { ChipGroup, EmptyState, Header, Icon, OpportunityCard, SegmentedControl, TextField } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { Search } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockApplied, mockCastings } from '@/data/mock';

const FILTER_OPTIONS = [
  { label: 'All',      value: 'all'      },
  { label: 'Hindi',    value: 'Hindi'    },
  { label: 'Tamil',    value: 'Tamil'    },
  { label: 'Mumbai',   value: 'Mumbai'   },
  { label: 'Films',    value: 'Film'     },
  { label: 'Web Series', value: 'Web Series' },
  { label: 'Ad Films', value: 'Ad Film'  },
];

export default function Opportunities() {
  const insets = useSafeAreaInsets();
  const [tab, setTab]       = useState('new');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const castings = tab === 'new'
    ? mockCastings.filter((c) => {
        const q = search.toLowerCase();
        const matchesSearch = !q || c.title.toLowerCase().includes(q) || c.location.toLowerCase().includes(q);
        const matchesFilter = filter === 'all' || c.language.includes(filter) || c.productionType === filter || c.location.includes(filter);
        return matchesSearch && matchesFilter;
      })
    : mockApplied;

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'], paddingTop: insets.top }}>
      {/* Header */}
      <Header
        title="Opportunities"
        onNotification={() => router.push('/actor/(tabs)/notifications')}
      />

      <View
        style={{
          paddingHorizontal: 16,
          paddingTop:        12,
          paddingBottom:     16,
          backgroundColor:   colorTokens['surface'],
          gap:               12,
        }}
      >
        <SegmentedControl
          options={[{ label: 'New Castings', value: 'new' }, { label: 'Applied', value: 'applied' }]}
          value={tab}
          onChange={setTab}
        />

        {tab === 'new' && (
          <TextField
            placeholder="Search by role, location…"
            value={search}
            onChangeText={setSearch}
            leftIcon={<Icon icon={Search} color="neutral-muted" size="sm" />}
          />
        )}
      </View>

      {/* Filter chips */}
      {tab === 'new' && (
        <View style={{ paddingVertical: 0 }}>
          <ChipGroup
            scrollable
            options={FILTER_OPTIONS}
            value={filter}
            onChange={setFilter}
            size="md"
          />
        </View>
      )}

      {/* List */}
      <FlatList
        data={castings as any[]}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            title="No castings found"
            description={tab === 'applied' ? "You haven't applied to any castings yet." : "Try changing your filters."}
          />
        }
        renderItem={({ item }) => (
          <View
            style={{
              padding:         16,
              backgroundColor: colorTokens['surface'],
              borderRadius:    20,
              borderWidth:     1,
              borderColor:     colorTokens['neutral-faint'],
            }}
          >
            <OpportunityCard
              title={item.title}
              productionType={item.productionType}
              location={item.location}
              language={item.language}
              ageRange={item.ageRange}
              gender={item.gender}
              payRange={item.payRange}
              deadline={item.deadline}
              postedDate={item.postedDate}
              isNew={item.isNew}
              applied={tab === 'applied'}
              applicationStatus={item.applicationStatus}
              onPress={() => router.push(`/actor/casting/${item.id}` as any)}
              onApply={tab === 'new' ? () => router.push(`/actor/casting/${item.id}` as any) : undefined}
            />
          </View>
        )}
      />
    </View>
  );
}
