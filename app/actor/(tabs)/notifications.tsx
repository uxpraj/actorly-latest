import { EmptyState, IconBadge, NotificationItem, Text, TextLink } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import type { LucideIcon } from 'lucide-react-native';
import { Bell, Briefcase, Star, TrendingUp, Eye } from 'lucide-react-native';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mockNotifications } from '@/data/mock';

const TYPE_ICONS: Record<string, LucideIcon> = {
  view:      Eye,
  shortlist: Star,
  match:     Briefcase,
  tip:       TrendingUp,
};

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <View style={{ flex: 1, backgroundColor: colorTokens['surface-subtle'], paddingTop: insets.top }}>
      {/* Header */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical:   16,
          backgroundColor:   colorTokens['surface'],
          borderBottomWidth: 1,
          borderBottomColor: colorTokens['neutral-faint'],
          flexDirection:     'row',
          alignItems:        'center',
          justifyContent:    'space-between',
        }}
      >
        <Text variant="headline" weight="bold" className="text-neutral-high">Notifications</Text>
        {unreadCount > 0 && (
          <TextLink size="label" onPress={markAllRead}>Mark all read</TextLink>
        )}
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        ItemSeparatorComponent={() => (
          <View style={{ height: 1, backgroundColor: colorTokens['neutral-faint'] }} />
        )}
        ListEmptyComponent={
          <View style={{ flex: 1 }}>
            <EmptyState
              title="No notifications yet"
              description="You'll be notified when filmmakers view your profile or shortlist you."
              icon={Bell}
            />
          </View>
        }
        renderItem={({ item }) => (
          <NotificationItem
            title={item.title}
            body={item.body}
            time={item.time}
            read={item.read}
            icon={
              <IconBadge
                icon={TYPE_ICONS[item.type] ?? Bell}
                color="neutral"
                size="md"
              />
            }
            onPress={() => {}}
          />
        )}
      />
    </View>
  );
}
