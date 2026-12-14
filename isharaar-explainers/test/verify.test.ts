import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { balance, parseFormula } from '../src/verify/chemistry.ts';
import { solvePhysics } from '../src/verify/physics.ts';
import { pythagorasEquationText, solvePythagoras } from '../src/verify/maths.ts';
import { verifyStoryboard } from '../src/verify/storyboard.ts';
import { wrapLabel } from '../src/render/scenes/ProcessLoop.tsx';
import { timeline, toWebVtt } from '../src/timeline.ts';
import { releaseBlockers } from '../src/release.ts';

describe('chemistry', () => {
  it('parses groups and subscripts', () => {
    expect(Object.fromEntries(parseFormula('Ca(OH)2'))).toEqual({ Ca: 1, O: 2, H: 2 });
    expect(Object.fromEntries(parseFormula('Al2(SO4)3'))).toEqual({ Al: 2, S: 3, O: 12 });
  });
  it.each([
    [['H2', 'O2'], ['H2O'], [2, 1, 2]],
    [
      ['CH4', 'O2'],
      ['CO2', 'H2O'],
      [1, 2, 1, 2],
    ],
    [['Fe', 'O2'], ['Fe2O3'], [4, 3, 2]],
    [
      ['C6H12O6', 'O2'],
      ['CO2', 'H2O'],
      [1, 6, 6, 6],
    ],
    [
      ['Al', 'H2SO4'],
      ['Al2(SO4)3', 'H2'],
      [2, 3, 1, 3],
    ],
  ])('balances %j → %j', (r, p, want) => {
    expect(balance(r, p)).toEqual({ ok: true, coefficients: want });
  });
  it('rejects what cannot be balanced', () => {
    expect(balance(['H2'], ['O2']).ok).toBe(false); // elements on one side only
    expect(balance(['H2O'], ['H2O']).ok).toBe(false); // same species on both sides is not a reaction
    expect(balance(['H2', 'Xx'], ['H2O']).ok).toBe(false);
    expect(balance(['h2'], ['H2']).ok).toBe(false); // bad case
    expect(balance(['H2('], ['H2']).ok).toBe(false);
    expect(balance(['Qz', 'Cl2'], ['QzCl']).ok).toBe(false);
    expect(() => parseFormula('H2O0')).toThrow();
  });
});

describe('physics', () => {
  it('computes the unknown instead of trusting the model', () => {
    const r = solvePhysics('v=u+at', 'v', { u: 10, a: 2, t: 5 });
    expect(r).toMatchObject({ ok: true, value: 20, unit: 'm/s' });
  });
  it('solves s = ut + ½at²', () => {
    expect(solvePhysics('s=ut+1/2at^2', 's', { u: 0, a: 10, t: 3 })).toMatchObject({ ok: true, value: 45 });
  });
  it('refuses wrong, missing or extra givens and impossible values', () => {
    expect(solvePhysics('F=ma', 'F', { m: 2 }).ok).toBe(false);
    expect(solvePhysics('F=ma', 'F', { m: 2, a: 3, t: 1 }).ok).toBe(false);
    expect(solvePhysics('F=ma', 'm', { F: 10, a: 0 }).ok).toBe(false); // divide by zero
    expect(solvePhysics('v=u+at', 'v', { u: 1, a: 1, t: -2 }).ok).toBe(false); // negative time
    expect(solvePhysics('v^2=u^2+2as', 'v', { u: 0, a: -1, s: 5 }).ok).toBe(false); // negative root
    expect(solvePhysics('E=mc^2', 'E', {}).ok).toBe(false);
    expect(solvePhysics('F=ma', 'm', { F: 1e-7, a: 1 }).ok).toBe(false);
  });
});

describe('maths', () => {
  it('finds the hypotenuse and flags triples', () => {
    expect(solvePythagoras(3, 4)).toMatchObject({ c: 5, isTriple: true });
    expect(solvePythagoras(1, 1)).toMatchObject({ c: 1.4142, isTriple: false });
    expect(pythagorasEquationText(solvePythagoras(0.15, 0.15))).toContain('0.0225 + 0.0225 = 0.045');
    expect(pythagorasEquationText(solvePythagoras(3, 4))).toBe('3² + 4² = 5²   (9 + 16 = 25)');
  });
});

const good = {
  id: 'pythagoras-intro',
  subject: 'maths',
  classLevel: 9,
  topic: "Pythagoras' theorem",
  sources: ['NCERT Mathematics Class 10, ch. 6'],
  scenes: [
    {
      kind: 'pythagoras',
      caption: 'The square on the long side equals the two other squares added.',
      a: 3,
      b: 4,
    },
  ],
};

