import React from 'react';
import { useCurrentFrame } from 'remotion';
import type { ResolvedScene } from '../../verify/storyboard.ts';
import { ramp } from '../anim.ts';
import { PROCESS_STEP_FRAMES } from '../../timeline.ts';
import { colors, font } from '../theme.ts';

const BOX_W = 170;
type Props = Extract<ResolvedScene, { kind: 'processLoop' }>;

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
        return (
          <g key={i} opacity={t}>
            <rect
              x={x - BOX_W / 2}
              y={y - 24}
              width={BOX_W}
              height={48}
              rx={14}
              fill={on ? colors.orange : colors.soft}
              stroke={colors.ink}
              strokeWidth={on ? 4 : 2}
            />
            <text
              x={x}
              y={y + 6}
              fontSize={17}
              fontWeight={700}
              fill={on ? '#fff' : colors.ink}
              textAnchor="middle"
            >
              {`${i + 1}. ${label}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
