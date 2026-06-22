import { Divider, Header, Text, Toggle } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { sp_n } from '@ds/theme/spacing';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface PrefItem {
  key:         string;
  label:       string;
  description: string;
}

const PUSH_PREFS: PrefItem[] = [
  { key: 'new_casting',    label: 'New Casting Matches',     description: 'Get notified when a new casting matches your profile.' },
  { key: 'shortlisted',    label: 'Shortlisted by Filmmaker', description: 'When a filmmaker shortlists you for a role.' },
  { key: 'app_status',     label: 'Application Updates',     description: 'Changes to the status of your applications.' },
  { key: 'profile_view',   label: 'Profile Views',           description: 'When a production house views your profile.' },
  { key: 'messages',       label: 'Messages & Invites',      description: 'Direct invitations and messages from filmmakers.' },
];

const EMAIL_PREFS: PrefItem[] = [
  { key: 'email_digest',   label: 'Weekly Digest',           description: 'A weekly summary of new castings and activity.' },
  { key: 'email_updates',  label: 'Product Updates',         description: 'News about new Actorly features and announcements.' },
  { key: 'email_tips',     label: 'Tips & Best Practices',   description: 'Occasional tips to improve your profile and chances.' },
];

export default function NotificationPreferences() {
  const insets = useSafeAreaInsets();

  const [pushMaster,  setPushMaster]  = useState(true);
  const [emailMaster, setEmailMaster] = useState(true);
  const [pushPrefs,   setPushPrefs]   = useState<Record<string, boolean>>(
    Object.fromEntries(PUSH_PREFS.map((p) => [p.key, true])),
  );
  const [emailPrefs, setEmailPrefs] = useState<Record<string, boolean>>(
    Object.fromEntries(EMAIL_PREFS.map((p) => [p.key, p.key === 'email_digest'])),
  );

  const togglePush  = (key: string) => setPushPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  const toggleEmail = (key: string) => setEmailPrefs((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface-subtle'], paddingTop: insets.top }}>
      <Header title="Notification Preferences" onBack={() => router.back()} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Push section */}
        <View
          style={{
            backgroundColor: colorTokens['surface'],
            marginTop:       sp_n(3),
            paddingHorizontal: sp_n(5),
            paddingVertical: sp_n(4),
            gap:             sp_n(4),
          }}
        >
          {/* Master push toggle */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, gap: 2, marginRight: 16 }}>
              <Text variant="body" weight="semibold" className="text-neutral-high">Push Notifications</Text>
              <Text variant="label" className="text-neutral-muted">
                Enable or disable all push notifications
              </Text>
            </View>
            <Toggle value={pushMaster} onValueChange={setPushMaster} />
          </View>

          {pushMaster && (
            <>
              <Divider />
              <View style={{ gap: sp_n(4), opacity: pushMaster ? 1 : 0.4 }}>
                {PUSH_PREFS.map((pref, i) => (
                  <View key={pref.key}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <View style={{ flex: 1, gap: 2, marginRight: 16 }}>
                        <Text variant="body" weight="medium" className="text-neutral-high">{pref.label}</Text>
                        <Text variant="label" className="text-neutral-muted">{pref.description}</Text>
                      </View>
                      <Toggle
                        value={pushPrefs[pref.key] ?? true}
                        onValueChange={() => togglePush(pref.key)}
                      />
                    </View>
                    {i < PUSH_PREFS.length - 1 && <><View style={{ height: sp_n(4) }} /><Divider /></>}
                  </View>
                ))}
              </View>
            </>
          )}
        </View>

        {/* Email section */}
        <View
          style={{
            backgroundColor: colorTokens['surface'],
            marginTop:       sp_n(3),
            paddingHorizontal: sp_n(5),
            paddingVertical: sp_n(4),
            gap:             sp_n(4),
          }}
        >
          {/* Master email toggle */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, gap: 2, marginRight: 16 }}>
              <Text variant="body" weight="semibold" className="text-neutral-high">Email Notifications</Text>
              <Text variant="label" className="text-neutral-muted">
                Enable or disable all email notifications
              </Text>
            </View>
            <Toggle value={emailMaster} onValueChange={setEmailMaster} />
          </View>

          {emailMaster && (
            <>
              <Divider />
              <View style={{ gap: sp_n(4) }}>
                {EMAIL_PREFS.map((pref, i) => (
                  <View key={pref.key}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <View style={{ flex: 1, gap: 2, marginRight: 16 }}>
                        <Text variant="body" weight="medium" className="text-neutral-high">{pref.label}</Text>
                        <Text variant="label" className="text-neutral-muted">{pref.description}</Text>
                      </View>
                      <Toggle
                        value={emailPrefs[pref.key] ?? false}
                        onValueChange={() => toggleEmail(pref.key)}
                      />
                    </View>
                    {i < EMAIL_PREFS.length - 1 && <><View style={{ height: sp_n(4) }} /><Divider /></>}
                  </View>
                ))}
              </View>
            </>
          )}
        </View>

        <Text
          variant="caption"
          className="text-neutral-muted text-center"
          style={{ marginTop: sp_n(5), paddingHorizontal: sp_n(5) }}
        >
          You can also manage notifications in your device Settings → Actorly.
        </Text>
      </ScrollView>
    </View>
  );
}
