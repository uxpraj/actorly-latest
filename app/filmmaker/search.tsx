import {
  ActorCard, ChipGroup, EmptyState, FilterSection, FilterSheet,
  Icon, MultiSelect, RadioGroup, RangeSlider, Text, Toggle,
} from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { typographyTokens } from '@ds/theme/typography';

const _t = typographyTokens as { fontSize: Record<string, [string, { lineHeight: string }]> };
const fs = (key: string): number => parseFloat(_t.fontSize[key][0]);
import { Search, SlidersHorizontal } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CITY_MULTI_OPTIONS, EXPERIENCE_OPTIONS, GENDER_OPTIONS, LANGUAGE_OPTIONS,
  PRODUCTION_TYPE_OPTIONS, ROLE_TYPE_OPTIONS, SCREEN_AGE_OPTIONS,
} from '@/data/filterOptions';
import { mockActorProfiles, SKIN_TONE_OPTIONS } from '@/data/mock';

const HEIGHT_MIN = 56; // 4ft 8in
const HEIGHT_MAX = 78; // 6ft 6in

const toInches = (h?: string) => {
  const m = h?.match(/(\d+)ft\s*(\d+)in/);
  return m ? parseInt(m[1]) * 12 + parseInt(m[2]) : 0;
};

const fmtHeight = (inches: number) => `${Math.floor(inches / 12)}ft ${inches % 12}in`;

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
  const [heightRange,     setHeightRange]     = useState<[number, number]>([HEIGHT_MIN, HEIGHT_MAX]);
  const [experience,      setExperience]      = useState<string[]>([]);
  const [skinTones,       setSkinTones]       = useState<string[]>([]);

  // Draft
  const [dRoles,           setDRoles]           = useState<string[]>([]);
  const [dProductionTypes, setDProductionTypes] = useState<string[]>([]);
  const [dLangs,           setDLangs]           = useState<string[]>([]);
  const [dGender,          setDGender]          = useState('');
  const [dCities,          setDCities]          = useState<string[]>([]);
  const [dAges,            setDAges]            = useState<string[]>([]);
  const [dHasReel,         setDHasReel]         = useState(true);
  const [dHeightRange,     setDHeightRange]     = useState<[number, number]>([HEIGHT_MIN, HEIGHT_MAX]);
  const [dExperience,      setDExperience]      = useState<string[]>([]);
  const [dSkinTones,       setDSkinTones]       = useState<string[]>([]);

  const [shortlisted, setShortlisted] = useState<Record<string, boolean>>(
    Object.fromEntries(mockActorProfiles.map((a) => [a.id, a.isShortlisted]))
  );

  const heightActive = heightRange[0] !== HEIGHT_MIN || heightRange[1] !== HEIGHT_MAX;
  const activeFilterCount = roles.length + productionTypes.length + langs.length
    + cities.length + ages.length + (gender ? 1 : 0) + (hasReel ? 1 : 0)
    + (heightActive ? 1 : 0) + experience.length + skinTones.length;

  const openSheet = () => {
    setDRoles(roles);
    setDProductionTypes(productionTypes);
    setDLangs(langs);
    setDGender(gender);
    setDCities(cities);
    setDAges(ages);
    setDHasReel(hasReel);
    setDHeightRange(heightRange);
    setDExperience(experience);
    setDSkinTones(skinTones);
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
    setHeightRange(dHeightRange);
    setExperience(dExperience);
    setSkinTones(dSkinTones);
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
    setDHeightRange([HEIGHT_MIN, HEIGHT_MAX]);
    setDExperience([]);
    setDSkinTones([]);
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
    if (heightActive) {
      const h = toInches(a.height);
      if (h < heightRange[0] || h > heightRange[1]) return false;
    }
    if (experience.length && !experience.includes(a.experience)) return false;
    if (skinTones.length && !skinTones.includes(a.skinTone ?? '')) return false;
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
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text variant="body" className="text-neutral-high">Only with reel</Text>
                <Toggle value={dHasReel} onValueChange={setDHasReel} size="sm" />
              </View>
            </View>
          </View>
        </FilterSection>
        <FilterSection title="Production Type">
          <ChipGroup multiSelect options={PRODUCTION_TYPE_OPTIONS} value={dProductionTypes} onChange={setDProductionTypes} />
        </FilterSection>
        <FilterSection title="Height">
          <RangeSlider
            min={HEIGHT_MIN}
            max={HEIGHT_MAX}
            step={1}
            value={dHeightRange}
            onChange={setDHeightRange}
            showValues={false}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            <Text variant="label" weight="semibold" className="text-primary-high">
              {fmtHeight(dHeightRange[0])} – {fmtHeight(dHeightRange[1])}
            </Text>
          </View>
        </FilterSection>
        <FilterSection title="Experience">
          <ChipGroup multiSelect options={EXPERIENCE_OPTIONS} value={dExperience} onChange={setDExperience} />
        </FilterSection>
        <FilterSection title="Skin Tone">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
            {SKIN_TONE_OPTIONS.map((opt) => {
              const selected = dSkinTones.includes(opt.value);
              return (
                <TouchableOpacity
                  key={opt.value}
                  onPress={() => setDSkinTones(
                    selected
                      ? dSkinTones.filter((s) => s !== opt.value)
                      : [...dSkinTones, opt.value]
                  )}
                  style={{ alignItems: 'center', gap: 6 }}
                >
                  <View style={{
                    width: 46, height: 46, borderRadius: 1000,
                    borderWidth: 2,
                    borderColor: selected ? colorTokens['primary-high'] : 'transparent',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <View style={{ width: 40, height: 40, borderRadius: 1000, backgroundColor: opt.color }} />
                  </View>
                  <Text variant="label" className={selected ? 'text-primary-high' : 'text-neutral-muted'}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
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
