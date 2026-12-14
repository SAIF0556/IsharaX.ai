import React from 'react';
import { useCurrentFrame } from 'remotion';
import type { ResolvedScene } from '../../verify/storyboard.ts';
import { ramp } from '../anim.ts';
import { PROCESS_STEP_FRAMES } from '../../timeline.ts';
import { colors, font } from '../theme.ts';

const BOX_W = 170;
type Props = Extract<ResolvedScene, { kind: 'processLoop' }>;

/** Wraps a step label onto at most 2 lines of `maxChars`, keeping box text inside `BOX_W`. */
export function wrapLabel(label: string, maxChars = 18): string[] {
  const lines: string[] = [];
  let current = '';
  for (const raw of label.trim().split(/\s+/)) {
    for (let i = 0; i < raw.length; i += maxChars) {
      const part = raw.slice(i, i + maxChars);
      if (!current) {
        current = part;
      } else if (current.length + 1 + part.length <= maxChars) {
        current = `${current} ${part}`;
      } else {
        lines.push(current);
        current = part;
      }
      if (lines.length === 2) {
        return lines;
      }
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

export function ProcessLoop({ steps }: Props) {
  const frame = useCurrentFrame();
  const n = steps.length;
  const cx = 320;
  const cy = 165;
  const rx = 190;
  const ry = 115;
  const at = (i: number): [number, number] => {
    const ang = -Math.PI / 2 + (i / n) * 2 * Math.PI;
    return [cx + rx * Math.cos(ang), cy + ry * Math.sin(ang)];
  };
  const perStep = PROCESS_STEP_FRAMES;
  // Steps appear in order; the highlight then keeps cycling so a looping process reads as a loop.
  const active = Math.floor(frame / perStep) % n;
  return (
    <svg
      viewBox="0 0 640 330"
      style={{ position: 'absolute', left: 0, top: 0, width: 640, height: 330, fontFamily: font }}
    >
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 z" fill={colors.ink} />
        </marker>
      </defs>
      {steps.map((_, i) => {
        const [x1, y1] = at(i);
        const [x2, y2] = at((i + 1) % n);
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        const sx = x1 + (dx / len) * (BOX_W / 2);
        const sy = y1 + (dy / len) * 27;
        const ex = x2 - (dx / len) * (BOX_W / 2);
        const ey = y2 - (dy / len) * 27;
        return (
          <line
            key={i}
            x1={sx}
            y1={sy}
            x2={ex}
            y2={ey}
            stroke={colors.ink}
            strokeWidth={2.5}
            markerEnd="url(#arrow)"
            opacity={ramp(frame, i * 10 + 6, i * 10 + 20)}
          />
        );
      })}
      {steps.map((label, i) => {
        const [x, y] = at(i);
        const on = frame >= i * perStep + 0 && i === active && frame >= n * 10;
        const t = ramp(frame, i * 10, i * 10 + 14);
        const lines = wrapLabel(`${i + 1}. ${label}`);
        const boxH = lines.length > 1 ? 56 : 48;
        return (
          <g key={i} opacity={t}>
            <rect
              x={x - BOX_W / 2}
              y={y - boxH / 2}
              width={BOX_W}
              height={boxH}
              rx={14}
              fill={on ? colors.orange : colors.soft}
              stroke={colors.ink}
              strokeWidth={on ? 4 : 2}
            />
            <text
              x={x}
              y={lines.length > 1 ? y - 4 : y + 6}
              fontSize={17}
              fontWeight={700}
              fill={on ? '#fff' : colors.ink}
              textAnchor="middle"
            >
              {lines.map((line, k) => (
                <tspan key={k} x={x} dy={k === 0 ? 0 : 19}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
