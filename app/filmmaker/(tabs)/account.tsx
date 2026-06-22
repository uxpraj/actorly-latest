import { AccountListItem, Avatar, Badge, Divider, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import {
  Bell, Briefcase, HelpCircle, LogOut, MessageCircle,
  Shield, Star, Trash2, Users,
} from 'lucide-react-native';
import { router } from 'expo-router';
import { Alert, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockFilmmaker } from '@/data/mock';

export default function FilmmakerAccount() {
  const insets = useSafeAreaInsets();

  const handleLogout = () =>
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => router.replace('/(onboarding)/sign-in') },
    ]);

  const handleDelete = () =>
    Alert.alert('Delete Account', 'This is permanent and cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => {} },
    ]);

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface-subtle'], paddingTop: insets.top }}>
      {/* Page header */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical:   16,
          backgroundColor:   colorTokens['surface'],
          borderBottomWidth: 1,
          borderBottomColor: colorTokens['neutral-faint'],
        }}
      >
        <Text variant="headline" weight="bold" className="text-neutral-high">Account</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32, gap: 20 }}
      >
        {/* Profile card */}
        <View
          style={{
            marginHorizontal: 16,
            backgroundColor:  colorTokens['surface'],
            borderRadius:     20,
            borderWidth:      1,
            borderColor:      colorTokens['neutral-faint'],
            padding:          24,
            alignItems:       'center',
            gap:              12,
            shadowColor:      colorTokens['shadow'],
            shadowOffset:     { width: 0, height: 2 },
            shadowOpacity:    0.06,
            shadowRadius:     8,
            elevation:        2,
          }}
        >
          <Avatar name={mockFilmmaker.fullName} size="xl" />
          <View style={{ alignItems: 'center', gap: 4 }}>
            <Text variant="title" weight="bold" className="text-neutral-high">
              {mockFilmmaker.fullName}
            </Text>
            <Text variant="body" className="text-neutral-muted">
              {mockFilmmaker.productionHouse}
            </Text>
            <View style={{ marginTop: 4 }}>
              <Badge
                label={mockFilmmaker.isPremium ? '✦ Spotlight Pro' : 'Free Plan'}
                variant={mockFilmmaker.isPremium ? 'warning' : 'neutral'}
                appearance="subtle"
              />
            </View>
          </View>
        </View>

        {/* Main sections */}
        <View
          style={{
            marginHorizontal: 16,
            backgroundColor:  colorTokens['surface'],
            borderRadius:     16,
            borderWidth:      1,
            borderColor:      colorTokens['neutral-faint'],
            overflow:         'hidden',
          }}
        >
          <AccountListItem
            icon={Briefcase}
            label="My Castings"
            onPress={() => router.push('/filmmaker/(tabs)/castings')}
          />
          <Divider />
          <AccountListItem
            icon={Users}
            label="Shortlisted Talent"
            onPress={() => router.push('/filmmaker/shortlisted')}
          />
          <Divider />
          <AccountListItem
            icon={Bell}
            label="Notification Preferences"
            onPress={() => router.push('/notification-preferences')}
          />
          <Divider />
          <AccountListItem
            icon={Shield}
            label="Privacy & Security"
            onPress={() => {}}
          />
        </View>

        {/* Support */}
        <View
          style={{
            marginHorizontal: 16,
            backgroundColor:  colorTokens['surface'],
            borderRadius:     16,
            borderWidth:      1,
            borderColor:      colorTokens['neutral-faint'],
            overflow:         'hidden',
          }}
        >
          <AccountListItem
            icon={HelpCircle}
            label="Help & Support"
            onPress={() => router.push('/help')}
          />
          <Divider />
          <AccountListItem
            icon={Star}
            label="Rate Actorly"
            onPress={() => {}}
          />
          <Divider />
          <AccountListItem
            icon={MessageCircle}
            label="Terms of Service"
            onPress={() => {}}
          />
          <Divider />
          <AccountListItem
            icon={Shield}
            label="Privacy Policy"
            onPress={() => {}}
          />
        </View>

        {/* Danger zone */}
        <View
          style={{
            marginHorizontal: 16,
            backgroundColor:  colorTokens['surface'],
            borderRadius:     16,
            borderWidth:      1,
            borderColor:      colorTokens['neutral-faint'],
            overflow:         'hidden',
          }}
        >
          <AccountListItem
            icon={LogOut}
            label="Log Out"
            onPress={handleLogout}
            destructive
          />
          <Divider />
          <AccountListItem
            icon={Trash2}
            label="Delete Account"
            onPress={handleDelete}
            destructive
            showChevron={false}
          />
        </View>

        <Text variant="caption" className="text-neutral-muted text-center">
          Actorly v1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}
