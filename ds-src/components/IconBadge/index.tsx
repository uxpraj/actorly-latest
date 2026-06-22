import { LucideIcon } from "lucide-react-native";
import { View } from "react-native";

import { colorTokens } from "../../theme/colors";
import { cn } from "../../lib/utils";

export type IconBadgeColor = "primary" | "success" | "warning" | "error" | "neutral";
export type IconBadgeSize  = "sm" | "md" | "lg" | "xl";

export interface IconBadgeProps {
  icon:   LucideIcon;
  color?: IconBadgeColor;
  size?:  IconBadgeSize;
}

const containerSizes: Record<IconBadgeSize, string> = {
  sm: "w-32 h-32",
  md: "w-36 h-36",
  lg: "w-48 h-48",
  xl: "w-80 h-80",
};

const iconSizes: Record<IconBadgeSize, number> = {
  sm: 14,
  md: 16,
  lg: 20,
  xl: 36,
};

const bgClasses: Record<IconBadgeColor, string> = {
  primary: "bg-primary-ghost",
  success: "bg-success-bg",
  warning: "bg-warning-bg",
  error:   "bg-error-bg",
  neutral: "bg-surface-subtle",
};

const iconColorMap: Record<IconBadgeColor, string> = {
  primary: colorTokens["primary-high"],
  success: colorTokens["success"],
  warning: colorTokens["warning"],
  error:   colorTokens["error"],
  neutral: colorTokens["neutral-subtle"],
};

export function IconBadge({
  icon: IconComp,
  color = "primary",
  size  = "md",
}: IconBadgeProps) {
  return (
    <View
      className={cn(
        "rounded-1000 items-center justify-center",
        containerSizes[size],
        bgClasses[color],
      )}
    >
      <IconComp
        size={iconSizes[size]}
        color={iconColorMap[color]}
        strokeWidth={2}
      />
    </View>
  );
}
