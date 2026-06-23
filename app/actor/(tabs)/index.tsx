import {
  Avatar, Badge, Button, ChipGroup, FilterSection, FilterSheet,
  Header, IconBadge, MultiSelect, OpportunityCard, ProgressBar, RadioGroup,
  RangeSlider, SectionHeader, Text, TextField, Toggle,
} from '@ds';
import { colorTokens } from '@ds/theme/colors';
import {
  Check, ChevronRight, Crown,
  Film, Layers, Lightbulb, Lock, Sparkles, Star, TrendingUp, User, Zap,
} from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CITY_MULTI_OPTIONS, EXPERIENCE_OPTIONS, GENDER_OPTIONS, LANGUAGE_OPTIONS,
  PRODUCTION_TYPE_OPTIONS, ROLE_TYPE_OPTIONS, SCREEN_AGE_OPTIONS,
} from '@/data/filterOptions';
import { mockActor, mockActorProfiles, mockCastings, SKIN_TONE_OPTIONS } from '@/data/mock';

const HEIGHT_MIN = 56;
const HEIGHT_MAX = 78;
const fmtHeight  = (n: number) => `${Math.floor(n / 12)}ft ${n % 12}in`;

const TIPS = [
  { icon: Star,        text: 'Add a headshot with a neutral background for 2× more profile views.' },
  { icon: Lightbulb,   text: 'Keep your "About Me" under 80 words for the best readability.' },
  { icon: TrendingUp,  text: 'Applying within 24 hrs of posting gets actors shortlisted 3× more.' },
];

const ANY_GENDER_OPTIONS = [{ label: 'Any', value: '' }, ...GENDER_OPTIONS];

