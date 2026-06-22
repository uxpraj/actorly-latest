import { Pressable, Text } from "react-native";

import { colorTokens } from "../../theme/colors";
import { typographyTokens } from "../../theme/typography";

const t = typographyTokens as {
  fontFamily: Record<string, string[]>;
  fontSize:   Record<string, [string, { lineHeight: string }]>;
};
const font = (key: string): string => t.fontFamily[key][0];
const fs   = (key: string): number => parseFloat(t.fontSize[key][0]);
const lh   = (key: string): number => parseFloat(t.fontSize[key][1].lineHeight);

type TextLinkSize = "label" | "body" | "title" | "display";

export interface TextLinkProps {
  children: React.ReactNode;
  onPress?: () => void;
  size?: TextLinkSize;
  underline?: boolean;
}

export function TextLink({
  children,
  onPress,
  size      = "body",
  underline = false,
}: TextLinkProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
    >
      <Text
        style={{
          color:              colorTokens["primary-high"],
          fontFamily:         font("base-medium"),
          fontSize:           fs(size),
          lineHeight:         lh(size),
          textDecorationLine: underline ? "underline" : "none",
        }}
      >
        {children}
      </Text>
    </Pressable>
  );
}
