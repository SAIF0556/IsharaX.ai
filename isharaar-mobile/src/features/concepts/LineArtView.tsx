import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle, Polygon, Polyline, Text as SvgText } from 'react-native-svg';
import type { Frame, FrameItem, Role } from '@/lineart/scene';

export interface LineArtViewProps {
  frame: Frame;
  palette: Record<Role, string>;
  /** What the picture shows, for TalkBack (the caption carries the same sentence). */
  label: string;
}

const same = (a: FrameItem, b: FrameItem): boolean =>
  a.kind === b.kind &&
  a.closed === b.closed &&
  a.r === b.r &&
  a.text === b.text &&
  a.size === b.size &&
  a.anchor === b.anchor &&
  a.role === b.role &&
  a.fill === b.fill &&
  a.fillOpacity === b.fillOpacity &&
  a.opacity === b.opacity &&
  a.stroke === b.stroke &&
  a.dash === b.dash &&
  a.noStroke === b.noStroke &&
  a.pts.length === b.pts.length &&
  a.pts.every((p, i) => p[0] === b.pts[i]?.[0] && p[1] === b.pts[i]?.[1]);

/** One drawn element. Finished items do not change between frames, so they skip the redraw. */
const DrawnItem = React.memo(function Drawn({ item, palette }: { item: FrameItem; palette: Record<Role, string> }) {
  const stroke = item.noStroke ? 'none' : palette[item.role];
  const fill = item.fill ? palette[item.fill] : 'none';
  const [x, y] = item.pts[0] ?? [0, 0];
  if (item.kind === 'text') {
    return (
      <SvgText x={x} y={y} fontSize={item.size} textAnchor={item.anchor} fill={palette[item.role]} opacity={item.opacity}>
        {item.text}
      </SvgText>
    );
  }
  if (item.kind === 'circle') {
    return (
      <Circle
        cx={x}
        cy={y}
        r={item.r}
        fill={fill}
        fillOpacity={item.fillOpacity}
        stroke={stroke}
        strokeWidth={item.stroke}
        strokeDasharray={item.dash ? '6 4' : undefined}
        opacity={item.opacity}
      />
    );
  }
  const points = item.pts.map(p => `${p[0]},${p[1]}`).join(' ');
  const common = {
    points,
    fill,
    fillOpacity: item.fillOpacity,
    stroke,
    strokeWidth: item.stroke,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
    strokeDasharray: item.dash ? '6 4' : undefined,
  };
  return item.closed ? <Polygon {...common} /> : <Polyline {...common} />;
}, (a, b) => a.palette === b.palette && same(a.item, b.item));

/** Draws one frame of a line-art scene with react-native-svg. */
export function LineArtView({ frame, palette, label }: LineArtViewProps) {
  return (
    <Svg
      viewBox={`0 0 ${frame.w} ${frame.h}`}
      width="100%"
      style={[styles.svg, { aspectRatio: frame.w / frame.h }]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}>
      {frame.items.map((item, i) => (
        <DrawnItem key={i} item={item} palette={palette} />
      ))}
    </Svg>
  );
}

const styles = StyleSheet.create({
  svg: { alignSelf: 'stretch' },
});
