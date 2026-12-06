import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Mask, Stop } from 'react-native-svg';

interface CrestProps {
  size?: number;
  /** Kept for existing call sites; the OSMIUM eclipse is always drawn in silver on obsidian. */
  tone?: 'copper' | 'ash' | 'bloodOath';
  style?: object;
}

// The OSMIUM eclipse symbol (DRAFT, pending design sign-off): a black disc with a silver
// rim and a crescent of light at the upper right. Vector port of
// assets/brand/osmium/source/eclipse-master.svg. Lives under the legacy name `Crest`
// so existing imports keep working; rename once the final mark lands.
export function Crest({ size = 48, style }: CrestProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 1024 1024" style={style}>
      <Defs>
        <LinearGradient id="osmiumRim" x1="800" y1="214" x2="224" y2="810" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#FFFFFF" />
          <Stop offset="0.22" stopColor="#E2E5E8" />
          <Stop offset="0.45" stopColor="#8C939A" />
          <Stop offset="0.62" stopColor="#3A4046" />
          <Stop offset="0.82" stopColor="#6A7177" />
          <Stop offset="1" stopColor="#9AA1A8" />
        </LinearGradient>
        <Mask id="osmiumCrescent" x="0" y="0" width="1024" height="1024" maskUnits="userSpaceOnUse">
          <Circle cx="512" cy="512" r="303" fill="#FFFFFF" />
          <Circle cx="505" cy="519" r="303" fill="#000000" />
        </Mask>
      </Defs>

      {/* Black disc */}
      <Circle cx="512" cy="512" r="300" fill="#000000" />

      {/* Tapering crescent of light, thickest toward the upper right */}
      <Circle cx="512" cy="512" r="303" fill="#F1F3F5" fillOpacity={0.95} mask="url(#osmiumCrescent)" />

      {/* Crisp silver rim */}
      <Circle cx="512" cy="512" r="300" fill="none" stroke="url(#osmiumRim)" strokeWidth={4} />
    </Svg>
  );
}
