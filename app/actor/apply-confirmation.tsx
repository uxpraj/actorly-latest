import { Button, IconBadge, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { CheckCircle, ChevronRight, Clock, Eye, Star } from 'lucide-react-native';
import { router } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const STEPS = [
  { icon: Eye,          text: 'The production house will review your profile.' },
  { icon: Clock,        text: 'You\'ll be notified if they view your application.' },
  { icon: Star,         text: 'Shortlisted actors are contacted for auditions.' },
];

export default function ApplyConfirmation() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex:              1,
        backgroundColor:   colorTokens['surface'],
        paddingTop:        insets.top,
        paddingBottom:     insets.bottom + 24,
        paddingHorizontal: 24,
      }}
    >
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 32 }}>
        {/* Success icon */}
        <IconBadge icon={CheckCircle} color="success" size="xl" />

        {/* Headline */}
        <View style={{ alignItems: 'center', gap: 8 }}>
          <Text variant="headline" weight="bold" className="text-neutral-high text-center">
            Application Submitted!
          </Text>
          <Text variant="body" className="text-neutral-subtle text-center">
            Your profile has been sent to the production house. Good luck!
          </Text>
        </View>

        {/* What happens next */}
        <View
          style={{
            width:           '100%',
            backgroundColor: colorTokens['surface-subtle'],
            borderRadius:    16,
            padding:         20,
            gap:             16,
          }}
        >
          <Text variant="label" weight="semibold" className="text-neutral-muted">
            WHAT HAPPENS NEXT
          </Text>
          {STEPS.map((step, i) => (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
              <IconBadge icon={step.icon} color="primary" size="sm" />
              <Text variant="body" className="text-neutral-subtle" style={{ flex: 1, paddingTop: 6 }}>
                {step.text}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Actions */}
      <View style={{ gap: 12 }}>
        <Button
          variant="primary"
          size="md"
          label="View My Applications"
          onPress={() => router.replace('/actor/(tabs)/opportunities')}
        />
        <Button
          variant="ghost"
          size="md"
          label="Browse More Castings"
          onPress={() => router.replace('/actor/(tabs)/opportunities')}
        />
      </View>
    </View>
  );
}
