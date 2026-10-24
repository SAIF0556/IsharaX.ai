import React from 'react';
import { useCurrentFrame } from 'remotion';
import { parseFormula } from '../../verify/chemistry.ts';
import type { ResolvedScene } from '../../verify/storyboard.ts';
import { ramp } from '../anim.ts';
import { colors, font } from '../theme.ts';

type Props = Extract<ResolvedScene, { kind: 'chemEquation' }>;

/** "Ca(OH)2" → text with real subscripts. */
function Formula({ f }: { f: string }) {
  return (
    <>
      {f.split(/(\d+)/).map((part, i) =>
        i % 2 ? (
          <sub key={i} style={{ fontSize: '0.6em' }}>
            {part}
          </sub>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function ChemEquation({ reactants, products, coefficients }: Props) {
  const frame = useCurrentFrame();
  const species = [...reactants, ...products];
  const coefT = ramp(frame, 50, 80);
  const tableT = ramp(frame, 90, 120);
  const n = reactants.length;

  const side = (list: string[], offset: number) =>
    list.map((f, i) => (
      <React.Fragment key={f}>
        {i > 0 && <span style={{ margin: '0 10px' }}>+</span>}
        <span style={{ opacity: ramp(frame, (offset + i) * 6, (offset + i) * 6 + 18), whiteSpace: 'nowrap' }}>
          <span
            style={{
              color: colors.orange,
              fontWeight: 800,
              opacity: coefT,
              display: 'inline-block',
              width: coefT > 0 ? 'auto' : 0,
              marginRight: 4,
            }}
          >
            {coefficients[offset + i]! > 1 ? coefficients[offset + i] : ''}
          </span>
          <Formula f={f} />
        </span>
      </React.Fragment>
    ));

  const elements = [...new Set(species.flatMap((f) => [...parseFormula(f).keys()]))];
  const total = (list: string[], offset: number, el: string) =>
    list.reduce((s, f, i) => s + (parseFormula(f).get(el) ?? 0) * coefficients[offset + i]!, 0);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        fontFamily: font,
        color: colors.ink,
      }}
    >
      <div style={{ fontSize: 40, fontWeight: 700 }}>
        {side(reactants, 0)}
        <span style={{ margin: '0 16px' }}>→</span>
        {side(products, n)}
      </div>
      <table style={{ opacity: tableT, borderCollapse: 'collapse', fontSize: 22 }}>
        <thead>
          <tr>
            {['Atom', 'Left', 'Right', ''].map((h) => (
              <th key={h} style={{ padding: '4px 18px', borderBottom: `2px solid ${colors.ink}` }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {elements.map((el) => {
            const l = total(reactants, 0, el);
            const r = total(products, n, el);
            return (
              <tr key={el} style={{ textAlign: 'center' }}>
                <td style={{ padding: '3px 18px', fontWeight: 700 }}>{el}</td>
                <td>{l}</td>
                <td>{r}</td>
                <td style={{ color: colors.green, fontWeight: 800 }}>{l === r ? '✓ equal' : '✗'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
