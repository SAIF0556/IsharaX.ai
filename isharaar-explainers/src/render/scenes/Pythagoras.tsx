import React from 'react';
import { useCurrentFrame } from 'remotion';
import type { ResolvedScene } from '../../verify/storyboard.ts';
import { ramp } from '../anim.ts';
import { colors, font } from '../theme.ts';

type Pt = [number, number];
type Props = Extract<ResolvedScene, { kind: 'pythagoras' }>;

const fmt = (n: number) => String(Math.round(n * 100) / 100);

export function Pythagoras({ result: r }: Props) {
  const frame = useCurrentFrame();
  // Right angle at the origin, legs along the axes, squares built outward on every side.
  const { a, b } = r;
  const O: Pt = [0, 0];
  const A: Pt = [a, 0];
  const B: Pt = [0, -b];
  const sqA: Pt[] = [O, A, [a, a], [0, a]];
  const sqB: Pt[] = [O, B, [-b, -b], [-b, 0]];
  const sqC: Pt[] = [A, B, [B[0] + b, B[1] - a], [A[0] + b, A[1] - a]];
  const all = [...sqA, ...sqB, ...sqC];
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const pad = 0.04 * Math.max(maxX - minX, maxY - minY);
  const viewBox = `${minX - pad} ${minY - pad} ${maxX - minX + 2 * pad} ${maxY - minY + 2 * pad}`;
  const sw = (maxX - minX) / 160;
  const pts = (p: Pt[]) => p.map((q) => q.join(',')).join(' ');
  const centre = (p: Pt[]): Pt => [p.reduce((s, q) => s + q[0], 0) / 4, p.reduce((s, q) => s + q[1], 0) / 4];
  const fontSize = Math.max(maxX - minX, maxY - minY) / 9;

  const polygon = (p: Pt[], fill: string, at: number) => {
    const t = ramp(frame, at, at + 24);
    return (
      <polygon
        points={pts(p)}
        fill={fill}
        fillOpacity={0.35 * t}
        stroke={fill}
        strokeWidth={sw * 1.5}
        strokeOpacity={t}
      />
    );
  };

  // Labels are drawn last, sized to their own square, with a halo so no line cuts through the text.
  const label = (p: Pt[], side: number, name: string, value: number, at: number) => {
    const t = ramp(frame, at + 8, at + 26);
    const [cx, cy] = centre(p);
    const fs = Math.min(fontSize, side * 0.36);
    const text = {
      fontSize: fs,
      fontFamily: font,
      fontWeight: 800,
      fill: colors.ink,
      textAnchor: 'middle' as const,
      stroke: colors.bg,
      strokeWidth: fs * 0.22,
      paintOrder: 'stroke',
    };
    return (
      <g opacity={t}>
        <text x={cx} y={cy - fs * 0.15} {...text}>
          {name}
        </text>
        <text x={cx} y={cy + fs} {...text}>
          {fmt(value)}
        </text>
      </g>
    );
  };

  const tri = ramp(frame, 0, 30);
  const eq = ramp(frame, 100, 124);
  const eqText = r.isTriple
    ? `${fmt(a)}² + ${fmt(b)}² = ${fmt(r.c)}²   (${fmt(r.areas.a2)} + ${fmt(r.areas.b2)} = ${fmt(r.areas.c2)})`
    : `a² + b² = c²   (${fmt(r.areas.a2)} + ${fmt(r.areas.b2)} = ${fmt(r.areas.c2)})`;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
      }}
    >
      <svg viewBox={viewBox} style={{ width: 640, height: 320 }}>
        {polygon(sqA, colors.blue, 36)}
        {polygon(sqB, colors.green, 60)}
        {polygon(sqC, colors.orange, 84)}
        <polygon
          points={pts([O, A, B])}
          fill={colors.soft}
          stroke={colors.ink}
          strokeWidth={sw * 2}
          strokeDasharray={`${tri * 1000} 1000`}
          pathLength={1000}
        />
        {label(sqA, a, 'a²', r.areas.a2, 36)}
        {label(sqB, b, 'b²', r.areas.b2, 60)}
        {label(sqC, r.c, 'c²', r.areas.c2, 84)}
        <rect
          x={0}
          y={-sw * 10}
          width={sw * 10}
          height={sw * 10}
          fill="none"
          stroke={colors.ink}
          strokeWidth={sw}
          opacity={tri}
        />
      </svg>
      <div style={{ fontFamily: font, fontSize: 21, fontWeight: 700, color: colors.ink, opacity: eq }}>
        {eqText}
      </div>
    </div>
  );
}
