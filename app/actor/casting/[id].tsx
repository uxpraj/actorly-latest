import { Badge, Button, Divider, Header, Icon, rupee, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import {
  Banknote, Briefcase, Calendar, Clock, Languages,
  MapPin, Share2, Users,
} from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockCastings } from '@/data/mock';

function MetaRow({ icon, label }: { icon: any; label: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <icon.type
        {...icon.props}
        size={16}
        color={colorTokens['neutral-muted']}
        strokeWidth={2}
      />
      <Text variant="body" className="text-neutral-subtle">{label}</Text>
    </View>
  );
}

export default function CastingDetail() {
  const insets = useSafeAreaInsets();
  const { id }  = useLocalSearchParams<{ id: string }>();
  const casting = mockCastings.find((c) => c.id === id) ?? mockCastings[0];

  const handleApply = () => router.push('/actor/apply-confirmation');

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'] }}>
      <View style={{ paddingTop: insets.top }}>
        <Header
          title="Role Details"
          onBack={() => router.back()}
          rightAction={{ label: 'Share', onPress: () => {} }}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 120, gap: 20 }}
      >
        {/* Title + badges */}
        <View style={{ gap: 10 }}>
          <Text variant="headline" weight="bold" className="text-neutral-high">
            {casting.title}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {casting.isNew && (
              <Badge label="New" variant="primary" appearance="subtle" />
            )}
            <Badge label={casting.productionType} variant="neutral" appearance="subtle" />
            <Badge label={casting.language}        variant="info"    appearance="subtle" />
          </View>
        </View>

        <Divider />

        {/* Meta info grid */}
        <View style={{ gap: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <MapPin size={16} color={colorTokens['neutral-muted']} strokeWidth={2} />
            <Text variant="body" className="text-neutral-subtle">{casting.location}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Users size={16} color={colorTokens['neutral-muted']} strokeWidth={2} />
            <Text variant="body" className="text-neutral-subtle">
              {casting.ageRange} · {casting.gender}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Languages size={16} color={colorTokens['neutral-muted']} strokeWidth={2} />
            <Text variant="body" className="text-neutral-subtle">{casting.language}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Banknote size={16} color={colorTokens['neutral-muted']} strokeWidth={2} />
            <Text variant="body" className="text-neutral-subtle">{rupee(casting.payRange, 'regular')}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Calendar size={16} color={colorTokens['neutral-muted']} strokeWidth={2} />
            <Text variant="body" className="text-neutral-subtle">
              Posted {casting.postedDate}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Clock size={16} color={colorTokens['error']} strokeWidth={2} />
            <Text variant="body" style={{ color: colorTokens['error'] }}>
              Deadline: {casting.deadline}
            </Text>
          </View>
        </View>

        <Divider />

        {/* About the Role */}
        <View style={{ gap: 8 }}>
          <Text variant="title" weight="semibold" className="text-neutral-high">
            About the Role
          </Text>
          <Text variant="body" className="text-neutral-subtle" style={{ lineHeight: 22 }}>
            {casting.description}
          </Text>
        </View>

        {/* Requirements */}
        <View style={{ gap: 8 }}>
          <Text variant="title" weight="semibold" className="text-neutral-high">
            Requirements
          </Text>
          <Text variant="body" className="text-neutral-subtle" style={{ lineHeight: 22 }}>
            {casting.requirements}
          </Text>
        </View>

        <Divider />

        {/* About Production */}
        <View
          style={{
            backgroundColor: colorTokens['surface-subtle'],
            borderRadius:    12,
            padding:         16,
            gap:             6,
          }}
        >
          <Text variant="label" weight="medium" className="text-neutral-muted">
            Production House
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Briefcase size={16} color={colorTokens['neutral-subtle']} strokeWidth={2} />
            <Text variant="title" weight="semibold" className="text-neutral-high">
              {casting.productionName}
            </Text>
          </View>
          <Text variant="body" className="text-neutral-muted">{casting.productionType}</Text>
        </View>
      </ScrollView>

      {/* Fixed Apply CTA */}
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
          label="Apply Now"
          onPress={handleApply}
        />
      </View>
    </View>
  );
}
