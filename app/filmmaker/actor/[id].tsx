import React from 'react';
import { Button, SegmentedControl, Tag, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { ArrowLeft, ExternalLink, Play } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, ScrollView, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockActorProfiles, SKIN_TONE_COLORS } from '@/data/mock';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1, gap: 2 }}>
      <Text variant="caption" className="text-neutral-muted">{label}</Text>
      <Text variant="label" weight="semibold" className="text-neutral-high">{value}</Text>
    </View>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{
      borderRadius: 16, borderWidth: 1,
      borderColor: colorTokens['neutral-faint'],
      padding: 16, gap: 12,
      backgroundColor: colorTokens['surface'],
    }}>
      <Text variant="label" weight="semibold" className="text-neutral-muted">{title.toUpperCase()}</Text>
      {children}
    </View>
  );
}

export default function ActorProfileFilmmaker() {
  const insets = useSafeAreaInsets();
  const { id }  = useLocalSearchParams<{ id: string }>();
  const actor   = mockActorProfiles.find((a) => a.id === id) ?? mockActorProfiles[0];

  const [isShortlisted, setIsShortlisted] = useState(actor.isShortlisted);
  const [activeTab, setActiveTab]         = useState<'details' | 'reels'>('details');

  const handleInvite = () =>
    Alert.alert(
      'Invite to Audition',
      `Send an audition invite to ${actor.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send Invite', onPress: () => {} },
      ]
    );

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'], paddingTop: insets.top }}>
      {/* Header */}
      <View style={{
        paddingHorizontal: 16,
        paddingVertical:   12,
      }}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 4, alignSelf: 'flex-start' }}>
          <ArrowLeft size={22} color={colorTokens['neutral-high']} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Lookbook Photos */}
        <View style={{ paddingHorizontal: 16, gap: 12 }}>
          <View style={{ gap: 2 }}>
            <Text variant="headline" weight="bold" className="text-neutral-high">Lookbook Photos</Text>
            <Text variant="body" className="text-neutral-muted">
              Cover, Straight, left and right profile photos.
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ height: 135 }}
            contentContainerStyle={{ gap: 10 }}
          >
            {actor.photos.map((uri, i) => (
              <TouchableOpacity
                key={i}
                style={{
                  width:           135,
                  height:          135,
                  borderRadius:    12,
                  overflow:        'hidden',
                  backgroundColor: colorTokens['surface-subtle'],
                }}
              >
                <Image source={{ uri }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                {i === 0 && (
                  <View style={{
                    position:        'absolute',
                    bottom:          0,
                    left:            0,
                    right:           0,
                    backgroundColor: colorTokens['primary-high'],
                    paddingVertical: 6,
                    alignItems:      'center',
                  }}>
                    <Text variant="label" weight="medium" className="text-white">Cover Photo</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={{ paddingHorizontal: 16, marginTop: 20 }}>
          <SegmentedControl
            options={[
              { label: 'Actor Details', value: 'details' },
              { label: 'Actor Reels',   value: 'reels'   },
            ]}
            value={activeTab}
            onChange={(v) => setActiveTab(v as 'details' | 'reels')}
          />
        </View>

        {/* Tab content */}
        <View style={{ paddingHorizontal: 16, paddingTop: 20, gap: 16 }}>
          {activeTab === 'details' ? (
            <>
              {/* Stat tiles */}
              <View style={{ flexDirection: 'row', gap: 10 }}>
                {[
                  { label: 'Screen Age', value: `${actor.screenAge} yrs`, bg: '#EEF4FF', border: '#BFDBFE' },
                  { label: 'Height',     value: actor.height ?? '—',       bg: '#EDFAF4', border: '#BBF7D0' },
                  { label: 'Experience', value: actor.experience,           bg: '#FFF7ED', border: '#FDE68A' },
                ].map((tile) => (
                  <View key={tile.label} style={{
                    flex:            1,
                    borderRadius:    14,
                    padding:         12,
                    gap:             4,
                    backgroundColor: tile.bg,
                    borderWidth:     1,
                    borderColor:     tile.border,
                  }}>
                    <Text variant="caption" className="text-neutral-muted">{tile.label}</Text>
                    <Text variant="label" weight="semibold" className="text-neutral-high" numberOfLines={1}>{tile.value}</Text>
                  </View>
                ))}
              </View>

              {/* Identity */}
              <SectionCard title="Identity">
                <View style={{ flexDirection: 'row', gap: 12 }}>
                  <InfoRow label="Stage Name" value={actor.name} />
                  <InfoRow label="Location"   value={actor.location}         />
                </View>
              </SectionCard>

              {/* Personal Info */}
              <SectionCard title="Personal Info">
                <View style={{ flexDirection: 'row', gap: 12 }}>
                  <InfoRow label="Gender"    value={actor.gender}   />
                  <InfoRow label="Body Type" value={actor.bodyType} />
                  <View style={{ flex: 1, gap: 6 }}>
                    <Text variant="caption" className="text-neutral-muted">Skin Tone</Text>
                    <View style={{
                      width: 36, height: 12, borderRadius: 4,
                      backgroundColor: SKIN_TONE_COLORS[actor.skinTone ?? ''] ?? colorTokens['neutral-faint'],
                    }} />
                  </View>
                </View>
              </SectionCard>

              {/* Languages */}
              <SectionCard title="Languages">
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {actor.languages.map((l) => <Tag key={l} label={l} />)}
                </View>
              </SectionCard>

              {/* About */}
              <SectionCard title="About">
                <Text variant="body" className="text-neutral-subtle leading-[22px]">
                  {actor.aboutMe}
                </Text>
              </SectionCard>

              {/* Work Types */}
              <SectionCard title="Work Types">
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {actor.workTypes.map((w) => <Tag key={w} label={w} />)}
                </View>
              </SectionCard>
            </>
          ) : (
            actor.reelUrl ? (
              <TouchableOpacity
                style={{
                  flexDirection:   'row',
                  alignItems:      'center',
                  gap:             12,
                  padding:         16,
                  backgroundColor: colorTokens['surface-subtle'],
                  borderRadius:    12,
                  borderWidth:     1,
                  borderColor:     colorTokens['neutral-faint'],
                }}
              >
                <View style={{
                  width:           44,
                  height:          44,
                  borderRadius:    1000,
                  backgroundColor: colorTokens['primary-high'],
                  alignItems:      'center',
                  justifyContent:  'center',
                }}>
                  <Play size={18} color={colorTokens['surface']} strokeWidth={2} fill={colorTokens['surface']} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text variant="body" weight="medium" className="text-neutral-high">View Acting Reel</Text>
                  <Text variant="label" className="text-neutral-muted" numberOfLines={1}>{actor.reelUrl}</Text>
                </View>
                <ExternalLink size={16} color={colorTokens['neutral-muted']} strokeWidth={2} />
              </TouchableOpacity>
            ) : (
              <View style={{
                padding:         32,
                alignItems:      'center',
                backgroundColor: colorTokens['surface-subtle'],
                borderRadius:    16,
                borderWidth:     1,
                borderColor:     colorTokens['neutral-faint'],
              }}>
                <Text variant="body" className="text-neutral-muted text-center">No reel uploaded yet.</Text>
              </View>
            )
          )}
        </View>
      </ScrollView>

      {/* Fixed action bar */}
      <View style={{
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
        flexDirection:     'row',
        gap:               10,
      }}>
        <View style={{ flex: 1 }}>
          <Button
            variant={isShortlisted ? 'outline' : 'ghost'}
            size="md"
            label={isShortlisted ? 'Shortlisted' : 'Shortlist'}
            onPress={() => setIsShortlisted((p) => !p)}
          />
        </View>
        <View style={{ flex: 2 }}>
          <Button
            variant="primary"
            size="md"
            label="Invite to Audition"
            onPress={handleInvite}
          />
        </View>
      </View>
    </View>
  );
}
