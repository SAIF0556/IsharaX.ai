import React from 'react';
import { useCurrentFrame } from 'remotion';
import type { ResolvedScene } from '../../verify/storyboard.ts';
import { ramp } from '../anim.ts';
import { colors, font } from '../theme.ts';

type Props = Extract<ResolvedScene, { kind: 'physicsLaw' }>;

export function PhysicsLaw({ solveFor, result }: Props) {
  const frame = useCurrentFrame();
  const row = (t: number, child: React.ReactNode, style: React.CSSProperties = {}) => (
    <div
      style={{
        opacity: ramp(frame, t, t + 18),
        transform: `translateY(${(1 - ramp(frame, t, t + 18)) * 10}px)`,
        ...style,
      }}
    >
      {child}
    </div>
  );
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 22,
        fontFamily: font,
        color: colors.ink,
      }}
    >
      {row(0, <span style={{ fontSize: 52, fontWeight: 800 }}>{result.law}</span>)}
      {row(
        30,
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
          {result.given.map(([s, v, u]) => (
            <span
              key={s}
              style={{
                fontSize: 26,
                padding: '6px 14px',
                border: `2px solid ${colors.blue}`,
                borderRadius: 10,
                background: colors.soft,
              }}
            >
              {s} = {v} {u}
            </span>
          ))}
        </div>,
      )}
      {row(70, <span style={{ fontSize: 26, color: colors.orange, fontWeight: 700 }}>Find {solveFor}</span>)}
      {row(
        100,
        <span
          style={{
            fontSize: 50,
            fontWeight: 800,
            padding: '8px 22px',
            border: `3px solid ${colors.green}`,
            borderRadius: 12,
          }}
        >
          {solveFor} = {result.value} {result.unit}
        </span>,
      )}
    </div>
  );
}
