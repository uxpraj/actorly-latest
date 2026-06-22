import {
  ActorCard, ChipGroup, EmptyState, FilterSection, FilterSheet,
  Icon, MultiSelect, RadioGroup, Text, Toggle,
} from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { typographyTokens } from '@ds/theme/typography';

const _t = typographyTokens as { fontSize: Record<string, [string, { lineHeight: string }]> };
const fs = (key: string): number => parseFloat(_t.fontSize[key][0]);
import { Search, SlidersHorizontal } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CITY_MULTI_OPTIONS, GENDER_OPTIONS, LANGUAGE_OPTIONS,
  PRODUCTION_TYPE_OPTIONS, ROLE_TYPE_OPTIONS, SCREEN_AGE_OPTIONS,
} from '@/data/filterOptions';
import { mockActorProfiles } from '@/data/mock';

const ANY_GENDER_OPTIONS = [{ label: 'Any', value: '' }, ...GENDER_OPTIONS];

export default function SearchTalent() {
  const insets = useSafeAreaInsets();

  const [query,     setQuery]     = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);

  // Applied filters
  const [roles,           setRoles]           = useState<string[]>([]);
  const [productionTypes, setProductionTypes] = useState<string[]>([]);
  const [langs,           setLangs]           = useState<string[]>([]);
  const [gender,          setGender]          = useState('');
  const [cities,          setCities]          = useState<string[]>([]);
  const [ages,            setAges]            = useState<string[]>([]);
  const [hasReel,         setHasReel]         = useState(true);

  // Draft
  const [dRoles,           setDRoles]           = useState<string[]>([]);
  const [dProductionTypes, setDProductionTypes] = useState<string[]>([]);
  const [dLangs,           setDLangs]           = useState<string[]>([]);
  const [dGender,          setDGender]          = useState('');
  const [dCities,          setDCities]          = useState<string[]>([]);
  const [dAges,            setDAges]            = useState<string[]>([]);
  const [dHasReel,         setDHasReel]         = useState(true);

  const [shortlisted, setShortlisted] = useState<Record<string, boolean>>(
    Object.fromEntries(mockActorProfiles.map((a) => [a.id, a.isShortlisted]))
  );

  const activeFilterCount = roles.length + productionTypes.length + langs.length
    + cities.length + ages.length + (gender ? 1 : 0) + (hasReel ? 1 : 0);

  const openSheet = () => {
    setDRoles(roles);
    setDProductionTypes(productionTypes);
    setDLangs(langs);
    setDGender(gender);
    setDCities(cities);
    setDAges(ages);
    setDHasReel(hasReel);
    setSheetOpen(true);
  };

  const applyFilters = () => {
    setRoles(dRoles);
    setProductionTypes(dProductionTypes);
    setLangs(dLangs);
    setGender(dGender);
    setCities(dCities);
    setAges(dAges);
    setHasReel(dHasReel);
    setSheetOpen(false);
  };

  const resetDraft = () => {
    setDRoles([]);
    setDProductionTypes([]);
    setDLangs([]);
    setDGender('');
    setDCities([]);
    setDAges([]);
    setDHasReel(true);
  };

  const results = mockActorProfiles.filter((a) => {
    const q = query.toLowerCase();
    if (q && !a.name.toLowerCase().includes(q) && !a.location.toLowerCase().includes(q)) return false;
    if (roles.length && !roles.some((r) => a.roleTypes.includes(r))) return false;
    if (productionTypes.length && !productionTypes.some((t) => a.workTypes.includes(t))) return false;
    if (langs.length && !langs.some((l) => a.languages.includes(l))) return false;
    if (gender && a.gender !== gender) return false;
    if (cities.length && !cities.some((c) => a.location.includes(c))) return false;
    if (ages.length && !ages.some((bracket) => {
      const range = SCREEN_AGE_OPTIONS.find((o) => o.value === bracket);
      return !!range && a.screenAge >= range.min && a.screenAge <= range.max;
    })) return false;
    if (hasReel && !a.reelUrl) return false;
    return true;
  });

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface-subtle'], paddingTop: insets.top }}>
      {/* Search + filter bar */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingVertical:   12,
          backgroundColor:   colorTokens['surface'],
          borderBottomWidth: 1,
          borderBottomColor: colorTokens['neutral-faint'],
          flexDirection:     'row',
          gap:               10,
        }}
      >
        <View
          style={{
            flex:            1,
            flexDirection:   'row',
            alignItems:      'center',
            gap:             8,
            paddingHorizontal: 12,
            paddingVertical:   9,
            backgroundColor: colorTokens['surface-subtle'],
            borderRadius:    12,
            borderWidth:     1,
            borderColor:     colorTokens['neutral-faint'],
          }}
        >
          <Icon icon={Search} color="neutral-muted" size="sm" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name, location…"
            placeholderTextColor={colorTokens['neutral-muted']}
            style={{
              flex:   1,
              fontSize: fs('body'),
              color:  colorTokens['neutral-high'],
              padding: 0,
            }}
            autoFocus
          />
        </View>

        <Pressable
          onPress={openSheet}
          style={({ pressed }) => ({
            width:           44,
            height:          44,
            borderRadius:    12,
            backgroundColor: activeFilterCount > 0 ? colorTokens['primary-high'] : (pressed ? colorTokens['surface-subtle'] : colorTokens['surface']),
            borderWidth:     1,
            borderColor:     activeFilterCount > 0 ? colorTokens['primary-high'] : colorTokens['neutral-faint'],
            alignItems:      'center',
            justifyContent:  'center',
          })}
        >
          <SlidersHorizontal
            size={18}
            color={activeFilterCount > 0 ? colorTokens['surface'] : colorTokens['neutral-subtle']}
            strokeWidth={2}
          />
        </Pressable>
      </View>

      {/* Results count */}
      <View style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
        <Text variant="label" className="text-neutral-muted">
          {results.length} actor{results.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32, gap: 10 }}
        columnWrapperStyle={{ gap: 10 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            title="No actors found"
            description="Try adjusting your search or filters."
          />
        }
        renderItem={({ item }) => (
          <ActorCard
            name={item.name}
            screenAge={item.screenAge}
            location={item.location}
            languages={item.languages}
            imageUri={item.imageUri}
            isShortlisted={shortlisted[item.id] ?? false}
            onPress={() => router.push(`/filmmaker/actor/${item.id}` as any)}
            onShortlistToggle={() =>
              setShortlisted((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
            }
          />
        )}
      />

      <FilterSheet
        visible={sheetOpen}
        title="Filter Actors"
        applyLabel="Show Results"
        onClose={() => setSheetOpen(false)}
        onApply={applyFilters}
        onReset={resetDraft}
      >
        <FilterSection title="Gender" divider={false}>
          <RadioGroup direction="horizontal" options={ANY_GENDER_OPTIONS} value={dGender} onChange={setDGender} />
        </FilterSection>
        <FilterSection title="Screen Age">
          <ChipGroup multiSelect options={SCREEN_AGE_OPTIONS} value={dAges} onChange={setDAges} />
        </FilterSection>
        <FilterSection title="Role & Has Reel">
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <MultiSelect label="Role" options={ROLE_TYPE_OPTIONS} value={dRoles} onChange={setDRoles} placeholder="Any role" />
            </View>
            <View style={{ flex: 1, gap: 6 }}>
              <Text className="font-base-medium text-body text-neutral-subtle">Has Reel</Text>
              <View
                style={{
                  flexDirection:   'row',
                  alignItems:      'center',
                  justifyContent:  'space-between',
                  borderRadius:    12,
                  borderWidth:     1,
                  borderColor:     colorTokens['neutral-disabled'],
                  backgroundColor: colorTokens['surface'],
                  paddingHorizontal: 12,
                  paddingVertical:   8,
                }}
              >
                <Text variant="body" className="text-neutral-high">Only with reel</Text>
                <Toggle value={dHasReel} onValueChange={setDHasReel} size="sm" />
              </View>
            </View>
          </View>
        </FilterSection>
        <FilterSection title="Production Type">
          <ChipGroup multiSelect options={PRODUCTION_TYPE_OPTIONS} value={dProductionTypes} onChange={setDProductionTypes} />
        </FilterSection>
        <FilterSection title="Language & Location">
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <MultiSelect label="Language" options={LANGUAGE_OPTIONS} value={dLangs} onChange={setDLangs} placeholder="Any language" />
            </View>
            <View style={{ flex: 1 }}>
              <MultiSelect label="Cities" options={CITY_MULTI_OPTIONS} value={dCities} onChange={setDCities} placeholder="All Cities" />
            </View>
          </View>
        </FilterSection>
      </FilterSheet>
    </View>
  );
}
