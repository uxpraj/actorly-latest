import { Text as RNText } from "react-native";

import { cn } from "../../lib/utils";

type Variant = "hero" | "headline" | "display" | "title" | "body" | "label" | "caption";
type Weight  = "regular" | "medium" | "semibold" | "bold";

interface TextProps {
  variant?: Variant;
  weight?: Weight;
  children: React.ReactNode;
  className?: string;
  numberOfLines?: number;
}

// hero + headline use heading (Plus Jakarta Sans) — display/title too
// body + label use base (DM Sans)
const variantSizes: Record<Variant, string> = {
  hero:     "text-hero",
  headline: "text-headline",
  display:  "text-display",
  title:    "text-title",
  body:     "text-body",
  label:    "text-label",
  caption:  "text-caption",
};

const weightMap: Record<Variant, Record<Weight, string>> = {
  hero: {
    regular:  "font-heading",
    medium:   "font-heading-medium",
    semibold: "font-heading-semibold",
    bold:     "font-heading-bold",
  },
  headline: {
    regular:  "font-heading",
    medium:   "font-heading-medium",
    semibold: "font-heading-semibold",
    bold:     "font-heading-bold",
  },
  display: {
    regular:  "font-heading",
    medium:   "font-heading-medium",
    semibold: "font-heading-semibold",
    bold:     "font-heading-bold",
  },
  title: {
    regular:  "font-heading",
    medium:   "font-heading-medium",
    semibold: "font-heading-semibold",
    bold:     "font-heading-bold",
  },
  body: {
    regular:  "font-base",
    medium:   "font-base-medium",
    semibold: "font-base-semibold",
    bold:     "font-base-bold",
  },
  label: {
    regular:  "font-base",
    medium:   "font-base-medium",
    semibold: "font-base-semibold",
    bold:     "font-base-bold",
  },
  caption: {
    regular:  "font-base",
    medium:   "font-base-medium",
    semibold: "font-base-semibold",
    bold:     "font-base-bold",
  },
};

export function Text({
  variant = "body",
  weight = "regular",
  children,
  className,
  numberOfLines,
}: TextProps) {
  return (
    <RNText
      numberOfLines={numberOfLines}
      className={cn(variantSizes[variant], weightMap[variant][weight], className)}
    >
      {children}
    </RNText>
  );
}
