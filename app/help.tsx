import { Button, Divider, Header, IconBadge, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { sp_n } from '@ds/theme/spacing';
import { ChevronDown, ChevronRight, Mail, MessageCircle } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface FAQ {
  q: string;
  a: string;
}

const FAQS: FAQ[] = [
  {
    q: 'How do I apply to a casting call?',
    a: 'Go to the Opportunities tab, browse available castings, tap on one you like and press "Apply Now". Make sure your profile is complete before applying to increase your chances.',
  },
  {
    q: 'How do I complete my actor profile?',
    a: 'Head to your Account tab and tap on your name or "Complete Profile". Fill in your personal details, upload photos, add your reel link, and set your work preferences.',
  },
  {
    q: 'What is Spotlight Pro?',
    a: 'Spotlight Pro is our premium subscription that gives actors priority placement in filmmaker searches, advanced analytics, unlimited applications, and a verified badge on your profile.',
  },
  {
    q: 'How does the search work for filmmakers?',
    a: 'Filmmakers can search actors by name, location, language, gender, age range, body type, and experience level. Actors with complete profiles and Spotlight Pro appear at the top.',
  },
  {
    q: 'Can I withdraw an application?',
    a: 'You can contact the production house directly through the casting detail page. Once an application is submitted, it cannot be automatically withdrawn, but you can send a message.',
  },
  {
    q: 'How do I report inappropriate content?',
    a: 'Tap on any casting call or profile and use the "Report" option in the overflow menu (⋯). Our team reviews all reports within 24 hours.',
  },
  {
    q: 'Is my personal data safe?',
    a: 'Yes. We follow industry-standard encryption and never sell your personal data to third parties. You can review our full Privacy Policy from the Account settings.',
  },
];

function FAQItem({ faq }: { faq: FAQ }) {
  const [open, setOpen] = useState(false);
  return (
    <Pressable onPress={() => setOpen((p) => !p)}>
      {({ pressed }) => (
        <View
          style={{
            backgroundColor: pressed ? colorTokens['surface-subtle'] : colorTokens['surface'],
            paddingHorizontal: sp_n(5),
            paddingVertical:   sp_n(4),
            gap:               sp_n(3),
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <Text
              variant="body"
              weight="medium"
              className="text-neutral-high"
              style={{ flex: 1 }}
            >
              {faq.q}
            </Text>
            {open
              ? <ChevronDown size={16} color={colorTokens['neutral-muted']} strokeWidth={2} />
              : <ChevronRight size={16} color={colorTokens['neutral-muted']} strokeWidth={2} />
            }
          </View>
          {open && (
            <Text variant="body" className="text-neutral-muted" style={{ lineHeight: 22 }}>
              {faq.a}
            </Text>
          )}
        </View>
      )}
    </Pressable>
  );
}

export default function HelpSupport() {
  const insets = useSafeAreaInsets();

  const handleEmail = () =>
    Alert.alert('Contact Support', 'Send us an email at support@actorly.in', [{ text: 'OK' }]);

  const handleChat = () =>
    Alert.alert('Live Chat', 'Live chat support will be available in the next update.', [{ text: 'OK' }]);

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface-subtle'], paddingTop: insets.top }}>
      <Header title="Help & Support" onBack={() => router.back()} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Contact cards */}
        <View
          style={{
            paddingHorizontal: sp_n(4),
            paddingVertical:   sp_n(4),
            flexDirection:     'row',
            gap:               sp_n(3),
          }}
        >
          <Pressable
            onPress={handleEmail}
            style={({ pressed }) => ({
              flex:            1,
              backgroundColor: pressed ? colorTokens['surface-subtle'] : colorTokens['surface'],
              borderRadius:    16,
              padding:         sp_n(4),
              alignItems:      'center',
              gap:             sp_n(2),
              borderWidth:     1,
              borderColor:     colorTokens['neutral-faint'],
            })}
          >
            <IconBadge icon={Mail} color="primary" size="lg" />
            <Text variant="body" weight="semibold" className="text-neutral-high">Email Us</Text>
            <Text variant="label" className="text-neutral-muted text-center">
              support@actorly.in
            </Text>
          </Pressable>

          <Pressable
            onPress={handleChat}
            style={({ pressed }) => ({
              flex:            1,
              backgroundColor: pressed ? colorTokens['surface-subtle'] : colorTokens['surface'],
              borderRadius:    16,
              padding:         sp_n(4),
              alignItems:      'center',
              gap:             sp_n(2),
              borderWidth:     1,
              borderColor:     colorTokens['neutral-faint'],
            })}
          >
            <IconBadge icon={MessageCircle} color="success" size="lg" />
            <Text variant="body" weight="semibold" className="text-neutral-high">Live Chat</Text>
            <Text variant="label" className="text-neutral-muted text-center">
              Mon–Fri, 9am–6pm
            </Text>
          </Pressable>
        </View>

        {/* FAQ */}
        <View style={{ paddingHorizontal: sp_n(4), marginBottom: sp_n(2) }}>
          <Text variant="title" weight="semibold" className="text-neutral-high">
            Frequently Asked Questions
          </Text>
        </View>

        <View
          style={{
            backgroundColor: colorTokens['surface'],
            borderRadius:    16,
            marginHorizontal: sp_n(4),
            overflow:        'hidden',
          }}
        >
          {FAQS.map((faq, i) => (
            <View key={faq.q}>
              <FAQItem faq={faq} />
              {i < FAQS.length - 1 && <Divider />}
            </View>
          ))}
        </View>

        {/* Still need help */}
        <View
          style={{
            marginHorizontal: sp_n(4),
            marginTop:        sp_n(4),
            backgroundColor:  colorTokens['surface'],
            borderRadius:     16,
            padding:          sp_n(5),
            gap:              sp_n(3),
            alignItems:       'center',
          }}
        >
          <Text variant="body" weight="semibold" className="text-neutral-high">
            Still need help?
          </Text>
          <Text variant="label" className="text-neutral-muted text-center">
            Our support team usually responds within 24 hours.
          </Text>
          <Button
            variant="primary"
            size="sm"
            label="Contact Support"
            onPress={handleEmail}
          />
        </View>
      </ScrollView>
    </View>
  );
}
