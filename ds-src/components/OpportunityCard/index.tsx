import { Pressable, Text, View } from "react-native";
import { Banknote, Clock, Languages, MapPin, Users } from "lucide-react-native";

import { colorTokens } from "../../theme/colors";
import { spacingTokens } from "../../theme/spacing";
import { radiusTokens } from "../../theme/radius";
import { typographyTokens } from "../../theme/typography";
import { rupee } from "../../lib/rupee";
import { Badge } from "../Badge";
import { Button } from "../Button";

const { shadowStyles } = require("../../theme/shadows");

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

const MONTH_INDEX: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

// Deadlines come in as "Jun 15, 2026" — parsed manually since Date.parse
// of non-ISO strings is implementation-defined (unreliable on Hermes).
function isClosingSoon(deadline?: string): boolean {
  if (!deadline) return false;
  const match = deadline.match(/^(\w{3})\s+(\d{1,2}),\s+(\d{4})$/);
  if (!match) return false;
  const month = MONTH_INDEX[match[1]];
  if (month === undefined) return false;

  const due = new Date(Number(match[3]), month, Number(match[2]));
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffDays = Math.round((due.getTime() - today.getTime()) / 86400000);
  return diffDays >= 0 && diffDays <= 3;
}

const metaTextStyle = {
  fontFamily: font("base"),
  fontSize:   fs("label"),
  lineHeight: lh("label"),
  color:      colorTokens["neutral-subtle"],
};

function Dot() {
  return (
    <View
      style={{
        width:           3,
        height:          3,
        borderRadius:    1.5,
        backgroundColor: colorTokens["neutral-disabled"],
      }}
    />
  );
}

export interface OpportunityCardProps {
  title:          string;
  productionType: string;
  location:       string;
  language?:      string;
  ageRange?:      string;
  gender?:        string;
  payRange?:      string;
  postedDate?:    string;
  deadline?:      string;
  isNew?:         boolean;
  applied?:       boolean;
  applicationStatus?: "Applied" | "Viewed" | "Shortlisted" | "Rejected";
  onPress?:       () => void;
  onApply?:       () => void;
}

export function OpportunityCard({
  title,
  productionType,
  location,
  language,
  ageRange,
  payRange,
  deadline,
  applied            = false,
  applicationStatus,
  onPress,
  onApply,
}: OpportunityCardProps) {
  const [roleLine, genreLine] = title.split(" – ");
  const closingSoon = isClosingSoon(deadline);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: colorTokens["surface"],
          borderRadius:    r_n(16),
          padding:         sp_n(20),
          borderWidth:     1,
          borderColor:     colorTokens["neutral-disabled"],
          opacity:         pressed ? 0.9 : 1,
        },
        shadowStyles.medium,
      ]}
    >
      <View style={{ gap: sp_n(10) }}>
        {/* Header */}
        <View style={{ gap: sp_n(4) }}>
          {/* Role + status badges */}
          <View
            style={{
              flexDirection:  "row",
              justifyContent: "space-between",
              alignItems:     "flex-start",
              gap:            sp_n(12),
            }}
          >
            <Text
              numberOfLines={1}
              style={{
                flex:       1,
                fontFamily: font("heading-bold"),
                fontSize:   fs("body"),
                lineHeight: lh("body"),
                color:      colorTokens["neutral-high"],
              }}
            >
              {roleLine}
            </Text>

            <View style={{ flexDirection: "row", gap: sp_n(6), flexShrink: 0 }}>
              {closingSoon && (
                <Badge
                  label="Closing Soon"
                  variant="warning"
                  appearance="subtle"
                  size="sm"
                  leftIcon={<Clock size={12} color={colorTokens["warning"]} strokeWidth={2.5} />}
                />
              )}
            </View>
          </View>

          {/* Genre + production type */}
          {(genreLine || productionType) && (
            <Text
              numberOfLines={1}
              style={{
                fontFamily: font("base"),
                fontSize:   fs("label"),
                lineHeight: lh("label"),
                color:      colorTokens["neutral-subtle"],
              }}
            >
              {[genreLine, productionType].filter(Boolean).join(" - ")}
            </Text>
          )}
        </View>

        {/* Meta info */}
        <View style={{ gap: sp_n(4) }}>
          <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: sp_n(6) }}>
            <MapPin size={14} color={colorTokens["neutral-muted"]} strokeWidth={2} />
            <Text style={metaTextStyle}>{location}</Text>
            {language && (
              <>
                <Dot />
                <Languages size={14} color={colorTokens["neutral-muted"]} strokeWidth={2} />
                <Text style={metaTextStyle}>{language}</Text>
              </>
            )}
          </View>

          {ageRange && (
            <View style={{ flexDirection: "row", alignItems: "center", gap: sp_n(6) }}>
              <Users size={14} color={colorTokens["neutral-muted"]} strokeWidth={2} />
              <Text style={metaTextStyle}>{ageRange}</Text>
            </View>
          )}

          <View style={{ flexDirection: "row", alignItems: "center", gap: sp_n(6) }}>
            <Banknote size={14} color={colorTokens["neutral-muted"]} strokeWidth={2} />
            <Text style={metaTextStyle}>
              {payRange ? rupee(payRange, "regular") : "Not disclosed"}
            </Text>
          </View>
        </View>
      </View>

      {/* Status badge for applied castings */}
      {applicationStatus && (
        <View style={{ marginTop: sp_n(16) }}>
          <Badge
            label={applicationStatus}
            variant={
              applicationStatus === "Shortlisted" ? "success" :
              applicationStatus === "Rejected"    ? "error"   :
              applicationStatus === "Viewed"      ? "warning" : "neutral"
            }
            appearance="subtle"
            size="sm"
          />
        </View>
      )}

      {/* Apply CTA — only shown when not yet applied */}
      {onApply && !applied && (
        <View style={{ marginTop: sp_n(16) }}>
          <Button label="Apply Now" variant="outline" size="sm" onPress={onApply} />
        </View>
      )}
    </Pressable>
  );
}
