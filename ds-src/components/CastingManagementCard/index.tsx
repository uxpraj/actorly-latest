import { Clock, Users } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { colorTokens } from "../../theme/colors";
import { radiusTokens } from "../../theme/radius";
import { spacingTokens } from "../../theme/spacing";
import { typographyTokens } from "../../theme/typography";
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

export type CastingStatus = "active" | "closed";

export interface CastingManagementCardProps {
  title:             string;
  productionType:    string;
  postedDate:        string;
  deadline:          string;
  applicationsCount: number;
  status:            CastingStatus;
  onPress?:          () => void;
  onEdit?:           () => void;
  onClose?:          () => void;
  onRepost?:         () => void;
}

export function CastingManagementCard({
  title,
  productionType,
  postedDate,
  deadline,
  applicationsCount,
  status,
  onPress,
  onEdit,
  onClose,
  onRepost,
}: CastingManagementCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: colorTokens["surface"],
        borderRadius:    20,
        padding:         16,
        opacity:         pressed ? 0.92 : 1,
      })}
    >
      {/* First 3 lines */}
      <View style={{ gap: 12 }}>
        {/* Title */}
        <Text
          numberOfLines={2}
          style={{
            fontFamily: font("base-semibold"),
            fontSize:   fs("title"),
            lineHeight: lh("title"),
            color:      colorTokens["neutral-high"],
          }}
        >
          {title}
        </Text>

        {/* Badges row */}
        <View style={{ flexDirection: "row", gap: sp_n(8), flexWrap: "wrap" }}>
          <Badge label={productionType} variant="neutral" appearance="subtle" size="sm" />
          <Badge
            label={status === "active" ? "Active" : "Closed"}
            variant={status === "active" ? "success" : "neutral"}
            appearance="subtle"
            size="sm"
          />
        </View>

        {/* Stats row */}
        <View style={{ flexDirection: "row", gap: sp_n(16) }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: sp_n(6) }}>
            <Users size={14} color={colorTokens["neutral-muted"]} strokeWidth={2} />
            <Text
              style={{
                fontFamily: font("base-medium"),
                fontSize:   fs("label"),
                lineHeight: lh("label"),
                color:      colorTokens["neutral-subtle"],
              }}
            >
              {applicationsCount} applicant{applicationsCount !== 1 ? "s" : ""}
            </Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: sp_n(6) }}>
            <Clock size={14} color={colorTokens["neutral-muted"]} strokeWidth={2} />
            <Text
              style={{
                fontFamily: font("base"),
                fontSize:   fs("label"),
                lineHeight: lh("label"),
                color:      colorTokens["neutral-muted"],
              }}
            >
              {deadline}
            </Text>
          </View>
        </View>
      </View>

      {/* Action row */}
      <View
        style={{
          flexDirection:  "row",
          gap:            8,
          borderTopWidth: 1,
          borderTopColor: colorTokens["neutral-faint"],
          paddingTop:     12,
          marginTop:      12,
        }}
      >
        <View style={{ flex: 1 }}>
          <Button label="Applicants" size="sm" variant="primary" onPress={onPress} />
        </View>
        {onEdit && (
          <Button label="Edit" size="sm" variant="outline" onPress={onEdit} />
        )}
        {status === "active" && onClose && (
          <Button label="Close" size="sm" variant="outline" onPress={onClose} />
        )}
        {status === "closed" && onRepost && (
          <Button label="Repost" size="sm" variant="ghost" onPress={onRepost} />
        )}
      </View>
    </Pressable>
  );
}
