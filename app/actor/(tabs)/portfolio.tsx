import {
  Button, ChipGroup, ColorSwatchGroup, DatePickerInput, Header,
  PhotoUploadSlot, RadioGroup, SegmentedControl, Select, Text, TextArea, TextField,
} from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { Pencil } from 'lucide-react-native';
import { ReactNode, useState } from 'react';
import { Alert, Image, Linking, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockActor, SKIN_TONE_OPTIONS, SKIN_TONE_COLORS } from '@/data/mock';

const GENDER_OPTIONS = ['Male', 'Female', 'Other'].map((l) => ({ label: l, value: l }));

const LANGUAGE_OPTIONS = [
  'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam',
  'Marathi', 'Bengali', 'Gujarati', 'Punjabi', 'Odia', 'English',
].map((l) => ({ label: l, value: l }));

const BODY_TYPE_OPTIONS = ['Slim', 'Athletic', 'Average', 'Heavy'].map((l) => ({ label: l, value: l }));

const EXPERIENCE_OPTIONS = [
  { label: 'Fresher',         value: 'Fresher'         },
  { label: 'Some Experience', value: 'Some Experience' },
  { label: 'Experienced',     value: 'Experienced'     },
];

const WORK_TYPE_OPTIONS = [
  'Films', 'TV', 'Web Series', 'OTT', 'Ad Films', 'Theatre', 'Short Films', 'None',
].map((l) => ({ label: l, value: l }));

const CITY_STATE_OPTIONS = [
  'Mumbai, Maharashtra', 'Delhi, NCR', 'Bengaluru, Karnataka', 'Chennai, Tamil Nadu',
  'Hyderabad, Telangana', 'Kolkata, West Bengal', 'Pune, Maharashtra', 'Ahmedabad, Gujarat',
].map((l) => ({ label: l, value: l }));

const PHOTO_SLOTS = [
  { source: require('@/assets/lookboard/1.jpg'), isPrimary: true,  primaryLabel: 'Cover Photo', emptyLabel: 'Cover\nPhoto'    },
  { source: require('@/assets/lookboard/3.jpg'), isPrimary: false, primaryLabel: undefined,      emptyLabel: 'Straight'       },
  { source: require('@/assets/lookboard/2.jpg'), isPrimary: false, primaryLabel: undefined,      emptyLabel: 'Left\nProfile'  },
  { source: require('@/assets/lookboard/4.jpg'), isPrimary: false, primaryLabel: undefined,      emptyLabel: 'Right\nProfile' },
];

const REELS = [
  { url: 'https://youtube.com/shorts/Mol5nWy-dug', thumb: 'https://img.youtube.com/vi/Mol5nWy-dug/maxresdefault.jpg' },
  { url: 'https://youtube.com/shorts/Xg3G2BppCj8', thumb: 'https://img.youtube.com/vi/Xg3G2BppCj8/maxresdefault.jpg' },
  { url: 'https://youtube.com/shorts/8SPg5oEuvlA',  thumb: 'https://img.youtube.com/vi/8SPg5oEuvlA/maxresdefault.jpg'  },
  { url: 'https://youtube.com/shorts/8KNtII4EQac', thumb: 'https://img.youtube.com/vi/8KNtII4EQac/maxresdefault.jpg' },
];

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1, gap: 4 }}>
      <Text variant="caption" className="text-neutral-muted">{label}</Text>
      <Text variant="body" weight="medium" className="text-neutral-high" numberOfLines={1}>{value}</Text>
    </View>
  );
}

function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{
      borderRadius: 16, borderWidth: 1, borderColor: colorTokens['neutral-faint'],
      padding: 16, gap: 12, backgroundColor: colorTokens['surface'],
    }}>
      <Text variant="label" weight="semibold" className="text-neutral-muted">{title.toUpperCase()}</Text>
      {children}
    </View>
  );
}

