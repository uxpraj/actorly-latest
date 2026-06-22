import Svg, { Circle, Path, Rect } from 'react-native-svg';

export function IllustrationProfile({ size = 240 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 240 240" fill="none">
      {/* Phone frame */}
      <Rect x="65" y="20" width="110" height="200" rx="18" fill="#1E3A8A" />
      <Rect x="70" y="26" width="100" height="188" rx="14" fill="white" />
      {/* Phone notch */}
      <Rect x="95" y="26" width="50" height="10" rx="5" fill="#1E3A8A" />
      {/* Profile photo area */}
      <Rect x="70" y="36" width="100" height="80" rx="0" fill="#DBEAFE" />
      <Circle cx="120" cy="66" r="22" fill="#93C5FD" />
      <Path d="M90 116 Q120 95 150 116" fill="#93C5FD" />
      {/* Name badge */}
      <Rect x="82" y="122" width="76" height="8" rx="4" fill="#1D4ED8" />
      <Rect x="90" y="135" width="60" height="5" rx="2.5" fill="#BFDBFE" />
      {/* Info rows */}
      <Rect x="82" y="148" width="30" height="5" rx="2.5" fill="#93C5FD" />
      <Rect x="118" y="148" width="40" height="5" rx="2.5" fill="#DBEAFE" />
      <Rect x="82" y="159" width="45" height="5" rx="2.5" fill="#93C5FD" />
      <Rect x="133" y="159" width="25" height="5" rx="2.5" fill="#DBEAFE" />
      {/* Photo thumbnails */}
      <Rect x="82" y="172" width="26" height="26" rx="6" fill="#BFDBFE" />
      <Rect x="114" y="172" width="26" height="26" rx="6" fill="#93C5FD" />
      <Rect x="146" y="172" width="26" height="26" rx="6" fill="#60A5FA" />
      {/* Play button on last thumb */}
      <Circle cx="159" cy="185" r="8" fill="white" opacity="0.7" />
      <Path d="M157 182 L163 185 L157 188 Z" fill="#1D4ED8" />
      {/* Stars floating outside */}
      <Circle cx="50" cy="60" r="6" fill="#FCD34D" />
      <Circle cx="196" cy="80" r="4" fill="#FCD34D" opacity="0.7" />
      <Circle cx="42" cy="150" r="4" fill="#93C5FD" />
      <Circle cx="200" cy="140" r="6" fill="#BFDBFE" />
      <Path d="M50 60 L52 54 L54 60 L60 60 L55 64 L57 70 L52 66 L47 70 L49 64 L44 60 Z" fill="#FCD34D" opacity="0.6" />
    </Svg>
  );
}
