import { Button, Divider, IconBadge, IconButton, rupee, Text, TextLink } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import {
  Check, Crown, Eye, Search, Star, TrendingUp, X, Zap,
} from 'lucide-react-native';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const BENEFITS = [
  { icon: Search,     text: 'Appear first in filmmaker search results' },
  { icon: Eye,        text: 'See exactly who viewed your profile'      },
  { icon: Zap,        text: 'Unlimited casting applications'           },
  { icon: TrendingUp, text: 'Profile view analytics & bar charts'      },
  { icon: Star,       text: 'Insider casting tips & early access'      },
  { icon: Crown,      text: 'Priority support from our team'           },
];

const COMPARISON = [
  { feature: 'Apply to castings',          free: true,  premium: true  },
  { feature: 'Basic profile',              free: true,  premium: true  },
  { feature: 'Appear in search',           free: true,  premium: true  },
  { feature: 'Priority search ranking',    free: false, premium: true  },
  { feature: 'Profile view insights',      free: false, premium: true  },
  { feature: 'Unlimited applications',     free: false, premium: true  },
  { feature: 'Insider tips',               free: false, premium: true  },
];

export default function PremiumUpgrade() {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface'] }}>
      {/* Close */}
      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 16 }}>
        <IconButton
          icon={<X size={20} color={colorTokens['neutral-high']} strokeWidth={2} />}
          variant="ghost"
          size="md"
          onPress={() => router.back()}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24, paddingBottom: 40, gap: 28 }}
      >
        {/* Hero */}
        <View style={{ alignItems: 'center', gap: 16 }}>
          <IconBadge icon={Crown} color="warning" size="xl" />
          <View style={{ alignItems: 'center', gap: 6 }}>
            <Text variant="headline" weight="bold" className="text-neutral-high text-center">
              Spotlight Premium
            </Text>
            <Text variant="body" className="text-neutral-subtle text-center">
              Stand out from 10,000+ actors. Get seen first by filmmakers.
            </Text>
          </View>
        </View>

        {/* Benefits */}
        <View style={{ gap: 12 }}>
          {BENEFITS.map((b, i) => (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <IconBadge icon={b.icon} color="primary" size="md" />
              <Text variant="body" className="text-neutral-high" style={{ flex: 1 }}>
                {b.text}
              </Text>
            </View>
          ))}
        </View>

        <Divider />

        {/* Comparison table */}
        <View style={{ gap: 0 }}>
          <View
            style={{
              flexDirection:   'row',
              paddingHorizontal: 12,
              paddingVertical:   10,
              backgroundColor: colorTokens['surface-subtle'],
              borderRadius:    8,
              marginBottom:    2,
            }}
          >
            <Text variant="label" weight="semibold" className="text-neutral-muted" style={{ flex: 1 }}>
              FEATURE
            </Text>
            <Text variant="label" weight="semibold" className="text-neutral-muted" style={{ width: 60, textAlign: 'center' }}>
              FREE
            </Text>
            <Text variant="label" weight="semibold" className="text-primary-high" style={{ width: 80, textAlign: 'center' }}>
              PREMIUM
            </Text>
          </View>

          {COMPARISON.map((row, i) => (
            <View
              key={i}
              style={{
                flexDirection:   'row',
                alignItems:      'center',
                paddingHorizontal: 12,
                paddingVertical:   12,
                borderBottomWidth: i < COMPARISON.length - 1 ? 1 : 0,
                borderBottomColor: colorTokens['neutral-faint'],
              }}
            >
              <Text variant="body" className="text-neutral-high" style={{ flex: 1 }}>
                {row.feature}
              </Text>
              <View style={{ width: 60, alignItems: 'center' }}>
                {row.free
                  ? <Check size={16} color={colorTokens['success']} strokeWidth={2.5} />
                  : <X     size={16} color={colorTokens['neutral-disabled']} strokeWidth={2} />
                }
              </View>
              <View style={{ width: 80, alignItems: 'center' }}>
                <Check size={16} color={colorTokens['primary-high']} strokeWidth={2.5} />
              </View>
            </View>
          ))}
        </View>

        {/* Price + CTA */}
        <View
          style={{
            backgroundColor: colorTokens['primary-high'],
            borderRadius:    16,
            padding:         24,
            alignItems:      'center',
            gap:             16,
          }}
        >
          <View style={{ alignItems: 'center', gap: 4 }}>
            <Text variant="hero" weight="bold" className="text-white">{rupee('₹150', 'bold')}</Text>
            <Text variant="body" className="text-white" style={{ opacity: 0.85 }}>
              per month · cancel anytime
            </Text>
          </View>
          <Button
            variant="outline"
            size="md"
            label="Subscribe Now"
            onPress={() => {}}
          />
        </View>

        <View style={{ alignItems: 'center', gap: 6 }}>
          <TextLink size="label" onPress={() => {}}>Restore Purchase</TextLink>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4 }}>
            <Text variant="caption" className="text-neutral-muted">By subscribing you agree to our</Text>
            <TextLink size="label" onPress={() => {}}>Terms</TextLink>
            <Text variant="caption" className="text-neutral-muted">and</Text>
            <TextLink size="label" onPress={() => {}}>Privacy Policy</TextLink>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
