import React from 'react';
import { Avatar, Badge, Button, Divider, ProgressBar, Tag, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import {
  ArrowLeft, Edit, ExternalLink, Play,
} from 'lucide-react-native';
import { router } from 'expo-router';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockActor, SKIN_TONE_COLORS } from '@/data/mock';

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

export default function ActorProfile() {
  const insets = useSafeAreaInsets();
  const actor  = mockActor;

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'] }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Primary photo hero */}
        <View style={{ height: 340, backgroundColor: colorTokens['surface-subtle'] }}>
          {actor.photos[0] ? (
            <Image
              source={{ uri: actor.photos[0] }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          ) : (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Avatar name={actor.fullName} size="xl" />
            </View>
          )}

          {/* Back + Edit overlay */}
          <View
            style={{
              position:        'absolute',
              top:             insets.top + 8,
              left:            0,
              right:           0,
              paddingHorizontal: 16,
              flexDirection:   'row',
              justifyContent:  'space-between',
            }}
          >
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                width:           40,
                height:          40,
                borderRadius:    1000,
                backgroundColor: 'rgba(0,0,0,0.4)',
                alignItems:      'center',
                justifyContent:  'center',
              }}
            >
              <ArrowLeft size={20} color={colorTokens['surface']} strokeWidth={2} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/actor/edit-profile')}
              style={{
                paddingHorizontal: 14,
                paddingVertical:   8,
                borderRadius:      1000,
                backgroundColor:   'rgba(0,0,0,0.4)',
                flexDirection:     'row',
                alignItems:        'center',
                gap:               6,
              }}
            >
              <Edit size={14} color={colorTokens['surface']} strokeWidth={2} />
              <Text variant="label" weight="medium" className="text-white">Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ padding: 20, gap: 20 }}>
          {/* Name + badges */}
          <View style={{ gap: 6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text variant="headline" weight="bold" className="text-neutral-high">
                {actor.fullName}
              </Text>
              {actor.isPremium && (
                <Badge label="Premium" variant="warning" appearance="subtle" size="sm" />
              )}
            </View>
          </View>

          {/* Details pills */}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            <Tag label={`Age ${actor.screenAge}`} />
            <Tag label={actor.height} />
            <Tag label={actor.experience} />
          </View>

          {/* Identity */}
          <SectionCard title="Identity">
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <InfoRow label="Stage Name" value={actor.stageName ?? '—'} />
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
                  backgroundColor: SKIN_TONE_COLORS[actor.skinTone] ?? colorTokens['neutral-faint'],
                }} />
              </View>
            </View>
          </SectionCard>

          {/* Languages */}
          <View style={{ gap: 8 }}>
            <Text variant="label" weight="semibold" className="text-neutral-muted">LANGUAGES</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {actor.languages.map((l) => <Tag key={l} label={l} />)}
            </View>
          </View>

          <Divider />

          {/* About */}
          <View style={{ gap: 8 }}>
            <Text variant="title" weight="semibold" className="text-neutral-high">About</Text>
            <Text variant="body" className="text-neutral-subtle leading-[22px]">
              {actor.aboutMe}
            </Text>
          </View>

          {/* Work Types */}
          <View style={{ gap: 8 }}>
            <Text variant="title" weight="semibold" className="text-neutral-high">Work Types</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {actor.workTypes.map((w) => <Tag key={w} label={w} />)}
            </View>
          </View>

          <Divider />

          {/* Photos grid */}
          <View style={{ gap: 10 }}>
            <Text variant="title" weight="semibold" className="text-neutral-high">Photos</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {actor.photos.map((uri, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => uri && router.push({ pathname: '/actor/photo-viewer', params: { index: i } } as any)}
                  style={{
                    flex:            1,
                    aspectRatio:     1,
                    borderRadius:    12,
                    overflow:        'hidden',
                    backgroundColor: colorTokens['surface-subtle'],
                  }}
                >
                  {uri ? (
                    <Image source={{ uri }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                  ) : (
                    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                      <Text variant="caption" className="text-neutral-muted">Empty</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Reel */}
          {actor.reelUrl && (
            <View style={{ gap: 10 }}>
              <Text variant="title" weight="semibold" className="text-neutral-high">Reel</Text>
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
                <View
                  style={{
                    width:           44,
                    height:          44,
                    borderRadius:    1000,
                    backgroundColor: colorTokens['primary-high'],
                    alignItems:      'center',
                    justifyContent:  'center',
                  }}
                >
                  <Play size={18} color={colorTokens['surface']} strokeWidth={2} fill={colorTokens['surface']} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text variant="body" weight="medium" className="text-neutral-high">
                    View Acting Reel
                  </Text>
                  <Text variant="label" className="text-neutral-muted" numberOfLines={1}>
                    {actor.reelUrl}
                  </Text>
                </View>
                <ExternalLink size={16} color={colorTokens['neutral-muted']} strokeWidth={2} />
              </TouchableOpacity>
            </View>
          )}

          <Divider />

          {/* Profile completion nudge */}
          <View
            style={{
              backgroundColor: colorTokens['surface-subtle'],
              borderRadius:    12,
              padding:         16,
              gap:             10,
              borderWidth:     1,
              borderColor:     colorTokens['neutral-faint'],
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="label" weight="medium" className="text-neutral-subtle">
                Profile Completion
              </Text>
              <Text variant="label" weight="bold" className="text-primary-high">
                {actor.profileCompletion}%
              </Text>
            </View>
            <ProgressBar value={actor.profileCompletion} size="sm" />
            <Button
              variant="outline"
              size="sm"
              label="Complete Your Profile"
              onPress={() => router.push('/actor/edit-profile')}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
