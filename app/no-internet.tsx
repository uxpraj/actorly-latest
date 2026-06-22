import { Button, Text } from '@ds';
import { colorTokens } from '@ds/theme/colors';
import { sp_n } from '@ds/theme/spacing';
import { WifiOff } from 'lucide-react-native';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
  onRetry?: () => void;
}

export default function NoInternet({ onRetry }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex:            1,
        backgroundColor: colorTokens['surface'],
        alignItems:      'center',
        justifyContent:  'center',
        paddingHorizontal: sp_n(8),
        paddingTop:      insets.top,
        paddingBottom:   insets.bottom + sp_n(4),
        gap:             sp_n(5),
      }}
    >
      {/* Icon */}
      <View
        style={{
          width:           80,
          height:          80,
          borderRadius:    1000,
          backgroundColor: colorTokens['surface-subtle'],
          alignItems:      'center',
          justifyContent:  'center',
        }}
      >
        <WifiOff size={36} color={colorTokens['neutral-muted']} strokeWidth={1.5} />
      </View>

      {/* Copy */}
      <View style={{ alignItems: 'center', gap: sp_n(2) }}>
        <Text variant="headline" weight="bold" className="text-neutral-high text-center">
          No Internet Connection
        </Text>
        <Text
          variant="body"
          className="text-neutral-muted text-center"
          style={{ lineHeight: 22, maxWidth: 280 }}
        >
          Check your Wi-Fi or mobile data and try again. Your work is saved locally.
        </Text>
      </View>

      <Button
        variant="primary"
        size="md"
        label="Try Again"
        onPress={onRetry ?? (() => {})}
      />
    </View>
  );
}
