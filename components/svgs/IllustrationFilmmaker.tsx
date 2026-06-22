import Svg, { Circle, Path, Rect } from 'react-native-svg';

export function IllustrationFilmmaker({ size = 240 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 240 240" fill="none">
      {/* Background circle */}
      <Circle cx="120" cy="120" r="96" fill="#EFF6FF" />
      {/* Clapperboard body */}
      <Rect x="55" y="90" width="130" height="95" rx="10" fill="#1E3A8A" />
      <Rect x="55" y="90" width="130" height="28" rx="10" fill="#1D4ED8" />
      {/* Clapper stripes */}
      <Path d="M73 90 L85 118 L97 90" stroke="white" strokeWidth="5" strokeLinejoin="round" />
      <Path d="M97 90 L109 118 L121 90" stroke="white" strokeWidth="5" strokeLinejoin="round" />
      <Path d="M121 90 L133 118 L145 90" stroke="white" strokeWidth="5" strokeLinejoin="round" />
      {/* Clapperboard text lines */}
      <Rect x="70" y="135" width="60" height="6" rx="3" fill="white" opacity="0.3" />
      <Rect x="70" y="148" width="90" height="6" rx="3" fill="white" opacity="0.2" />
      <Rect x="70" y="161" width="75" height="6" rx="3" fill="white" opacity="0.2" />
      {/* Camera lens */}
      <Circle cx="168" cy="155" r="22" fill="#1D4ED8" />
      <Circle cx="168" cy="155" r="15" fill="#1E40AF" />
      <Circle cx="168" cy="155" r="9" fill="#DBEAFE" />
      <Circle cx="168" cy="155" r="5" fill="#93C5FD" />
      {/* People icons below - talent */}
      <Circle cx="80" cy="205" r="14" fill="#BFDBFE" />
      <Rect x="66" y="218" width="28" height="16" rx="8" fill="#BFDBFE" />
      <Circle cx="120" cy="205" r="14" fill="#93C5FD" />
      <Rect x="106" y="218" width="28" height="16" rx="8" fill="#93C5FD" />
      <Circle cx="160" cy="205" r="14" fill="#60A5FA" />
      <Rect x="146" y="218" width="28" height="16" rx="8" fill="#60A5FA" />
      {/* Magnifier over middle person */}
      <Circle cx="120" cy="205" r="20" stroke="#2563EB" strokeWidth="3" fill="none" />
      <Path d="M134 219 L144 229" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  );
}
