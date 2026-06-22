import {
  Button, ChipGroup, Divider, Header, Text, TextArea, TextField,
} from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const PRODUCTION_TYPES = ['Film', 'Web Series', 'OTT', 'Ad Film', 'Short Film', 'TV', 'Theatre'].map(
  (l) => ({ label: l, value: l }),
);
const GENDER_OPTIONS   = ['Male', 'Female', 'Any'].map((l) => ({ label: l, value: l }));
const LANG_OPTIONS     = ['Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Marathi', 'Bengali', 'English'].map(
  (l) => ({ label: l, value: l }),
);

export default function PostCasting() {
  const insets = useSafeAreaInsets();

  const [title,          setTitle]          = useState('');
  const [productionName, setProductionName] = useState('');
  const [productionType, setProductionType] = useState<string[]>([]);
  const [location,       setLocation]       = useState('');
  const [ageMin,         setAgeMin]         = useState('');
  const [ageMax,         setAgeMax]         = useState('');
  const [gender,         setGender]         = useState('');
  const [languages,      setLanguages]      = useState<string[]>([]);
  const [payRange,       setPayRange]       = useState('');
  const [deadline,       setDeadline]       = useState('');
  const [description,    setDescription]    = useState('');
  const [requirements,   setRequirements]   = useState('');

  const canPost =
    title.trim() &&
    productionName.trim() &&
    productionType.length > 0 &&
    location.trim() &&
    gender &&
    languages.length > 0 &&
    description.trim();

  const handlePost = () => {
    Alert.alert(
      'Casting Posted!',
      'Your casting call is now live. Actors can start applying.',
      [{ text: 'Done', onPress: () => router.back() }],
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{ flex: 1, backgroundColor: colorTokens['surface-subtle'], paddingTop: insets.top }}>
        <Header title="Post Casting Call" onBack={() => router.back()} />

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ padding: 20, gap: 24, paddingBottom: 120 }}
        >
          {/* Basic Info */}
          <View
            style={{
              backgroundColor: colorTokens['surface'],
              borderRadius:    16,
              padding:         16,
              gap:             16,
            }}
          >
            <Text variant="title" weight="semibold" className="text-neutral-high">
              Role Details
            </Text>
            <TextField
              label="Role Title"
              placeholder="e.g. Lead Male Actor – Romantic Drama"
              value={title}
              onChangeText={setTitle}
            />
            <TextField
              label="Production Name"
              placeholder="e.g. Horizon Films"
              value={productionName}
              onChangeText={setProductionName}
            />
            <View style={{ gap: 8 }}>
              <Text variant="label" weight="medium" className="text-neutral-subtle">
                Production Type
              </Text>
              <ChipGroup
                multiSelect
                options={PRODUCTION_TYPES}
                value={productionType}
                onChange={setProductionType}
              />
            </View>
          </View>

          {/* Requirements */}
          <View
            style={{
              backgroundColor: colorTokens['surface'],
              borderRadius:    16,
              padding:         16,
              gap:             16,
            }}
          >
            <Text variant="title" weight="semibold" className="text-neutral-high">
              Actor Requirements
            </Text>
            <View style={{ gap: 8 }}>
              <Text variant="label" weight="medium" className="text-neutral-subtle">
                Gender
              </Text>
              <ChipGroup
                options={GENDER_OPTIONS}
                value={gender}
                onChange={(v) => setGender(v)}
              />
            </View>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <TextField
                  label="Min Age"
                  placeholder="18"
                  value={ageMin}
                  onChangeText={setAgeMin}
                />
              </View>
              <View style={{ flex: 1 }}>
                <TextField
                  label="Max Age"
                  placeholder="40"
                  value={ageMax}
                  onChangeText={setAgeMax}
                />
              </View>
            </View>
            <View style={{ gap: 8 }}>
              <Text variant="label" weight="medium" className="text-neutral-subtle">
                Languages
              </Text>
              <ChipGroup
                multiSelect
                options={LANG_OPTIONS}
                value={languages}
                onChange={setLanguages}
              />
            </View>
          </View>

          {/* Logistics */}
          <View
            style={{
              backgroundColor: colorTokens['surface'],
              borderRadius:    16,
              padding:         16,
              gap:             16,
            }}
          >
            <Text variant="title" weight="semibold" className="text-neutral-high">
              Logistics
            </Text>
            <TextField
              label="Shoot Location"
              placeholder="e.g. Mumbai, Maharashtra"
              value={location}
              onChangeText={setLocation}
            />
            <TextField
              label="Pay Range"
              placeholder="e.g. ₹15,000–₹25,000/day"
              value={payRange}
              onChangeText={setPayRange}
            />
            <TextField
              label="Application Deadline"
              placeholder="e.g. Jun 30, 2026"
              value={deadline}
              onChangeText={setDeadline}
            />
          </View>

          {/* Description */}
          <View
            style={{
              backgroundColor: colorTokens['surface'],
              borderRadius:    16,
              padding:         16,
              gap:             16,
            }}
          >
            <Text variant="title" weight="semibold" className="text-neutral-high">
              Description
            </Text>
            <TextArea
              label="Role Description"
              placeholder="Describe the role, character, and project in detail…"
              value={description}
              onChangeText={setDescription}
              numberOfLines={5}
            />
            <Divider />
            <TextArea
              label="Special Requirements"
              placeholder="Any specific skills, experience, or attributes needed…"
              value={requirements}
              onChangeText={setRequirements}
              numberOfLines={4}
            />
          </View>
        </ScrollView>

        {/* Fixed footer */}
        <View
          style={{
            position:          'absolute',
            bottom:            0,
            left:              0,
            right:             0,
            paddingHorizontal: 20,
            paddingTop:        12,
            paddingBottom:     insets.bottom + 12,
            backgroundColor:   colorTokens['surface'],
            borderTopWidth:    1,
            borderTopColor:    colorTokens['neutral-faint'],
          }}
        >
          <Button
            variant="primary"
            size="md"
            label="Post Casting Call"
            onPress={handlePost}
            disabled={!canPost}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
