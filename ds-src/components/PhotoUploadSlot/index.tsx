import { Image, ImageSourcePropType, Pressable, Text, View } from "react-native";
import { Upload } from "lucide-react-native";

import { colorTokens } from "../../theme/colors";
import { spacingTokens } from "../../theme/spacing";
import { radiusTokens } from "../../theme/radius";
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

const r = radiusTokens as Record<number, string>;
const r_n = (key: number): number => parseFloat(r[key]);

export interface PhotoUploadSlotProps {
  uri?: string | null;
  source?: ImageSourcePropType;
  isPrimary?: boolean;
  primaryLabel?: string;
  emptyLabel?: string;
  onPress?: () => void;
  disabled?: boolean;
  aspectRatio?: number;
}

export function PhotoUploadSlot({
  uri,
  source,
  isPrimary    = false,
  primaryLabel = "Profile Photo",
  emptyLabel,
  onPress,
  disabled   = false,
  aspectRatio = 3 / 4,
}: PhotoUploadSlotProps) {
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      style={({ pressed }) => ({
        flex:            1,
        aspectRatio,
        borderRadius:    r_n(16),
        overflow:        "hidden",
        backgroundColor: colorTokens["surface-subtle"],
        borderWidth:     1,
        borderColor:     colorTokens["neutral-faint"],
        opacity:         pressed && !disabled ? 0.75 : disabled ? 0.5 : 1,
      })}
    >
      {source || uri ? (
        <Image
          source={source ?? { uri: uri as string }}
          style={{ width: "100%", height: "100%" }}
          resizeMode="cover"
        />
      ) : (
        <View
          style={{
            flex:           1,
            alignItems:     "center",
            justifyContent: "center",
            gap:            sp_n(8),
            padding:        sp_n(8),
          }}
        >
          <View
            style={{
              width:           sp_n(40),
              height:          sp_n(40),
              borderRadius:    1000,
              backgroundColor: colorTokens["neutral-faint"],
              alignItems:      "center",
              justifyContent:  "center",
            }}
          >
            <Upload
              size={18}
              color={colorTokens["neutral-muted"]}
              strokeWidth={2}
            />
          </View>

          {emptyLabel && (
            <Text
              style={{
                fontFamily: font("base"),
                fontSize:   fs("label"),
                lineHeight: lh("label"),
                color:      colorTokens["neutral-muted"],
                textAlign:  "center",
              }}
            >
              {emptyLabel}
            </Text>
          )}
        </View>
      )}

      {isPrimary && (
        <View
          style={{
            position:        "absolute",
            bottom:          0,
            left:            0,
            right:           0,
            backgroundColor: colorTokens["primary-high"],
            paddingVertical: sp_n(6),
            alignItems:      "center",
          }}
        >
          <Text
            style={{
              fontFamily: font("base-medium"),
              fontSize:   fs("label"),
              lineHeight: lh("label"),
              color:      colorTokens["surface"],
            }}
          >
            {primaryLabel}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
