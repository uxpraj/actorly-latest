import { Text as RNText } from "react-native";
import type { ReactNode } from "react";

type RupeeWeight = "regular" | "medium" | "semibold" | "bold";

const rupeeFontClass: Record<RupeeWeight, string> = {
  regular:  "font-rupee",
  medium:   "font-rupee-medium",
  semibold: "font-rupee-semibold",
  bold:     "font-rupee-bold",
};

/**
 * Renders ₹ in Inter (which has a cleaner rupee glyph than the DS's
 * DM Sans / Plus Jakarta Sans fonts) while leaving surrounding text untouched.
 */
export function rupee(text: string, weight: RupeeWeight = "regular"): ReactNode {
  if (!text.includes("₹")) return text;

  const className = rupeeFontClass[weight];
  return text.split(/(₹)/g).map((part, i) =>
    part === "₹" ? (
      <RNText key={i} className={className}>₹</RNText>
    ) : (
      part
    )
  );
}