describe('storyboard', () => {
  it('resolves a valid storyboard with code-computed numbers', () => {
    const r = verifyStoryboard(good);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.storyboard.scenes[0]).toMatchObject({ result: { c: 5 } });
  });
  it('ignores any answer the model tries to smuggle in', () => {
    const r = verifyStoryboard({ ...good, scenes: [{ ...good.scenes[0], c: 99 }] });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.storyboard.scenes[0]).toMatchObject({ result: { c: 5 } });
  });
  it('rejects bad input with reasons', () => {
    expect(verifyStoryboard({}).ok).toBe(false);
    expect(verifyStoryboard({ ...good, scenes: [] }).ok).toBe(false);
    expect(verifyStoryboard({ ...good, scenes: [{ kind: 'runCode', caption: 'x' }] }).ok).toBe(false);
    const wrongSubject = verifyStoryboard({ ...good, subject: 'chemistry' });
    expect(wrongSubject).toMatchObject({ ok: false });
    const wordy = verifyStoryboard({
      ...good,
      scenes: [{ ...good.scenes[0], caption: Array(25).fill('word').join(' ') }],
    });
    expect(wordy).toMatchObject({ ok: false });
  });
  it('collects every problem, not just the first', () => {
    const r = verifyStoryboard({
      ...good,
      subject: 'chemistry',
      scenes: [
        { kind: 'chemEquation', caption: 'Hydrogen burns.', reactants: ['H2'], products: ['O2'] },
        { kind: 'pythagoras', caption: 'x', a: 3, b: 4 },
      ],
    });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.problems.length).toBeGreaterThanOrEqual(2);
  });

  it('rejects captions with numbers not in the scene inputs, while allowing inputs and chemical subscripts', () => {
    expect(
      verifyStoryboard({
        ...good,
        scenes: [{ kind: 'pythagoras', caption: 'A right triangle with sides 3 and 4.', a: 3, b: 4 }],
      }).ok,
    ).toBe(true);
    expect(
      verifyStoryboard({
        ...good,
        scenes: [{ kind: 'pythagoras', caption: 'Side lengths 3.0 and 4.', a: 3, b: 4 }],
      }).ok,
    ).toBe(true);
    expect(
      verifyStoryboard({
        ...good,
        scenes: [{ kind: 'pythagoras', caption: 'The long side is 6.', a: 3, b: 4 }],
      }),
    ).toMatchObject({ ok: false });
    expect(
      verifyStoryboard({
        ...good,
        subject: 'physics',
        scenes: [{ kind: 'physicsLaw', caption: 'It reaches 99 m/s.', law: 'v=u+at', solveFor: 'v', given: { u: 0, a: 2, t: 5 } }],
      }),
    ).toMatchObject({ ok: false });
    expect(
      verifyStoryboard({
        ...good,
        subject: 'chemistry',
        scenes: [{ kind: 'chemEquation', caption: 'CH4 burns to form CO2 and H2O.', reactants: ['CH4', 'O2'], products: ['CO2', 'H2O'] }],
      }).ok,
    ).toBe(true);
    expect(
      verifyStoryboard({
        ...good,
        subject: 'chemistry',
        scenes: [{ kind: 'chemEquation', caption: '2 H2O molecules form.', reactants: ['H2', 'O2'], products: ['H2O'] }],
      }),
    ).toMatchObject({ ok: false });
  });

  it('verifies every bundled sample storyboard', () => {
    const dir = join(__dirname, '../samples');
    for (const file of readdirSync(dir)) {
      if (!file.endsWith('.json')) continue;
      const raw = JSON.parse(readFileSync(join(dir, file), 'utf8'));
      expect(verifyStoryboard(raw)).toMatchObject({ ok: true });
    }
  });
});

describe('timeline and captions', () => {
  it('gives longer captions more time and emits WebVTT', () => {
    const r = verifyStoryboard({
      ...good,
      scenes: [
        { kind: 'pythagoras', caption: 'Short one.', a: 3, b: 4 },
        { kind: 'pythagoras', caption: Array(16).fill('word').join(' '), a: 5, b: 12 },
      ],
    });
    if (!r.ok) throw new Error(r.problems.join());
    const t = timeline(r.storyboard);
    expect(t[0]!.endMs - t[0]!.startMs).toBe(7200); // 4.2s animation + 3s hold beats the short caption
    expect(t[1]!.endMs - t[1]!.startMs).toBe(9500);
    expect(t[1]!.startMs).toBe(t[0]!.endMs);
    expect(toWebVtt(r.storyboard)).toMatch(/^WEBVTT\n\n1\n00:00:00.000 --> 00:00:07.200\nShort one\./);
  });

  it('escapes WebVTT captions, rejects newlines/arrows in schema, and wraps processLoop labels cleanly', () => {
    const htmlCaption = verifyStoryboard({
      ...good,
      scenes: [{ kind: 'pythagoras', caption: 'a < b & c', a: 3, b: 4 }],
    });
    expect(htmlCaption.ok).toBe(true);
    if (htmlCaption.ok) {
      expect(toWebVtt(htmlCaption.storyboard)).toContain('a &lt; b &amp; c');
    }
    expect(
      verifyStoryboard({ ...good, scenes: [{ kind: 'pythagoras', caption: 'line1\nline2', a: 3, b: 4 }] }).ok,
    ).toBe(false);
    expect(
      verifyStoryboard({ ...good, scenes: [{ kind: 'pythagoras', caption: 'a --> b', a: 3, b: 4 }] }).ok,
    ).toBe(false);
    expect(wrapLabel('1. Water vapour condenses into clouds')).toEqual(['1. Water vapour', 'condenses into']);
    expect(wrapLabel('1. Short')).toEqual(['1. Short']);
    expect(
      verifyStoryboard({
        ...good,
        subject: 'biology',
        scenes: [
          {
            kind: 'processLoop',
            caption: 'Cycle.',
            steps: ['a'.repeat(37), 'Clouds form', 'Rain falls'],
          },
        ],
      }).ok,
    ).toBe(false);
  });
});

describe('release gate', () => {
  it('blocks everything while there is no review board', () => {
    expect(releaseBlockers([]).length).toBe(2);
    expect(
      releaseBlockers([
        { reviewerId: 'a', deaf: false },
        { reviewerId: 'b', deaf: false },
        { reviewerId: 'c', deaf: false },
      ]),
    ).toHaveLength(1);
    expect(
      releaseBlockers([
        { reviewerId: 'a', deaf: true },
        { reviewerId: 'b', deaf: false },
        { reviewerId: 'c', deaf: false },
      ]),
    ).toEqual([]);
  });
});
