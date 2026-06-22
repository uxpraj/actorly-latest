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

export interface ColorSwatchOption {
  label: string;
  // `color` is the actual visual color of the swatch (passed as data, not a DS token)
  color: string;
  value: string;
}

export interface ColorSwatchGroupProps {
  options: ColorSwatchOption[];
  value: string;
  onChange: (value: string) => void;
  size?: "sm" | "md";
}

const swatchDim: Record<"sm" | "md", number> = {
  sm: 36,
  md: 44,
};

export function ColorSwatchGroup({
  options,
  value,
  onChange,
  size = "md",
}: ColorSwatchGroupProps) {
  const dim = swatchDim[size];
  const labelSize = size === "sm" ? "label" : "body";

  return (
    <View
      style={{
        flexDirection: "row",
        flexWrap:      "wrap",
        gap:           sp_n(16),
      }}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={({ pressed }) => ({
              alignItems: "center",
              gap:        sp_n(6),
              opacity:    pressed ? 0.8 : 1,
            })}
          >
            {/* Selection ring */}
            <View
              style={{
                width:        dim + sp_n(6),
                height:       dim + sp_n(6),
                borderRadius: 1000,
                borderWidth:  2,
                borderColor:  selected
                  ? colorTokens["primary-high"]
                  : "transparent",
                alignItems:   "center",
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  width:        dim,
                  height:       dim,
                  borderRadius: 1000,
                  backgroundColor: opt.color,
                }}
              />
            </View>

            <Text
              style={{
                fontFamily: font("base"),
                fontSize:   fs(labelSize),
                lineHeight: lh(labelSize),
                color:      selected
                  ? colorTokens["primary-high"]
                  : colorTokens["neutral-muted"],
              }}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
