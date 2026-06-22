import { Heart } from "lucide-react-native";
import { Image, Pressable, Text, View } from "react-native";

import { colorTokens } from "../../theme/colors";
import { radiusTokens } from "../../theme/radius";
import { spacingTokens } from "../../theme/spacing";
import { typographyTokens } from "../../theme/typography";
import { Avatar } from "../Avatar";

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

export interface ActorCardProps {
  name:               string;
  screenAge:          number;
  location:           string;
  languages:          string[];
  imageUri?:          string | null;
  isShortlisted?:     boolean;
  onPress?:           () => void;
  onShortlistToggle?: () => void;
}

export function ActorCard({
  name,
  screenAge,
  location,
  languages,
  imageUri,
  isShortlisted     = false,
  onPress,
  onShortlistToggle,
}: ActorCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flex:            1,
        backgroundColor: colorTokens["surface"],
        borderRadius:    r_n(16),
        overflow:        "hidden",
        borderWidth:     1,
        borderColor:     colorTokens["neutral-faint"],
        opacity:         pressed ? 0.92 : 1,
      })}
    >
      {/* Portrait photo */}
      <View style={{ aspectRatio: 1, backgroundColor: colorTokens["surface-subtle"] }}>
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        ) : (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Avatar name={name} size="xl" />
          </View>
        )}

        {/* Shortlist heart */}
        <Pressable
          onPress={onShortlistToggle}
          hitSlop={8}
          style={{
            position:        "absolute",
            top:             sp_n(8),
            right:           sp_n(8),
            width:           32,
            height:          32,
            borderRadius:    1000,
            backgroundColor: "rgba(0,0,0,0.35)",
            alignItems:      "center",
            justifyContent:  "center",
          }}
        >
          <Heart
            size={15}
            color={isShortlisted ? colorTokens["error"] : colorTokens["surface"]}
            fill={isShortlisted ? colorTokens["error"] : "transparent"}
            strokeWidth={2}
          />
        </Pressable>
      </View>

      {/* Info */}
      <View style={{ padding: sp_n(10), gap: sp_n(2) }}>
        <Text
          numberOfLines={1}
          style={{
            fontFamily: font("base-semibold"),
            fontSize:   fs("body"),
            lineHeight: lh("body"),
            color:      colorTokens["neutral-high"],
          }}
        >
          {name}, {screenAge}
        </Text>
        <Text
          numberOfLines={1}
          style={{
            fontFamily: font("base"),
            fontSize:   fs("label"),
            lineHeight: lh("label"),
            color:      colorTokens["neutral-muted"],
          }}
        >
          {location}
        </Text>
        {languages.length > 0 && (
          <Text
            numberOfLines={1}
            style={{
              fontFamily: font("base"),
              fontSize:   fs("label"),
              lineHeight: lh("label"),
              color:      colorTokens["neutral-muted"],
            }}
          >
            {languages.slice(0, 2).join(" · ")}
          </Text>
        )}
      </View>
    </Pressable>
  );
}