export default function Portfolio() {
  const insets = useSafeAreaInsets();
  const a = mockActor;

  const [isEditing,  setIsEditing]  = useState(false);
  const [activeTab,  setActiveTab]  = useState('details');
  const [stageName,  setStageName]  = useState(a.stageName);
  const [dob,        setDob]        = useState<Date | undefined>(undefined);
  const [gender,     setGender]     = useState(a.gender);
  const [city,       setCity]       = useState(a.location);
  const [languages,  setLanguages]  = useState<string[]>(a.languages);
  const [screenAge,  setScreenAge]  = useState(String(a.screenAge));
  const [height,     setHeight]     = useState(a.height);
  const [skinTone,   setSkinTone]   = useState(a.skinTone);
  const [bodyType,   setBodyType]   = useState(a.bodyType);
  const [experience, setExperience] = useState(a.experience);
  const [workTypes,  setWorkTypes]  = useState<string[]>(a.workTypes);
  const [aboutMe,    setAboutMe]    = useState(a.aboutMe);

  const handleSave = () => {
    Alert.alert('Saved', 'Your portfolio has been updated.');
    setIsEditing(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'], paddingTop: insets.top }}>
      <Header
        title="Portfolio"
        rightAction={isEditing
          ? { label: 'Cancel', onPress: () => setIsEditing(false) }
          : { label: 'Edit', icon: Pencil, onPress: () => setIsEditing(true) }
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 16, paddingBottom: 40, gap: 24 }}
      >
        {/* Lookbook photos */}
        <View style={{ gap: 10 }}>
          <Text variant="title" weight="semibold" className="text-neutral-high">Lookbook Photos</Text>
          <Text variant="body" className="text-neutral-subtle">
            Cover, Straight, left and right profile photos.
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ height: 135 }}
            contentContainerStyle={{ gap: 10 }}
          >
            {PHOTO_SLOTS.map((slot, i) => (
              <View key={i} style={{ width: 135, height: 135 }}>
                <PhotoUploadSlot
                  source={slot.source}
                  isPrimary={slot.isPrimary}
                  primaryLabel={slot.primaryLabel}
                  emptyLabel={slot.emptyLabel}
                  aspectRatio={1}
                  onPress={() => {}}
                />
              </View>
            ))}
          </ScrollView>
        </View>

        <SegmentedControl
          options={[
            { label: 'Actor Details', value: 'details' },
            { label: 'Actor Reels',   value: 'reels'   },
          ]}
          value={activeTab}
          onChange={setActiveTab}
        />

        {/* ── DETAILS TAB ── */}
        {activeTab === 'details' && (
          isEditing ? (
            <>
              <TextField
                label="Stage Name"
                placeholder="Name you perform under"
                value={stageName}
                onChangeText={setStageName}
                hint="Optional — leave blank if you use your real name"
              />

              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <TextField
                    label="Screen Age"
                    value={screenAge}
                    onChangeText={setScreenAge}
                    hint="The age you can portray"
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <DatePickerInput
                    label="Date of Birth"
                    placeholder="Select date"
                    value={dob}
                    onChange={setDob}
                    maxDate={new Date()}
                  />
                </View>
              </View>

              <View style={{ gap: 8 }}>
                <Text variant="body" weight="medium" className="text-neutral-subtle">Gender</Text>
                <RadioGroup options={GENDER_OPTIONS} value={gender} onChange={setGender} direction="horizontal" />
              </View>

              <TextField label="Height" value={height} onChangeText={setHeight} hint="Optional" />

              <View style={{ gap: 8 }}>
                <Text variant="body" weight="medium" className="text-neutral-subtle">Skin Tone</Text>
                <ColorSwatchGroup options={SKIN_TONE_OPTIONS} value={skinTone} onChange={setSkinTone} />
              </View>

              <View style={{ gap: 8 }}>
                <Text variant="body" weight="medium" className="text-neutral-subtle">Body Type</Text>
                <RadioGroup options={BODY_TYPE_OPTIONS} value={bodyType} onChange={setBodyType} direction="horizontal" />
              </View>

              <View style={{ gap: 8 }}>
                <Text variant="body" weight="medium" className="text-neutral-subtle">Experience Level</Text>
                <RadioGroup options={EXPERIENCE_OPTIONS} value={experience} onChange={setExperience} />
              </View>

              <View style={{ gap: 8 }}>
                <Text variant="body" weight="medium" className="text-neutral-subtle">Languages Known</Text>
                <ChipGroup options={LANGUAGE_OPTIONS} multiSelect value={languages} onChange={setLanguages} />
              </View>

              <Select
                label="City & State"
                options={CITY_STATE_OPTIONS}
                value={city}
                onChange={setCity}
                placeholder="Select your city & state"
              />

              <View style={{ gap: 8 }}>
                <Text variant="body" weight="medium" className="text-neutral-subtle">Work Types Done</Text>
                <ChipGroup options={WORK_TYPE_OPTIONS} multiSelect value={workTypes} onChange={setWorkTypes} />
              </View>

              <TextArea
                label="About Me"
                value={aboutMe}
                onChangeText={(t) => t.length <= 300 && setAboutMe(t)}
                numberOfLines={5}
                maxLength={300}
                hint="Optional"
              />

              <Button variant="primary" size="md" label="Save Changes" onPress={handleSave} />
            </>
          ) : (
            <>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                {[
                  { label: 'Screen Age', value: `${screenAge} yrs`, bg: '#EEF4FF', border: '#BFDBFE' },
                  { label: 'Height',     value: height,              bg: '#EDFAF4', border: '#BBF7D0' },
                  { label: 'Experience', value: experience,          bg: '#FFF7ED', border: '#FDE68A' },
                ].map((tile) => (
                  <View key={tile.label} style={{
                    flex: 1, borderRadius: 14, padding: 12, gap: 4,
                    backgroundColor: tile.bg, borderWidth: 1, borderColor: tile.border,
                  }}>
                    <Text variant="caption" className="text-neutral-muted">{tile.label}</Text>
                    <Text variant="label" weight="semibold" className="text-neutral-high" numberOfLines={1}>{tile.value}</Text>
                  </View>
                ))}
              </View>

              <SectionCard title="Identity">
                <View style={{ flexDirection: 'row', gap: 12 }}>
                  <InfoRow label="Stage Name" value={stageName || '—'} />
                  <InfoRow label="Location"   value={city}             />
                </View>
              </SectionCard>

              <SectionCard title="Personal Info">
                <View style={{ flexDirection: 'row', gap: 12 }}>
                  <InfoRow label="Gender"    value={gender}   />
                  <InfoRow label="Body Type" value={bodyType} />
                  <View style={{ flex: 1, gap: 6 }}>
                    <Text variant="caption" className="text-neutral-muted">Skin Tone</Text>
                    <View style={{
                      width: 36, height: 12, borderRadius: 4,
                      backgroundColor: SKIN_TONE_COLORS[skinTone] ?? colorTokens['neutral-faint'],
                    }} />
                  </View>
                </View>
              </SectionCard>

              <SectionCard title="Languages">
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {languages.map((lang) => (
                    <View key={lang} style={{
                      paddingHorizontal: 12, paddingVertical: 6,
                      borderRadius: 1000, backgroundColor: '#EEF4FF',
                      borderWidth: 1, borderColor: '#BFDBFE',
                    }}>
                      <Text variant="label" weight="medium" className="text-primary-high">{lang}</Text>
                    </View>
                  ))}
                </View>
              </SectionCard>

              <SectionCard title="Work Types">
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {workTypes.map((wt) => (
                    <View key={wt} style={{
                      paddingHorizontal: 12, paddingVertical: 6,
                      borderRadius: 1000, backgroundColor: colorTokens['surface-subtle'],
                      borderWidth: 1, borderColor: colorTokens['neutral-faint'],
                    }}>
                      <Text variant="label" weight="medium" className="text-neutral-high">{wt}</Text>
                    </View>
                  ))}
                </View>
              </SectionCard>

              <SectionCard title="About Me">
                <Text variant="body" className="text-neutral-subtle">{aboutMe}</Text>
              </SectionCard>
            </>
          )
        )}

        {/* ── REELS TAB ── */}
        {activeTab === 'reels' && (
          <View style={{ gap: 10 }}>
            {[[0, 1], [2, 3]].map((row, rowIdx) => (
              <View key={rowIdx} style={{ flexDirection: 'row', gap: 10 }}>
                {row.map((i) => (
                  <Pressable
                    key={i}
                    onPress={() => Linking.openURL(REELS[i].url)}
                    style={{
                      flex: 1, borderRadius: 12, overflow: 'hidden',
                      borderWidth: 1, borderColor: colorTokens['neutral-faint'],
                      aspectRatio: 9 / 16,
                    }}
                  >
                    <Image
                      source={{ uri: REELS[i].thumb }}
                      style={{ width: '100%', height: '100%' }}
                      resizeMode="cover"
                    />
                    <View style={{
                      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <View style={{
                        width: 44, height: 44, borderRadius: 22,
                        backgroundColor: 'rgba(0,0,0,0.6)',
                        alignItems: 'center', justifyContent: 'center',
                      }}>
                        <View style={{
                          width: 0, height: 0,
                          borderTopWidth: 8, borderBottomWidth: 8, borderLeftWidth: 14,
                          borderTopColor: 'transparent', borderBottomColor: 'transparent',
                          borderLeftColor: '#fff', marginLeft: 3,
                        }} />
                      </View>
                    </View>
                  </Pressable>
                ))}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
