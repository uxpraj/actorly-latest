import Svg, { Circle, ClipPath, Defs, G, Line, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

export function IllustrationClapboard({ size = 200 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 240 240" fill="none">
      <Defs>
        <LinearGradient id="clapGrad" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0%" stopColor="#1D4ED8" />
          <Stop offset="100%" stopColor="#60A5FA" />
        </LinearGradient>
        <ClipPath id="topBarClip">
          <Rect x="50" y="70" width="140" height="24" rx="4" />
        </ClipPath>
      </Defs>

      {/* Background glow */}
      <Circle cx="120" cy="132" r="88" fill="#EFF6FF" />
      <Circle cx="120" cy="132" r="60" fill="#DBEAFE" opacity="0.45" />

      {/* Clapboard body */}
      <Rect x="50" y="90" width="140" height="112" rx="8" fill="#0F172A" />

      {/* Label row */}
      <Rect x="62" y="108" width="55" height="5" rx="2.5" fill="#3B82F6" opacity="0.7" />
      <Rect x="124" y="108" width="50" height="5" rx="2.5" fill="#60A5FA" opacity="0.4" />

      {/* Divider */}
      <Rect x="62" y="118" width="116" height="1" rx="0.5" fill="#1E3A5F" />

      {/* Data rows */}
      <Rect x="62" y="126" width="44" height="3.5" rx="1.75" fill="#475569" />
      <Rect x="114" y="126" width="32" height="3.5" rx="1.75" fill="#334155" />
      <Rect x="62" y="136" width="52" height="3.5" rx="1.75" fill="#475569" />
      <Rect x="122" y="136" width="28" height="3.5" rx="1.75" fill="#334155" />
      <Rect x="62" y="146" width="36" height="3.5" rx="1.75" fill="#334155" />
      <Rect x="106" y="146" width="22" height="3.5" rx="1.75" fill="#1E293B" />
      <Rect x="62" y="156" width="50" height="3.5" rx="1.75" fill="#334155" />
      <Rect x="62" y="166" width="40" height="3.5" rx="1.75" fill="#1E293B" />
      <Rect x="110" y="166" width="30" height="3.5" rx="1.75" fill="#1E293B" />

      {/* Top clapper bar */}
      <Rect x="50" y="70" width="140" height="24" rx="4" fill="url(#clapGrad)" />

      {/* Diagonal white stripes on clapper bar */}
      <G clipPath="url(#topBarClip)">
        <Rect x="50" y="70" width="140" height="24" fill="url(#clapGrad)" />
        <Path d="M22,70 L42,70 L66,94 L46,94 Z" fill="white" opacity="0.75" />
        <Path d="M50,70 L70,70 L94,94 L74,94 Z" fill="white" opacity="0.75" />
        <Path d="M88,70 L108,70 L132,94 L112,94 Z" fill="white" opacity="0.75" />
        <Path d="M126,70 L146,70 L170,94 L150,94 Z" fill="white" opacity="0.75" />
        <Path d="M164,70 L184,70 L208,94 L188,94 Z" fill="white" opacity="0.75" />
      </G>

      {/* Hinge */}
      <Circle cx="65" cy="82" r="6.5" fill="#0F172A" />
      <Circle cx="65" cy="82" r="4" fill="#2563EB" />
      <Circle cx="65" cy="82" r="2" fill="#93C5FD" />

      {/* Clapper arm — open, angled upward */}
      <Path d="M65,69 L185,54 L185,66 L65,79 Z" fill="#0F172A" />
      <Path d="M78,67 L94,65 L94,77 L78,78 Z" fill="#1D4ED8" opacity="0.55" />
      <Path d="M104,63 L120,61 L120,73 L104,75 Z" fill="white" opacity="0.55" />
      <Path d="M130,60 L146,58 L146,70 L130,72 Z" fill="#1D4ED8" opacity="0.55" />
      <Path d="M156,57 L172,55 L172,67 L156,69 Z" fill="white" opacity="0.55" />

      {/* Gold star — top left */}
      <Path
        d="M44,32 L47,41 L56,41 L49,47 L52,56 L44,50 L36,56 L39,47 L32,41 L41,41 Z"
        fill="#FCD34D"
      />

      {/* Small gold star — top right */}
      <Path
        d="M196,48 L198,54 L204,54 L199,58 L201,64 L196,60 L191,64 L193,58 L188,54 L194,54 Z"
        fill="#FCD34D"
        opacity="0.75"
      />

      {/* Blue cross sparkle — right */}
      <Line x1="210" y1="108" x2="210" y2="120" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
      <Line x1="204" y1="114" x2="216" y2="114" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />

      {/* Blue cross sparkle — left */}
      <Line x1="30" y1="156" x2="30" y2="166" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <Line x1="25" y1="161" x2="35" y2="161" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />

      {/* Dot accents */}
      <Circle cx="212" cy="84" r="3" fill="#BFDBFE" />
      <Circle cx="28" cy="106" r="2.5" fill="#BFDBFE" />
      <Circle cx="190" cy="185" r="3" fill="#FCD34D" opacity="0.5" />
      <Circle cx="50" cy="208" r="2" fill="#BFDBFE" />
      <Circle cx="216" cy="148" r="2" fill="#60A5FA" opacity="0.6" />
    </Svg>
  );
}
