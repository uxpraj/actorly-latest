import {
  Button, ChipGroup, Header, PhotoUploadSlot, RadioGroup,
  Text, TextArea, TextField,
} from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockActor } from '@/data/mock';

const GENDER_OPTIONS   = ['Male', 'Female', 'Other'].map((l) => ({ label: l, value: l }));
const LANGUAGE_OPTIONS = ['Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Marathi', 'Bengali', 'Gujarati', 'Punjabi', 'English']
  .map((l) => ({ label: l, value: l }));
const BODY_TYPE_OPTIONS = ['Slim', 'Athletic', 'Average', 'Heavy'].map((l) => ({ label: l, value: l }));
const EXPERIENCE_OPTIONS = [
  { label: 'Fresher',         value: 'Fresher'         },
  { label: 'Some Experience', value: 'Some Experience' },
  { label: 'Experienced',     value: 'Experienced'     },
];
const WORK_TYPE_OPTIONS = ['Films', 'TV', 'Web Series', 'OTT', 'Ad Films', 'Theatre', 'Short Films']
  .map((l) => ({ label: l, value: l }));

export default function EditProfile() {
  const insets = useSafeAreaInsets();
  const a = mockActor;

  const [fullName,    setFullName]    = useState(a.fullName);
  const [stageName,   setStageName]   = useState(a.stageName);
  const [city,        setCity]        = useState(a.location);
  const [gender,      setGender]      = useState(a.gender);
  const [languages,   setLanguages]   = useState<string[]>(a.languages);
  const [screenAge,   setScreenAge]   = useState(String(a.screenAge));
  const [height,      setHeight]      = useState(a.height);
  const [bodyType,    setBodyType]    = useState(a.bodyType);
  const [experience,  setExperience]  = useState(a.experience);
  const [workTypes,   setWorkTypes]   = useState<string[]>(a.workTypes);
  const [aboutMe,     setAboutMe]     = useState(a.aboutMe);

  const handleSave = () => {
    router.back();
  };

  const handleDiscard = () =>
    Alert.alert('Discard changes?', 'Your edits will be lost.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: () => router.back() },
    ]);

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'], paddingTop: insets.top }}>
      <Header
        title="Edit Profile"
        onBack={handleDiscard}
        rightAction={{ label: 'Save', onPress: handleSave }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 20, paddingBottom: 60, gap: 24 }}
      >
        {/* Photos */}
        <View style={{ gap: 10 }}>
          <Text variant="title" weight="semibold" className="text-neutral-high">Photos</Text>
          <View style={{ flexDirection: 'row', gap: 10, height: 180 }}>
            {a.photos.map((uri, i) => (
              <PhotoUploadSlot
                key={i}
                uri={uri}
                isPrimary={i === 0}
                emptyLabel={i === 0 ? 'Primary\nPhoto' : `Photo ${i + 1}`}
                onPress={() => {}}
              />
            ))}
          </View>
        </View>

        {/* Basic info */}
        <TextField label="Full Name"   value={fullName}  onChangeText={setFullName} />
        <TextField label="Stage Name"  value={stageName} onChangeText={setStageName} hint="Optional" />
        <TextField label="City & State" value={city}    onChangeText={setCity} />

        <View style={{ gap: 8 }}>
          <Text variant="body" weight="medium" className="text-neutral-subtle">Gender</Text>
          <ChipGroup options={GENDER_OPTIONS} value={gender} onChange={setGender} />
        </View>

        <View style={{ gap: 8 }}>
          <Text variant="body" weight="medium" className="text-neutral-subtle">Languages</Text>
          <ChipGroup options={LANGUAGE_OPTIONS} multiSelect value={languages} onChange={setLanguages} />
        </View>

        {/* Professional */}
        <TextField label="Screen Age" value={screenAge} onChangeText={setScreenAge}
          hint="The age you can convincingly portray on screen." />
        <TextField label="Height"     value={height}    onChangeText={setHeight} hint="Optional" />

        <View style={{ gap: 8 }}>
          <Text variant="body" weight="medium" className="text-neutral-subtle">Body Type</Text>
          <ChipGroup options={BODY_TYPE_OPTIONS} value={bodyType} onChange={setBodyType} />
        </View>

        <View style={{ gap: 8 }}>
          <Text variant="body" weight="medium" className="text-neutral-subtle">Experience Level</Text>
          <RadioGroup options={EXPERIENCE_OPTIONS} value={experience} onChange={setExperience} />
        </View>

        <View style={{ gap: 8 }}>
          <Text variant="body" weight="medium" className="text-neutral-subtle">Work Types</Text>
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
      </ScrollView>
    </View>
  );
}
