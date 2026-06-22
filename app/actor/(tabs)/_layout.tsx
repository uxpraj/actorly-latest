import { BottomNav } from '@ds';
import type { NavTab } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { BriefcaseBusiness, Clapperboard, Home, User } from 'lucide-react-native';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TABS: NavTab[] = [
  { key: 'index',         label: 'Home',        icon: Home             },
  { key: 'opportunities', label: 'Opportunity', icon: BriefcaseBusiness },
  { key: 'portfolio',     label: 'Portfolio',   icon: Clapperboard      },
  { key: 'account',       label: 'Account',     icon: User             },
];

interface TabBarProps {
  state:      { routes: { name: string; key: string }[]; index: number };
  navigation: { navigate: (name: string) => void };
}

function CustomTabBar({ state, navigation }: TabBarProps) {
  const insets    = useSafeAreaInsets();
  const activeKey = state.routes[state.index].name;

  return (
    <View style={{ paddingBottom: insets.bottom + 8, paddingTop: 8, backgroundColor: colorTokens['surface'], borderTopWidth: 0.4, borderTopColor: '#D1D5DB' }}>
      <BottomNav
        tabs={TABS}
        activeKey={activeKey}
        onTabPress={(key) => navigation.navigate(key)}
      />
    </View>
  );
}

export default function ActorTabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    />
  );
}
