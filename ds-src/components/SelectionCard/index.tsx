import { LucideIcon } from "lucide-react-native";
import { Image, ImageSourcePropType, Pressable, StyleProp, View, ViewStyle } from "react-native";

import { Icon } from "../Icon";
import { Text } from "../Text";
import { cn } from "../../lib/utils";
import { shadowStyles } from "../../theme/shadows";

export interface SelectionCardProps {
  icon?:        LucideIcon;
  title:        string;
  description?: string;
  image?:       ImageSourcePropType;
  imageContainerStyle?: StyleProp<ViewStyle>;
  layout?:      "horizontal" | "vertical";
  selected?:    boolean;
  onPress?:     () => void;
  disabled?:    boolean;
}

export function SelectionCard({
  icon,
  title,
  description,
  image,
  imageContainerStyle,
  layout    = "horizontal",
  selected  = false,
  onPress,
  disabled  = false,
}: SelectionCardProps) {
  if (layout === "vertical") {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={shadowStyles.subtle}
        className={cn(
          "flex-1 rounded-16 p-16 gap-12 border bg-surface active:opacity-80 overflow-hidden",
          selected ? "border-primary-high" : "border-neutral-faint",
          disabled && "opacity-40",
        )}
      >
        <View className="flex-row items-center gap-8">
          <View
            className={cn(
              "w-20 h-20 rounded-1000 border-2 items-center justify-center",
              selected ? "border-primary-high" : "border-neutral-disabled",
            )}
          >
            {selected && <View className="w-10 h-10 rounded-1000 bg-primary-high" />}
          </View>
          <Text variant="title" weight="semibold" className="text-neutral-high">
            {title}
          </Text>
        </View>

        {description && (
          <Text variant="caption" style={{ fontSize: 10, lineHeight: 14 }} className="text-neutral-subtle">
            {description}
          </Text>
        )}

        {image && (
          <View
            style={[
              {
                width: "130%",
                aspectRatio: 1,
                marginHorizontal: "-15%",
                marginTop: "5%",
                marginBottom: "-35%",
              },
              imageContainerStyle,
            ]}
          >
            <Image source={image} resizeMode="contain" style={{ width: "100%", height: "100%" }} />
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{ elevation: selected ? 4 : 0 }}
      className={cn(
        "rounded-16 p-24 gap-16 border-2 active:opacity-80",
        selected  ? "border-primary-high bg-primary-high" : "border-neutral-faint bg-surface",
        disabled && "opacity-40",
      )}
    >
      {icon && (
        <View
          className={cn(
            "w-48 h-48 rounded-12 items-center justify-center",
            selected ? "bg-surface" : "bg-surface-subtle",
          )}
        >
          <Icon
            icon={icon}
            color={selected ? "primary-high" : "neutral-muted"}
            size="md"
          />
        </View>
      )}

      <View className="gap-4">
        <Text
          variant="title"
          weight="semibold"
          className={selected ? "text-white" : "text-neutral-high"}
        >
          {title}
        </Text>
        {description && (
          <Text
            variant="body"
            className={selected ? "text-white" : "text-neutral-subtle"}
          >
            {description}
          </Text>
        )}
      </View>
    </Pressable>
  );
}
