import Svg, { Circle, Ellipse, Line, Path, Polygon, Rect } from 'react-native-svg';

export function IllustrationActor({ size = 240 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 240 240" fill="none">
      {/* Stage floor */}
      <Ellipse cx="120" cy="200" rx="90" ry="16" fill="#DBEAFE" />
      {/* Spotlight beam */}
      <Polygon points="120,40 70,180 170,180" fill="#EFF6FF" opacity="0.8" />
      {/* Spotlight circle at top */}
      <Circle cx="120" cy="38" r="18" fill="#93C5FD" />
      <Circle cx="120" cy="38" r="11" fill="#2563EB" />
      {/* Person body */}
      <Rect x="103" y="130" width="34" height="48" rx="10" fill="#1D4ED8" />
      {/* Person head */}
      <Circle cx="120" cy="115" r="18" fill="#FCD9A8" />
      {/* Person hair */}
      <Path d="M102 112 Q120 95 138 112" fill="#1A1A2E" />
      {/* Arms raised in performance */}
      <Path d="M103 145 Q80 125 72 110" stroke="#FCD9A8" strokeWidth="10" strokeLinecap="round" />
      <Path d="M137 145 Q160 125 168 110" stroke="#FCD9A8" strokeWidth="10" strokeLinecap="round" />
      {/* Star sparkles */}
      <Path d="M60 70 L63 78 L71 78 L65 83 L67 91 L60 86 L53 91 L55 83 L49 78 L57 78 Z" fill="#FCD34D" />
      <Path d="M180 55 L182 61 L188 61 L183 65 L185 71 L180 67 L175 71 L177 65 L172 61 L178 61 Z" fill="#FCD34D" opacity="0.7" />
      <Line x1="60" y1="40" x2="60" y2="52" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <Line x1="54" y1="46" x2="66" y2="46" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <Line x1="185" y1="90" x2="185" y2="98" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <Line x1="181" y1="94" x2="189" y2="94" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}
