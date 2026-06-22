import { View } from "react-native";

import { colorTokens } from "../../theme/colors";
import { spacingTokens } from "../../theme/spacing";

const sp = spacingTokens as Record<number, string>;
const sp_n = (key: number): number => parseFloat(sp[key]);

export interface PagerDotsProps {
  count: number;
  activeIndex: number;
  activeColor?: string;
  inactiveColor?: string;
}

export function PagerDots({
  count,
  activeIndex,
  activeColor   = colorTokens["primary-high"],
  inactiveColor = colorTokens["neutral-faint"],
}: PagerDotsProps) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: sp_n(8) }}>
      {Array.from({ length: count }).map((_, i) => {
        const active = i === activeIndex;
        return (
          <View
            key={i}
            style={{
              width:        active ? sp_n(24) : sp_n(8),
              height:       sp_n(8),
              borderRadius: 1000,
              backgroundColor: active ? activeColor : inactiveColor,
            }}
          />
        );
      })}
    </View>
  );
}
