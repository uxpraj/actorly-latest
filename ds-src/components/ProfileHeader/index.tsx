import { Pressable, Text, View } from "react-native";
import { MapPin, Pencil } from "lucide-react-native";

import { colorTokens } from "../../theme/colors";
import { spacingTokens } from "../../theme/spacing";
import { radiusTokens } from "../../theme/radius";
import { typographyTokens } from "../../theme/typography";
import { Avatar } from "../Avatar";
import { Icon } from "../Icon";

const t = typographyTokens as {
  fontFamily: Record<string, string[]>;
  fontSize:   Record<string, [string, { lineHeight: string }]>;
};
const font = (key: string): string => t.fontFamily[key][0];
const fs   = (key: string): number => parseFloat(t.fontSize[key][0]);
const lh   = (key: string): number => parseFloat(t.fontSize[key][1].lineHeight);

const sp = spacingTokens as Record<number, string>;
const sp_n = (key: number): number => parseFloat(sp[key]);

const r = radiusTokens as Record<number, string>;
const r_n = (key: number): number => parseFloat(r[key]);

export interface ProfileStat {
  label: string;
  value: string | number;
}

export interface ProfileHeaderProps {
  name:       string;
  stageName?: string;
  location?:  string;
  avatarUri?: string;
  stats?:     ProfileStat[];
  onEdit?:    () => void;
}

export function ProfileHeader({
  name,
  stageName,
  location,
  avatarUri,
  stats   = [],
  onEdit,
}: ProfileHeaderProps) {
  return (
    <View
      style={{
        alignItems:       "center",
        paddingVertical:  sp_n(24),
        paddingHorizontal: sp_n(20),
        gap:              sp_n(20),
      }}
    >
      {/* Avatar + edit button */}
      <View style={{ position: "relative" }}>
        <Avatar name={name} size="xl" uri={avatarUri} />
        {onEdit && (
          <Pressable
            onPress={onEdit}
            style={{
              position:        "absolute",
              bottom:          0,
              right:           0,
              width:           sp_n(28),
              height:          sp_n(28),
              borderRadius:    1000,
              backgroundColor: colorTokens["primary-high"],
              alignItems:      "center",
              justifyContent:  "center",
              borderWidth:     2,
              borderColor:     colorTokens["surface"],
            }}
          >
            <Icon icon={Pencil} color="surface" size="xs" />
          </Pressable>
        )}
      </View>

      {/* Name, stage name, location */}
      <View style={{ alignItems: "center", gap: sp_n(4) }}>
        <Text
          style={{
            fontFamily: font("heading-bold"),
            fontSize:   fs("headline"),
            lineHeight: lh("headline"),
            color:      colorTokens["neutral-high"],
          }}
        >
          {name}
        </Text>

        {stageName && (
          <Text
            style={{
              fontFamily: font("base"),
              fontSize:   fs("body"),
              lineHeight: lh("body"),
              color:      colorTokens["neutral-subtle"],
            }}
          >
            "{stageName}"
          </Text>
        )}

        {location && (
          <View
            style={{
              flexDirection: "row",
              alignItems:    "center",
              gap:           sp_n(4),
              marginTop:     sp_n(4),
            }}
          >
            <Icon icon={MapPin} color="neutral-muted" size="xs" />
            <Text
              style={{
                fontFamily: font("base"),
                fontSize:   fs("label"),
                lineHeight: lh("label"),
                color:      colorTokens["neutral-muted"],
              }}
            >
              {location}
            </Text>
          </View>
        )}
      </View>

      {/* Stats row */}
      {stats.length > 0 && (
        <View
          style={{
            flexDirection:    "row",
            backgroundColor:  colorTokens["surface-subtle"],
            borderRadius:     r_n(16),
            paddingVertical:  sp_n(16),
            alignSelf:        "stretch",
          }}
        >
          {stats.map((stat, i) => (
            <View
              key={i}
              style={{
                flex:          1,
                alignItems:    "center",
                gap:           sp_n(2),
                borderLeftWidth:  i > 0 ? 1 : 0,
                borderLeftColor:  colorTokens["neutral-faint"],
                paddingHorizontal: sp_n(8),
              }}
            >
              <Text
                style={{
                  fontFamily: font("heading-bold"),
                  fontSize:   fs("headline"),
                  lineHeight: lh("headline"),
                  color:      colorTokens["neutral-high"],
                }}
              >
                {stat.value}
              </Text>
              <Text
                style={{
                  fontFamily: font("base"),
                  fontSize:   fs("label"),
                  lineHeight: lh("label"),
                  color:      colorTokens["neutral-muted"],
                }}
              >
                {stat.label}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
