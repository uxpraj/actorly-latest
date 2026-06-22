import { Button, ChipGroup, Header, Text, TextArea, TextField } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { Clapperboard, Globe, Mail, MapPin, Pencil, Star, User, UserCheck } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockFilmmaker, mockMycastings } from '@/data/mock';

const TYPE_OPTIONS = ['Films', 'Web Series', 'OTT', 'Ad Films', 'Short Films', 'Theatre', 'TV']
  .map((l) => ({ label: l, value: l }));

const LANG_OPTIONS = ['Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Marathi', 'Bengali', 'Gujarati', 'Punjabi', 'English']
  .map((l) => ({ label: l, value: l }));

const HERO_BG   = '#FFFFFF';
const HERO_CARD = '#FFFFFF';

export default function FilmmakerProduction() {
  const insets = useSafeAreaInsets();
  const [isEditing, setIsEditing] = useState(false);

  const [fullName,        setFullName]        = useState(mockFilmmaker.fullName);
  const [productionHouse, setProductionHouse] = useState(mockFilmmaker.productionHouse);
  const [city,            setCity]            = useState(mockFilmmaker.location);
  const [productionTypes, setProductionTypes] = useState<string[]>(mockFilmmaker.productionTypes);
  const [languages,       setLanguages]       = useState<string[]>(mockFilmmaker.languages);
  const [about,           setAbout]           = useState(mockFilmmaker.about);

  const canSave = fullName.trim() && productionHouse.trim() && productionTypes.length > 0;

  const handleSave = () => {
    setIsEditing(false);
    Alert.alert('Saved', 'Your production profile has been updated.');
  };

  const initials = fullName.split(' ').map((w) => w[0]).slice(0, 2).join('');
  const activeCount = mockMycastings.filter((c) => c.status === 'active').length;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>

        {/* Header nav */}
        <View style={{ paddingTop: insets.top, backgroundColor: isEditing ? colorTokens['surface'] : HERO_BG }}>
          <Header
            title="Production"
            rightAction={
              isEditing
                ? { label: 'Cancel', onPress: () => setIsEditing(false) }
                : { label: 'Edit', icon: Pencil, onPress: () => setIsEditing(true) }
            }
          />
        </View>

        {isEditing ? (
          /* ── Edit form ──────────────────────────────────────────── */
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: 16, paddingBottom: 40, gap: 24 }}
          >
            <Text variant="title" weight="semibold" className="text-neutral-high">
              Your Production house details
            </Text>

            <TextField label="Full Name" value={fullName} onChangeText={setFullName} placeholder="Your name" />
            <TextField label="Production House / Studio" value={productionHouse} onChangeText={setProductionHouse} placeholder="e.g. Horizon Films" />
            <TextField label="City & State" value={city} onChangeText={setCity} placeholder="e.g. Mumbai, Maharashtra" />

            <Text variant="title" weight="semibold" className="text-neutral-high">Your Work</Text>

            <View style={{ gap: 8 }}>
              <Text variant="body" weight="medium" className="text-neutral-subtle">Production Types</Text>
              <ChipGroup multiSelect options={TYPE_OPTIONS} value={productionTypes} onChange={setProductionTypes} />
            </View>

            <View style={{ gap: 8 }}>
              <Text variant="body" weight="medium" className="text-neutral-subtle">Languages You Work In</Text>
              <ChipGroup multiSelect options={LANG_OPTIONS} value={languages} onChange={setLanguages} />
            </View>

            <TextArea
              label="About"
              value={about}
              onChangeText={(t) => t.length <= 300 && setAbout(t)}
              numberOfLines={5}
              maxLength={300}
              hint="Optional — tell actors about your work"
            />

            <Button variant="primary" size="md" label="Save Changes" disabled={!canSave} onPress={handleSave} />
          </ScrollView>
        ) : (
          /* ── Read-only profile ──────────────────────────────────── */
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

            {/* Hero identity block */}
            <View style={{ backgroundColor: HERO_BG, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28, gap: 16 }}>
              {/* Avatar */}
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                <View
                  style={{
                    width: 72, height: 72, borderRadius: 36,
                    backgroundColor: '#2563EB',
                    alignItems: 'center', justifyContent: 'center',
                    borderWidth: 3, borderColor: '#3B82F6',
                  }}
                >
                  <Clapperboard size={30} color="#fff" strokeWidth={1.8} />
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text weight="bold" style={{ fontSize: 20, color: '#0F172A' }}>{fullName}</Text>
                  <Text style={{ fontSize: 14, color: '#475569' }}>{productionHouse}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
                    <MapPin size={12} color="#64748B" strokeWidth={2} />
                    <Text style={{ fontSize: 12, color: '#64748B' }}>{city}</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Stats tiles */}
            <View style={{ flexDirection: 'row', marginHorizontal: 16, marginTop: 16, gap: 8 }}>
              <View style={{ flex: 1, backgroundColor: '#EEF4FF', borderRadius: 12, padding: 14, gap: 6, borderWidth: 1, borderColor: '#BFDBFE' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Clapperboard size={16} color="#2563EB" />
                  <Text weight="bold" style={{ fontSize: 28, color: '#2563EB' }}>{activeCount}</Text>
                </View>
                <Text variant="label" style={{ color: '#9CA3AF' }}>Active Castings</Text>
              </View>
              <View style={{ flex: 1, backgroundColor: '#EDFAF4', borderRadius: 12, padding: 14, gap: 6, borderWidth: 1, borderColor: '#BBF7D0' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <UserCheck size={16} color="#16A34A" />
                  <Text weight="bold" style={{ fontSize: 28, color: '#16A34A' }}>{mockFilmmaker.totalHires}</Text>
                </View>
                <Text variant="label" style={{ color: '#9CA3AF' }}>{'Total\nHires'}</Text>
              </View>
              <View style={{ flex: 1, backgroundColor: '#FFF7ED', borderRadius: 12, padding: 14, gap: 6, borderWidth: 1, borderColor: '#FDE68A' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Star size={16} color="#D97706" />
                  <Text weight="bold" style={{ fontSize: 28, color: '#D97706' }}>{mockMycastings.length}</Text>
                </View>
                <Text variant="label" style={{ color: '#9CA3AF' }}>Total Postings</Text>
              </View>
            </View>

            <View style={{ marginTop: 20, gap: 12, paddingHorizontal: 16 }}>

              {/* About */}
              {about.trim() ? (
                <View style={{ backgroundColor: colorTokens['surface'], borderRadius: 16, padding: 16, gap: 10, borderWidth: 1, borderColor: '#F1F5F9' }}>
                  <Text variant="body" weight="semibold" className="text-neutral-high">About</Text>
                  <Text variant="body" className="text-neutral-subtle" style={{ lineHeight: 22 }}>{about}</Text>
                </View>
              ) : null}

              {/* Production types */}
              <View style={{ backgroundColor: colorTokens['surface'], borderRadius: 16, padding: 16, gap: 12, borderWidth: 1, borderColor: '#F1F5F9' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Clapperboard size={16} color={colorTokens['primary-high']} strokeWidth={2} />
                  <Text variant="body" weight="semibold" className="text-neutral-high">Production Types</Text>
                </View>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {productionTypes.map((t) => (
                    <View
                      key={t}
                      style={{
                        paddingHorizontal: 12, paddingVertical: 5,
                        borderRadius: 1000,
                        backgroundColor: colorTokens['primary-disabled'],
                        borderWidth: 1, borderColor: colorTokens['primary-high'],
                      }}
                    >
                      <Text variant="label" weight="medium" style={{ color: colorTokens['primary-high'] }}>{t}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Languages */}
              <View style={{ backgroundColor: colorTokens['surface'], borderRadius: 16, padding: 16, gap: 12, borderWidth: 1, borderColor: '#F1F5F9' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Globe size={16} color={colorTokens['primary-high']} strokeWidth={2} />
                  <Text variant="body" weight="semibold" className="text-neutral-high">Languages</Text>
                </View>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {languages.map((l) => (
                    <View
                      key={l}
                      style={{
                        paddingHorizontal: 12, paddingVertical: 5,
                        borderRadius: 1000,
                        backgroundColor: '#F8FAFC',
                        borderWidth: 1, borderColor: '#E2E8F0',
                      }}
                    >
                      <Text variant="label" weight="medium" className="text-neutral-subtle">{l}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Contact details */}
              <View style={{ backgroundColor: colorTokens['surface'], borderRadius: 16, padding: 16, gap: 14, borderWidth: 1, borderColor: '#F1F5F9' }}>
                <Text variant="body" weight="semibold" className="text-neutral-high">Contact Details</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#EEF4FF', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={16} color={colorTokens['primary-high']} strokeWidth={2} />
                  </View>
                  <View style={{ gap: 2 }}>
                    <Text variant="label" style={{ color: '#9CA3AF' }}>Name</Text>
                    <Text variant="body" weight="medium" className="text-neutral-high">{fullName}</Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#EEF4FF', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={16} color={colorTokens['primary-high']} strokeWidth={2} />
                  </View>
                  <View style={{ gap: 2 }}>
                    <Text variant="label" style={{ color: '#9CA3AF' }}>Email</Text>
                    <Text variant="body" weight="medium" className="text-neutral-high">{mockFilmmaker.email}</Text>
                  </View>
                </View>
              </View>

            </View>
          </ScrollView>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
