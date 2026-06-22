import { Pressable, Text, View } from "react-native";

import { colorTokens } from "../../theme/colors";
import { spacingTokens } from "../../theme/spacing";
import { typographyTokens } from "../../theme/typography";

const t = typographyTokens as {
  fontFamily: Record<string, string[]>;
  fontSize:   Record<string, [string, { lineHeight: string }]>;
};
const font = (key: string): string => t.fontFamily[key][0];
const fs   = (key: string): number => parseFloat(t.fontSize[key][0]);
const lh   = (key: string): number => parseFloat(t.fontSize[key][1].lineHeight);

const sp = spacingTokens as Record<number, string>;
const sp_n = (key: number): number => parseFloat(sp[key]);

export interface NotificationItemProps {
  title:   string;
  body?:   string;
  time:    string;
  read?:   boolean;
  icon?:   React.ReactNode;
  onPress?: () => void;
}

export function NotificationItem({
  title,
  body,
  time,
  read    = false,
  icon,
  onPress,
}: NotificationItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection:   "row",
        alignItems:      "flex-start",
        gap:             sp_n(12),
        paddingVertical: sp_n(16),
        paddingHorizontal: sp_n(20),
        backgroundColor: read
          ? colorTokens["surface"]
          : colorTokens["primary-ghost"],
        opacity: pressed ? 0.8 : 1,
      })}
    >
      {/* Icon container */}
      <View
        style={{
          width:           sp_n(40),
          height:          sp_n(40),
          borderRadius:    1000,
          backgroundColor: icon
            ? colorTokens["primary-disabled"]
            : colorTokens["surface-subtle"],
          alignItems:      "center",
          justifyContent:  "center",
          flexShrink:      0,
        }}
      >
        {icon}
      </View>

      {/* Content */}
      <View style={{ flex: 1, gap: sp_n(4) }}>
        {/* Title row + unread dot */}
        <View
          style={{
            flexDirection:  "row",
            justifyContent: "space-between",
            alignItems:     "flex-start",
            gap:            sp_n(8),
          }}
        >
          <Text
            numberOfLines={2}
            style={{
              flex:       1,
              fontFamily: read ? font("base") : font("base-semibold"),
              fontSize:   fs("body"),
              lineHeight: lh("body"),
              color:      colorTokens["neutral-high"],
            }}
          >
            {title}
          </Text>

          {!read && (
            <View
              style={{
                width:           sp_n(8),
                height:          sp_n(8),
                borderRadius:    1000,
                backgroundColor: colorTokens["primary-high"],
                marginTop:       sp_n(6),
                flexShrink:      0,
              }}
            />
          )}
        </View>

        {body && (
          <Text
            numberOfLines={2}
            style={{
              fontFamily: font("base"),
              fontSize:   fs("body"),
              lineHeight: lh("body"),
              color:      colorTokens["neutral-subtle"],
            }}
          >
            {body}
          </Text>
        )}

        <Text
          style={{
            fontFamily: font("base"),
            fontSize:   fs("label"),
            lineHeight: lh("label"),
            color:      colorTokens["neutral-muted"],
            marginTop:  sp_n(4),
          }}
        >
          {time}
        </Text>
      </View>
    </Pressable>
  );
}
