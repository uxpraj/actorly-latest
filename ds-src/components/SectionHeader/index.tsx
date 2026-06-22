import { Pressable, Text, View } from "react-native";

import { colorTokens } from "../../theme/colors";
import { typographyTokens } from "../../theme/typography";

const t = typographyTokens as {
  fontFamily: Record<string, string[]>;
  fontSize:   Record<string, [string, { lineHeight: string }]>;
};
const font = (key: string): string => t.fontFamily[key][0];
const fs   = (key: string): number => parseFloat(t.fontSize[key][0]);
const lh   = (key: string): number => parseFloat(t.fontSize[key][1].lineHeight);

export interface SectionHeaderAction {
  label: string;
  onPress: () => void;
}

export interface SectionHeaderProps {
  title: string;
  action?: SectionHeaderAction;
}

export function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <View
      style={{
        flexDirection:  "row",
        justifyContent: "space-between",
        alignItems:     "center",
      }}
    >
      <Text
        style={{
          fontFamily: font("heading-semibold"),
          fontSize:   fs("title"),
          lineHeight: lh("title"),
          color:      colorTokens["neutral-high"],
        }}
      >
        {title}
      </Text>

      {action && (
        <Pressable
          onPress={action.onPress}
          style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
        >
          <Text
            style={{
              fontFamily: font("base-medium"),
              fontSize:   fs("body"),
              lineHeight: lh("body"),
              color:      colorTokens["primary-high"],
            }}
          >
            {action.label}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
