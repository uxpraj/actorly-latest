import {
  ChipGroup, FilterSection, FilterSheet, Header,
  MultiSelect, RadioGroup, RangeSlider, SectionHeader, Text, TextField, Toggle,
} from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { BriefcaseBusiness, Heart, Plus, Star, UserCheck, Users } from 'lucide-react-native';
import { router } from 'expo-router';
import { Image, ScrollView, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';

import {
  CITY_MULTI_OPTIONS, EXPERIENCE_OPTIONS, GENDER_OPTIONS, LANGUAGE_OPTIONS,
  PRODUCTION_TYPE_OPTIONS, ROLE_TYPE_OPTIONS, SCREEN_AGE_OPTIONS,
} from '@/data/filterOptions';
import { mockActorProfiles, mockApplicants, mockFilmmaker, mockMycastings, SKIN_TONE_OPTIONS } from '@/data/mock';

const HEIGHT_MIN = 56;
const HEIGHT_MAX = 78;
const toInches   = (h?: string) => { const m = h?.match(/(\d+)ft\s*(\d+)in/); return m ? parseInt(m[1]) * 12 + parseInt(m[2]) : 0; };
const fmtHeight  = (n: number)  => `${Math.floor(n / 12)}ft ${n % 12}in`;

const ANY_GENDER_OPTIONS = [{ label: 'Any', value: '' }, ...GENDER_OPTIONS];

export default function FilmmakerHome() {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  // 16px margin on each side = 32px, 2 gaps of 8px between 3 cols = 16px
  const colWidth = (screenWidth - 32 - 16) / 3;
  const doubleColWidth = colWidth * 2 + 8;
  const [sheetOpen, setSheetOpen] = useState(false);

  const [roles,           setRoles]           = useState<string[]>([]);
  const [productionTypes, setProductionTypes] = useState<string[]>([]);
  const [langs,           setLangs]           = useState<string[]>([]);
  const [gender,          setGender]          = useState('');
  const [cities,          setCities]          = useState<string[]>([]);
  const [ages,            setAges]            = useState<string[]>([]);
  const [hasReel,         setHasReel]         = useState(false);
  const [heightRange,     setHeightRange]     = useState<[number, number]>([HEIGHT_MIN, HEIGHT_MAX]);
  const [experience,      setExperience]      = useState<string[]>([]);
  const [skinTones,       setSkinTones]       = useState<string[]>([]);

  const [dRoles,           setDRoles]           = useState<string[]>([]);
  const [dProductionTypes, setDProductionTypes] = useState<string[]>([]);
  const [dLangs,           setDLangs]           = useState<string[]>([]);
  const [dGender,          setDGender]          = useState('');
  const [dCities,          setDCities]          = useState<string[]>([]);
  const [dAges,            setDAges]            = useState<string[]>([]);
  const [dHasReel,         setDHasReel]         = useState(false);
  const [dHeightRange,     setDHeightRange]     = useState<[number, number]>([HEIGHT_MIN, HEIGHT_MAX]);
  const [dExperience,      setDExperience]      = useState<string[]>([]);
  const [dSkinTones,       setDSkinTones]       = useState<string[]>([]);

  const heightActive = heightRange[0] !== HEIGHT_MIN || heightRange[1] !== HEIGHT_MAX;
  const activeFilterCount = roles.length + productionTypes.length + langs.length
    + cities.length + ages.length + (gender ? 1 : 0) + (hasReel ? 1 : 0)
    + (heightActive ? 1 : 0) + experience.length + skinTones.length;

  const searchBarValue = activeFilterCount > 0
    ? `${activeFilterCount} filter${activeFilterCount > 1 ? 's' : ''} active`
    : '';

  const openSheet = () => {
    setDRoles(roles); setDProductionTypes(productionTypes); setDLangs(langs);
    setDGender(gender); setDCities(cities); setDAges(ages); setDHasReel(hasReel);
    setDHeightRange(heightRange); setDExperience(experience); setDSkinTones(skinTones);
    setSheetOpen(true);
  };

  const applyFilters = () => {
    setRoles(dRoles); setProductionTypes(dProductionTypes); setLangs(dLangs);
    setGender(dGender); setCities(dCities); setAges(dAges); setHasReel(dHasReel);
    setHeightRange(dHeightRange); setExperience(dExperience); setSkinTones(dSkinTones);
    setSheetOpen(false);
  };

  const resetDraft = () => {
    setDRoles([]); setDProductionTypes([]); setDLangs([]);
    setDGender(''); setDCities([]); setDAges([]); setDHasReel(false);
    setDHeightRange([HEIGHT_MIN, HEIGHT_MAX]); setDExperience([]); setDSkinTones([]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'] }}>
      {/* Header */}
      <View style={{ paddingTop: insets.top, backgroundColor: colorTokens['surface'] }}>
        <Header
          title="Actorly"
          logoSource={require('@/assets/logo.png')}
          onNotification={() => router.push('/filmmaker/(tabs)/notifications')}
        />
        <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 8 }}>
          <TouchableOpacity onPress={openSheet} activeOpacity={1}>
            <View pointerEvents="none">
              <TextField
                variant="search"
                placeholder="Search actors by name, location…"
                value={searchBarValue}
                onChangeText={() => {}}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32, gap: 16 }}>
        {/* Bento dashboard */}
        <View style={{ marginHorizontal: 16, marginTop: 16, gap: 10 }}>
          <View style={{ gap: 8 }}>
            {/* Row 1: Total Applicants spans 2 cols, Jobs Posted spans 1 col */}
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <View style={{ width: doubleColWidth, backgroundColor: '#EEF4FF', borderRadius: 12, padding: 16, gap: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Users size={18} color="#3B6FD0" />
                  <Text weight="bold" style={{ fontSize: 32, color: '#3B6FD0' }}>
                    {mockMycastings.reduce((sum, c) => sum + c.applicationsCount, 0)}
                  </Text>
                </View>
                <Text variant="label" style={{ color: '#9CA3AF' }}>Total Applicants</Text>
              </View>
              <View style={{ width: colWidth, backgroundColor: '#FFF7ED', borderRadius: 12, padding: 16, gap: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <BriefcaseBusiness size={18} color="#D97706" />
                  <Text weight="bold" style={{ fontSize: 32, color: '#D97706' }}>
                    {mockMycastings.length}
                  </Text>
                </View>
                <Text variant="label" style={{ color: '#9CA3AF' }}>Jobs Posted</Text>
              </View>
            </View>

            {/* Row 2: Hires · Shortlisted · Saved */}
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <View style={{ flex: 1, backgroundColor: '#EDFAF4', borderRadius: 12, padding: 14, gap: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <UserCheck size={16} color="#16A34A" />
                  <Text weight="bold" style={{ fontSize: 32, color: '#16A34A' }}>
                    {mockFilmmaker.totalHires}
                  </Text>
                </View>
                <Text variant="label" style={{ color: '#9CA3AF' }}>Total Hires</Text>
              </View>
              <View style={{ flex: 1, backgroundColor: '#F5F0FF', borderRadius: 12, padding: 14, gap: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Star size={16} color="#7C3AED" />
                  <Text weight="bold" style={{ fontSize: 32, color: '#7C3AED' }}>
                    {mockApplicants.filter((a) => a.status === 'Shortlisted').length}
                  </Text>
                </View>
                <Text variant="label" style={{ color: '#9CA3AF' }}>Shortlisted</Text>
              </View>
              <View style={{ flex: 1, backgroundColor: '#FFF1F3', borderRadius: 12, padding: 14, gap: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Heart size={16} color="#E11D48" />
                  <Text weight="bold" style={{ fontSize: 32, color: '#E11D48' }}>
                    {mockActorProfiles.filter((a) => a.isShortlisted).length}
                  </Text>
                </View>
                <Text variant="label" style={{ color: '#9CA3AF' }}>Saved</Text>
              </View>
            </View>
          </View>

          {/* Post Casting CTA */}
          <TouchableOpacity
            onPress={() => router.push('/filmmaker/post-casting')}
            style={{
              flexDirection:   'row',
              alignItems:      'center',
              justifyContent:  'center',
              gap:             8,
              backgroundColor: colorTokens['primary-high'],
              borderRadius:    8,
              paddingVertical: 14,
            }}
          >
            <Plus size={18} color={colorTokens['surface']} strokeWidth={2.5} />
            <Text variant="body" weight="semibold" className="text-white">Post a Casting</Text>
          </TouchableOpacity>
        </View>

        {/* Suggested talent */}
        <View style={{ marginHorizontal: 16, gap: 12 }}>
          <SectionHeader
            title="Suggested Talent"
            action={{ label: 'See All', onPress: () => router.push('/filmmaker/search') }}
          />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {mockActorProfiles.map((actor) => (
              <TouchableOpacity
                key={actor.id}
                activeOpacity={0.92}
                onPress={() => router.push(`/filmmaker/actor/${actor.id}` as any)}
                style={{ width: '48%' }}
              >
                <View
                  style={{
                    backgroundColor: colorTokens['surface'],
                    borderRadius:    16,
                    borderWidth:     1,
                    borderColor:     colorTokens['neutral-faint'],
                    overflow:        'hidden',
                  }}
                >
                  <View style={{ width: '100%', aspectRatio: 1, backgroundColor: colorTokens['surface-subtle'] }}>
                    <Image
                      source={{ uri: actor.imageUri }}
                      style={{ width: '100%', height: '100%' }}
                      resizeMode="cover"
                    />
                    <View
                      className="bg-stone-600 px-8 py-2"
                      style={{ position: 'absolute', bottom: 0, left: 0, borderTopRightRadius: 4 }}
                    >
                      <Text variant="label" weight="medium" className="text-white">Premium</Text>
                    </View>
                  </View>
                  <View style={{ padding: 10, gap: 2 }}>
                    <Text variant="body" weight="semibold" className="text-neutral-high" numberOfLines={1}>
                      {actor.name}
                    </Text>
                    <Text variant="label" className="text-neutral-muted">
                      Screen Age: {actor.screenAge}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </ScrollView>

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
            min={HEIGHT_MIN} max={HEIGHT_MAX} step={1}
            value={dHeightRange} onChange={setDHeightRange} showValues={false}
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
                    selected ? dSkinTones.filter((s) => s !== opt.value) : [...dSkinTones, opt.value]
                  )}
                  style={{ alignItems: 'center', gap: 6 }}
                >
                  <View style={{
                    width: 46, height: 46, borderRadius: 1000, borderWidth: 2,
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
