import { Pressable, Text, View } from "react-native";

import { colorTokens } from "../../theme/colors";
import { radiusTokens } from "../../theme/radius";
import { spacingTokens } from "../../theme/spacing";
import { typographyTokens } from "../../theme/typography";
import { Avatar } from "../Avatar";
import { Badge } from "../Badge";
import { Button } from "../Button";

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

export type ApplicantStatus = "Applied" | "Viewed" | "Shortlisted" | "Rejected";

export interface ApplicantCardProps {
  name:           string;
  imageUri?:      string | null;
  screenAge:      number;
  location:       string;
  languages:      string[];
  appliedDate:    string;
  status:         ApplicantStatus;
  onViewProfile?: () => void;
  onShortlist?:   () => void;
  onReject?:      () => void;
}

const statusVariant: Record<ApplicantStatus, "neutral" | "warning" | "success" | "error"> = {
  Applied:     "neutral",
  Viewed:      "warning",
  Shortlisted: "success",
  Rejected:    "error",
};

export function ApplicantCard({
  name,
  imageUri,
  screenAge,
  location,
  languages,
  appliedDate,
  status,
  onViewProfile,
  onShortlist,
  onReject,
}: ApplicantCardProps) {
  return (
    <View
      style={{
        backgroundColor: colorTokens["surface"],
        borderRadius:    r_n(16),
        padding:         sp_n(16),
        borderWidth:     1,
        borderColor:     colorTokens["neutral-faint"],
        gap:             sp_n(12),
      }}
    >
      {/* Actor info row */}
      <View style={{ flexDirection: "row", alignItems: "center", gap: sp_n(12) }}>
        <Avatar
          name={name}
          uri={imageUri ?? undefined}
          size="md"
        />

        <View style={{ flex: 1, gap: sp_n(2) }}>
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
            {location} · {languages.slice(0, 2).join(", ")}
          </Text>
          <Text
            style={{
              fontFamily: font("base"),
              fontSize:   fs("label"),
              lineHeight: lh("label"),
              color:      colorTokens["neutral-muted"],
            }}
          >
            Applied {appliedDate}
          </Text>
        </View>

        <Badge
          label={status}
          variant={statusVariant[status]}
          appearance="subtle"
          size="sm"
        />
      </View>

      {/* Action row */}
      <View
        style={{
          flexDirection:  "row",
          gap:            sp_n(8),
          borderTopWidth: 1,
          borderTopColor: colorTokens["neutral-faint"],
          paddingTop:     sp_n(10),
        }}
      >
        <View style={{ flex: 1 }}>
          <Button label="View Profile" size="sm" variant="outline" onPress={onViewProfile} />
        </View>
        <Button label="Shortlist"    size="sm" variant="outline" disabled={status === "Shortlisted"} onPress={onShortlist} />
        <Button label="Reject"       size="sm" variant="outline" disabled={status === "Rejected"}    onPress={onReject} />
      </View>
    </View>
  );
}
