import { Text, View } from "react-native";

import { cn } from "../../lib/utils";

export type TagSize = "sm" | "md";

export interface TagProps {
  label: string;
  size?: TagSize;
}

const containerStyles: Record<TagSize, string> = {
  sm: "px-8 py-2 rounded-1000",
  md: "px-12 py-4 rounded-1000",
};

const textStyles: Record<TagSize, string> = {
  sm: "text-caption font-base-medium text-neutral-subtle",
  md: "text-label  font-base-medium text-neutral-subtle",
};

export function Tag({ label, size = "md" }: TagProps) {
  return (
    <View
      className={cn(
        "self-start bg-surface-subtle border border-neutral-faint",
        containerStyles[size],
      )}
    >
      <Text className={textStyles[size]}>{label}</Text>
    </View>
  );
}
