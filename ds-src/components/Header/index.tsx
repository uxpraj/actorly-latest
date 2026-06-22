import { ArrowLeft, Bell, LucideIcon } from "lucide-react-native";
import { Image, ImageSourcePropType, Pressable, Text, View } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from "react-native-svg";

import { colorTokens } from "../../theme/colors";
import { typographyTokens } from "../../theme/typography";

export interface HeaderProps {
  title: string;
  titleGradient?: boolean;
  logoSource?: ImageSourcePropType;
  onBack?: () => void;
  onNotification?: () => void;
  notificationCount?: number;
  rightAction?: { label: string; onPress: () => void; icon?: LucideIcon };
}

const t = typographyTokens as {
  fontFamily: Record<string, string[]>;
  fontSize: Record<string, [string, { lineHeight: string }]>;
};
const font = (key: string): string => t.fontFamily[key][0];
const fs   = (key: string): number => parseFloat(t.fontSize[key][0]);

export function Header({
  title,
  titleGradient = false,
  logoSource,
  onBack,
  onNotification,
  notificationCount = 0,
  rightAction,
}: HeaderProps) {
  return (
    <View
      style={{
        height: 56,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        backgroundColor: colorTokens["surface"],
      }}
    >
      {/* Left — back icon + title */}
      <View style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 12 }}>
        {onBack && (
          <Pressable onPress={onBack} hitSlop={8}>
            <ArrowLeft size={24} color={colorTokens["neutral-high"]} strokeWidth={2} />
          </Pressable>
        )}
        {logoSource ? (
          <Image
            source={logoSource}
            resizeMode="contain"
            accessibilityLabel={title}
            style={{ width: 84, height: 14 }}
          />
        ) : titleGradient ? (
          <Svg height={32} width={150}>
            <Defs>
              <LinearGradient id="hdrGrad" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor={colorTokens["primary-high"]} />
                <Stop offset="1" stopColor="#06b6d4" />
              </LinearGradient>
            </Defs>
            <SvgText
              x="0"
              y="24"
              fontFamily={font("logo")}
              fontSize={20}
              fontWeight="700"
              fill="url(#hdrGrad)"
            >
              {title}
            </SvgText>
          </Svg>
        ) : (
          <Text
            numberOfLines={1}
            style={{
              fontFamily: font("base-semibold"),
              fontSize:   fs("title"),
              color:      colorTokens["neutral-high"],
              flex: 1,
            }}
          >
            {title}
          </Text>
        )}
      </View>

      {/* Right — notification bell or text action */}
      <View style={{ alignItems: "flex-end" }}>
        {rightAction && (
          <Pressable onPress={rightAction.onPress} hitSlop={8} style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            {rightAction.icon && (
              <rightAction.icon size={16} color={colorTokens["primary-high"]} strokeWidth={2} />
            )}
            <Text
              style={{
                fontFamily: font("base-medium"),
                fontSize:   fs("body"),
                color:      colorTokens["primary-high"],
              }}
            >
              {rightAction.label}
            </Text>
          </Pressable>
        )}
        {onNotification && (
          <Pressable onPress={onNotification} hitSlop={8} style={{ position: "relative" }}>
            <Bell size={20} color={colorTokens["neutral-high"]} strokeWidth={2} />

            {notificationCount > 0 && (
              <View
                style={{
                  position: "absolute",
                  top: -4,
                  right: -4,
                  minWidth: 16,
                  height: 16,
                  borderRadius: 1000,
                  backgroundColor: colorTokens["primary-high"],
                  alignItems: "center",
                  justifyContent: "center",
                  paddingHorizontal: 3,
                }}
              >
                <Text
                  style={{
                    fontFamily: font("base-bold"),
                    fontSize: 9,
                    color: colorTokens["surface"],
                    lineHeight: 12,
                  }}
                >
                  {notificationCount > 99 ? "99+" : notificationCount}
                </Text>
              </View>
            )}
          </Pressable>
        )}
      </View>
    </View>
  );
}