export default function ActorHome() {
  const insets = useSafeAreaInsets();

  const [filterRoles, setFilterRoles] = useState<string[]>([]);
  const [filterTypes, setFilterTypes] = useState<string[]>([]);
  const [filterLangs, setFilterLangs] = useState<string[]>([]);
  const [filterGender, setFilterGender] = useState('');
  const [filterCities, setFilterCities] = useState<string[]>([]);
  const [filterAges,  setFilterAges]  = useState<string[]>([]);

  const [draftRoles, setDraftRoles] = useState<string[]>([]);
  const [draftTypes,  setDraftTypes]  = useState<string[]>([]);
  const [draftLangs,  setDraftLangs]  = useState<string[]>([]);
  const [draftGender, setDraftGender] = useState('');
  const [draftCities, setDraftCities] = useState<string[]>([]);
  const [draftAges,   setDraftAges]   = useState<string[]>([]);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [hasReel,      setHasReel]      = useState(false);
  const [heightRange,  setHeightRange]  = useState<[number, number]>([HEIGHT_MIN, HEIGHT_MAX]);
  const [experience,   setExperience]   = useState<string[]>([]);
  const [skinTones,    setSkinTones]    = useState<string[]>([]);

  const [dHasReel,     setDHasReel]     = useState(false);
  const [dHeightRange, setDHeightRange] = useState<[number, number]>([HEIGHT_MIN, HEIGHT_MAX]);
  const [dExperience,  setDExperience]  = useState<string[]>([]);
  const [dSkinTones,   setDSkinTones]   = useState<string[]>([]);

  const heightActive = heightRange[0] !== HEIGHT_MIN || heightRange[1] !== HEIGHT_MAX;
  const activeFilterCount = filterRoles.length + filterTypes.length + filterLangs.length
    + filterCities.length + filterAges.length + (filterGender ? 1 : 0)
    + (hasReel ? 1 : 0) + (heightActive ? 1 : 0) + experience.length + skinTones.length;
  const isFiltered = activeFilterCount > 0;

  const searchBarValue = activeFilterCount > 0
    ? `${activeFilterCount} filter${activeFilterCount > 1 ? 's' : ''} active`
    : '';

  const openSheet = () => {
    setDraftRoles(filterRoles);
    setDraftTypes(filterTypes);
    setDraftLangs(filterLangs);
    setDraftGender(filterGender);
    setDraftCities(filterCities);
    setDraftAges(filterAges);
    setDHasReel(hasReel);
    setDHeightRange(heightRange);
    setDExperience(experience);
    setDSkinTones(skinTones);
    setSheetVisible(true);
  };

  const applyFilters = () => {
    setFilterRoles(draftRoles);
    setFilterTypes(draftTypes);
    setFilterLangs(draftLangs);
    setFilterGender(draftGender);
    setFilterCities(draftCities);
    setFilterAges(draftAges);
    setHasReel(dHasReel);
    setHeightRange(dHeightRange);
    setExperience(dExperience);
    setSkinTones(dSkinTones);
    setSheetVisible(false);
  };

  const resetDraft = () => {
    setDraftRoles([]);
    setDraftTypes([]);
    setDraftLangs([]);
    setDraftGender('');
    setDraftCities([]);
    setDraftAges([]);
    setDHasReel(false);
    setDHeightRange([HEIGHT_MIN, HEIGHT_MAX]);
    setDExperience([]);
    setDSkinTones([]);
  };

  const filteredCastings = mockCastings.filter((c) => {
    const roleOk   = filterRoles.length === 0 || filterRoles.includes(c.roleType);
    const typeOk   = filterTypes.length === 0 || filterTypes.includes(c.productionType);
    const langOk   = filterLangs.length === 0 || filterLangs.some((l) => c.language.includes(l));
    const genderOk = !filterGender || c.gender === filterGender || c.gender === 'Any';
    const cityOk   = filterCities.length === 0 || filterCities.some((city) => c.location.includes(city));
    const ageOk    = filterAges.length === 0 || filterAges.some((bracket) => {
      const range = SCREEN_AGE_OPTIONS.find((o) => o.value === bracket);
      return !!range && c.ageMax >= range.min && c.ageMin <= range.max;
    });
    return roleOk && typeOk && langOk && genderOk && cityOk && ageOk;
  });

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'] }}>
      {/* ── Sticky header ── */}
      <View style={{ paddingTop: insets.top, backgroundColor: colorTokens['surface'] }}>
        <Header
          title="Actorly"
          logoSource={require('@/assets/logo.png')}
          onNotification={() => router.push('/actor/(tabs)/notifications')}
        />
        {/* Search / filter bar — tapping anywhere opens FilterSheet */}
        <View style={{ paddingHorizontal: 16, paddingBottom: 12, paddingTop: 8 }}>
          <Pressable onPress={openSheet}>
            <View pointerEvents="none">
              <TextField
                variant="search"
                placeholder="Search castings by title, location…"
                value={searchBarValue}
                onChangeText={() => {}}
              />
            </View>
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32, paddingTop: 16, gap: 20 }}
      >
        {/* ── Actor Profile Summary Card ── */}
        <View style={{
          marginHorizontal: 16,
          backgroundColor: colorTokens['surface'],
          borderRadius: 20,
          borderWidth: 1,
          borderColor: colorTokens['neutral-faint'],
          paddingHorizontal: 12,
          paddingVertical: 12,
          gap: 14,
        }}>
          {/* Photo (left) | Name + Tiles (right) */}
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 12 }}>
            <Image
              source={require('@/assets/lookboard/1.jpg')}
              style={{ width: 88, height: 88, borderRadius: 16, backgroundColor: colorTokens['surface-subtle'], borderWidth: 1, borderColor: colorTokens['neutral-faint'] }}
              resizeMode="cover"
            />
            <View style={{ flex: 1, gap: 6 }}>
              <Text className="text-[16px] text-neutral-high" weight="medium">
                {mockActor.fullName}
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {[
                  { Icon: User,   value: String(mockActor.screenAge), label: 'Screen Age', bg: '#EDFAF4', border: '#BBF7D0', iconColor: '#16A34A' },
                  { Icon: Layers, value: mockActor.isPremium ? 'Premium' : 'Basic', label: 'Plan', bg: '#FFF7ED', border: '#FDE68A', iconColor: '#D97706' },
                ].map(({ Icon, value, label, bg, border, iconColor }) => (
                  <View key={label} style={{
                    flex: 1, paddingHorizontal: 10, paddingVertical: 8, borderRadius: 12,
                    borderWidth: 0.5, borderColor: border, backgroundColor: bg, gap: 3,
                  }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <Icon size={14} color={iconColor} />
                      <Text className="text-[15px] text-neutral-subtle" weight="semibold">{value}</Text>
                    </View>
                    <Text className="text-[12px] text-neutral-subtle">{label}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Dot progress rows */}
          <View style={{ gap: 8 }}>
            {[
              { label: 'Basic Information', filled: 10, locked: 0 },
              { label: 'Lookboard & Reels', filled: 5, locked: 4 },
            ].map(({ label, filled, locked }) => (
              <View key={label} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text className="text-[12px] text-neutral-subtle">{label}</Text>
                <View style={{ flexDirection: 'row', gap: 4 }}>
                  {Array.from({ length: 10 }).map((_, i) => {
                    const isLocked = i >= 10 - locked;
                    const isFilled = i < filled;
                    if (isLocked) {
                      return (
                        <View key={i} style={{ width: 10, height: 10, alignItems: 'center', justifyContent: 'center' }}>
                          <Lock size={10} color={colorTokens['neutral-muted']} strokeWidth={2} />
                        </View>
                      );
                    }
                    return (
                      <View key={i} style={{
                        width: 10, height: 10, borderRadius: 5,
                        backgroundColor: isFilled ? '#51A2FF' : colorTokens['neutral-faint'],
                      }} />
                    );
                  })}
                </View>
              </View>
            ))}
          </View>

          {/* Actorly Spotlight upsell */}
          {!mockActor.isPremium && (
            <View style={{
              backgroundColor: '#F7FBFF',
              borderRadius: 16,
              borderWidth: 1,
              borderColor: '#BEDBFF',
              padding: 14,
              gap: 12,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text className="text-[16px] text-neutral-high" weight="medium">Actorly </Text>
                  <Text className="text-[16px] text-primary-high" weight="medium">Spotlight</Text>
                </View>
                <Sparkles size={14} color="#51A2FF" />
              </View>
              <View style={{ gap: 6 }}>
                {[
                  { Icon: Film, text: 'Add reels, film makers love them!' },
                  { Icon: Zap,  text: 'Be seen first by filmmakers' },
                ].map(({ Icon, text }) => (
                  <View key={text} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Icon size={14} color={colorTokens['neutral-muted']} />
                    <Text className="text-[12px] text-neutral-subtle">{text}</Text>
                  </View>
                ))}
              </View>
              <Button
                variant="primary"
                size="sm"
                label="Spotlight — ₹99/year"
                icon={<Star size={14} color="#FFFFFF" />}
                iconPosition="left"
                onPress={() => router.push('/actor/premium')}
              />
            </View>
          )}
        </View>

        {/* ── DEPRECATED: old profile card — uncomment to restore ──
        <View
          style={{
            marginHorizontal:  16,
            padding:           20,
            borderRadius:      20,
            borderWidth:       1,
            borderColor:       '#BFDBFE',
            gap:               16,
            backgroundColor:   '#F5F9FF',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 14 }}>
            <Avatar
              name={mockActor.fullName}
              uri={mockActor.photos[0] ?? undefined}
              size="lg"
            />
            <View style={{ flex: 1, height: 48, justifyContent: 'center', gap: 3 }}>
              <Text variant="title" weight="semibold" className="text-neutral-high" numberOfLines={1}>
                {mockActor.fullName}
              </Text>
              <Text variant="label" className="text-neutral-muted" numberOfLines={1}>
                Screen Age: {mockActor.screenAge}
              </Text>
            </View>
            <Badge
              label={mockActor.isPremium ? '✦ Spotlight Premium' : 'Free Plan'}
              variant={mockActor.isPremium ? 'warning' : 'neutral'}
              appearance="subtle"
              size="sm"
            />
          </View>

          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text variant="label" weight="medium" className="text-neutral-subtle">
                Profile completion
              </Text>
              <Text variant="label" weight="bold" className="text-primary-high">
                {mockActor.profileCompletion}%
              </Text>
            </View>
            <ProgressBar value={mockActor.profileCompletion} size="sm" />
            <Pressable
              onPress={() => router.push('/actor/edit-profile')}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}
            >
              <Text variant="label" weight="medium" className="text-primary-high">
                Add your reel to get 3× more views
              </Text>
              <ChevronRight size={12} color={colorTokens['primary-high']} strokeWidth={2.5} />
            </Pressable>
          </View>

          {!mockActor.isPremium && (
            <View
              style={{
                backgroundColor: colorTokens['primary-ghost'],
                borderRadius:    16,
                padding:         14,
                gap:             12,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Crown size={16} color={colorTokens['primary-high']} strokeWidth={2} />
                <Text variant="label" weight="bold" className="text-neutral-high">
                  Spotlight Premium
                </Text>
              </View>
              <View style={{ gap: 6 }}>
                {[
                  'Be seen first by filmmakers',
                  'Priority search ranking',
                  'Add reels, filmmakers love them!',
                ].map((line) => (
                  <View key={line} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
                    <Check size={14} color={colorTokens['primary-high']} strokeWidth={2.5} style={{ marginTop: 1 }} />
                    <View style={{ flex: 1 }}>
                      <Text variant="label" className="text-neutral-subtle">
                        {line}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
              <View
                style={{
                  shadowColor:   colorTokens['shadow'],
                  shadowOffset:  { width: 0, height: 2 },
                  shadowOpacity: 0.15,
                  shadowRadius:  6,
                  elevation:     3,
                }}
              >
                <Button
                  variant="primary"
                  size="sm"
                  label="Upgrade to Premium @ ₹99"
                  onPress={() => router.push('/actor/premium')}
                />
              </View>
            </View>
          )}
        </View>
        ── END DEPRECATED ── */}

        {/* ── Other actors ── */}
        <View style={{ gap: 12 }}>
          <View style={{ marginHorizontal: 16 }}>
            <SectionHeader title="Other Actors" action={{ label: 'View More', onPress: openSheet }} />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}
          >
            {mockActorProfiles.map((actor) => (
              <View
                key={actor.id}
                style={{
                  width:           160,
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
                    style={{
                      position: 'absolute', bottom: 0, left: 0, borderTopRightRadius: 4,
                      backgroundColor: '#9A5F1F', paddingHorizontal: 8, paddingVertical: 2,
                    }}
                  >
                    <Text variant="label" weight="medium" className="text-white">
                      Premium
                    </Text>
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
            ))}
          </ScrollView>
        </View>

        {/* ── Castings section ── */}
        <View style={{ marginHorizontal: 16, gap: 12 }}>
          <SectionHeader
            title={isFiltered ? 'Filtered Castings' : 'Trending Castings'}
            action={{ label: 'See All', onPress: () => router.push('/actor/(tabs)/opportunities') }}
          />

          {filteredCastings.length === 0 ? (
            <View
              style={{
                padding:         28,
                backgroundColor: colorTokens['surface'],
                borderRadius:    16,
                borderWidth:     1,
                borderColor:     colorTokens['neutral-faint'],
                alignItems:      'center',
                gap:             10,
              }}
            >
              <Text variant="body" className="text-neutral-muted text-center">
                No castings match your filters.
              </Text>
              <Pressable onPress={openSheet}>
                <Text variant="label" weight="semibold" className="text-primary-high">
                  Adjust filters
                </Text>
              </Pressable>
            </View>
          ) : (
            filteredCastings.slice(0, 2).map((c) => (
              <View
                key={c.id}
                style={{
                  padding:         16,
                  backgroundColor: colorTokens['surface'],
                  borderRadius:    20,
                  borderWidth:     1,
                  borderColor:     colorTokens['neutral-faint'],
                  shadowColor:     '#000',
                  shadowOffset:    { width: 0, height: 1 },
                  shadowOpacity:   0.02,
                  shadowRadius:    3,
                  elevation:       1,
                }}
              >
                <OpportunityCard
                  title={c.title}
                  productionType={c.productionType}
                  location={c.location}
                  language={c.language}
                  ageRange={c.ageRange}
                  gender={c.gender}
                  payRange={c.payRange}
                  deadline={c.deadline}
                  isNew={c.isNew}
                  onPress={() => router.push(`/actor/casting/${c.id}` as any)}
                  onApply={() => router.push(`/actor/casting/${c.id}` as any)}
                />
              </View>
            ))
          )}
        </View>

        {/* ── Quick tips ── */}
        <View style={{ marginHorizontal: 16, gap: 12 }}>
          <SectionHeader title="Pro Tips" />
          <View style={{ gap: 10 }}>
            {TIPS.map((tip, i) => (
              <View
                key={i}
                style={{
                  flexDirection:   'row',
                  alignItems:      'flex-start',
                  gap:             14,
                  backgroundColor: colorTokens['surface'],
                  borderRadius:    14,
                  padding:         16,
                  borderWidth:     1,
                  borderColor:     colorTokens['neutral-faint'],
                }}
              >
                <IconBadge icon={tip.icon} color="primary" size="md" />
                <View style={{ flex: 1 }}>
                  <Text variant="body" className="text-neutral-subtle leading-[21px]">
                    {tip.text}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <FilterSheet
        visible={sheetVisible}
        title="Search & Filter"
        applyLabel="Show Castings"
        onClose={() => setSheetVisible(false)}
        onApply={applyFilters}
        onReset={resetDraft}
      >
        {/* ── ARCHIVED: Casting Filters — restore if needed ──
        <FilterSection title="Gender" divider={false}>
          <RadioGroup direction="horizontal" options={ANY_GENDER_OPTIONS} value={draftGender} onChange={setDraftGender} />
        </FilterSection>
        <FilterSection title="Screen Age">
          <ChipGroup multiSelect options={SCREEN_AGE_OPTIONS} value={draftAges} onChange={setDraftAges} />
        </FilterSection>
        <FilterSection title="Role & Language">
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <MultiSelect label="Role" options={ROLE_TYPE_OPTIONS} value={draftRoles} onChange={setDraftRoles} placeholder="Any role" />
            </View>
            <View style={{ flex: 1 }}>
              <MultiSelect label="Language" options={LANGUAGE_OPTIONS} value={draftLangs} onChange={setDraftLangs} placeholder="Any language" />
            </View>
          </View>
        </FilterSection>
        <FilterSection title="Production Type">
          <ChipGroup multiSelect options={PRODUCTION_TYPE_OPTIONS} value={draftTypes} onChange={setDraftTypes} />
        </FilterSection>
        <FilterSection title="Open to Work in Locations">
          <MultiSelect label="Cities" options={CITY_MULTI_OPTIONS} value={draftCities} onChange={setDraftCities} placeholder="All Cities" />
        </FilterSection>
        ── END ARCHIVED ── */}

        <FilterSection title="Gender" divider={false}>
          <RadioGroup direction="horizontal" options={ANY_GENDER_OPTIONS} value={draftGender} onChange={setDraftGender} />
        </FilterSection>
        <FilterSection title="Screen Age">
          <ChipGroup multiSelect options={SCREEN_AGE_OPTIONS} value={draftAges} onChange={setDraftAges} />
        </FilterSection>
        <FilterSection title="Role & Has Reel">
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <MultiSelect label="Role" options={ROLE_TYPE_OPTIONS} value={draftRoles} onChange={setDraftRoles} placeholder="Any role" />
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
          <ChipGroup multiSelect options={PRODUCTION_TYPE_OPTIONS} value={draftTypes} onChange={setDraftTypes} />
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
              <MultiSelect label="Language" options={LANGUAGE_OPTIONS} value={draftLangs} onChange={setDraftLangs} placeholder="Any language" />
            </View>
            <View style={{ flex: 1 }}>
              <MultiSelect label="Cities" options={CITY_MULTI_OPTIONS} value={draftCities} onChange={setDraftCities} placeholder="All Cities" />
            </View>
          </View>
        </FilterSection>
      </FilterSheet>
    </View>
  );
}
