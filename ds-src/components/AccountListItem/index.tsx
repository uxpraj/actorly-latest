import { Pressable, View } from "react-native";
import { ChevronRight } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";

import { colorTokens } from "../../theme/colors";
import { Text } from "../Text";

export interface AccountListItemProps {
  icon: LucideIcon;
  label: string;
  onPress?: () => void;
  destructive?: boolean;
  showChevron?: boolean;
  rightElement?: React.ReactNode;
}

export function AccountListItem({
  icon: IconComp,
  label,
  onPress,
  destructive  = false,
  showChevron  = true,
  rightElement,
}: AccountListItemProps) {
  const iconColor = destructive ? colorTokens["error"] : colorTokens["neutral-subtle"];

  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-14 px-20 py-14 active:bg-surface-subtle"
    >
      <IconComp size={20} color={iconColor} strokeWidth={2} />

      <View style={{ flex: 1 }}>
        <Text
          variant="body"
          className={destructive ? "text-error" : "text-neutral-high"}
        >
          {label}
        </Text>
      </View>

      {rightElement}

      {showChevron && !destructive && (
        <ChevronRight size={16} color={colorTokens["neutral-muted"]} strokeWidth={2} />
      )}
    </Pressable>
  );
}
