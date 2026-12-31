import { bundledTemplates } from '@/features/mirror/handCoach/bundledTemplates';
import {
  canCoachWord,
  classifyFrame,
  compileTemplateFile,
  TemplateFileError,
  UNKNOWN_LABEL,
  type CompiledTemplate,
} from '@/features/mirror/handCoach/classifier';
import bundledFile from '@/features/mirror/handCoach/templates/islFingerspelling.json';
import {
  FIST,
  frameOf,
  mirrorFrame,
  NO_HANDS,
  OPEN,
  otherHandedScene,
  pairApart,
  pairClose,
  POINT,
  pose,
  sample,
  templateFile,
  VEE,
} from './_support/handCoachFixtures';

// Synthetic shapes with arbitrary labels: NOT ISL letters.
const ONE_HAND = templateFile([
  sample('open', [pose(OPEN)]),
  sample('open', [pose(OPEN, { roll: 0.15, jitter: 0.02, seed: 3 })]),
  sample('fist', [pose(FIST)]),
  sample('point', [pose(POINT)]),
  sample('vee', [pose(VEE)]),
]);
const TWO_HANDS = templateFile([sample('apart', pairApart()), sample('close', pairClose())]);

describe('bundled templates', () => {
  it('ships empty until Deaf reviewers record real samples', () => {
    expect(bundledFile.templates).toEqual([]);
    expect(bundledFile._comment).toMatch(/Deaf/);
    expect(bundledFile._comment).toMatch(/[Nn]ever type in or invent/);
    expect(bundledTemplates()).toEqual([]);
  });
});

describe('compileTemplateFile', () => {
  it('compiles one- and two-hand samples into feature vectors', () => {
    const templates = compileTemplateFile(templateFile([...ONE_HAND.templates, ...TWO_HANDS.templates]));
    expect(templates.map(t => [t.label, t.handCount])).toEqual([
      ['open', 1],
      ['open', 1],
      ['fist', 1],
      ['point', 1],
      ['vee', 1],
      ['apart', 2],
      ['close', 2],
    ]);
    expect(templates[0]?.vector.length).toBeGreaterThan(10);
    expect((templates[5]?.vector.length ?? 0) > (templates[0]?.vector.length ?? 0)).toBe(true);
  });

  it.each([
    ['a wrong version', { version: 2, templates: [] }],
    ['no templates array', { version: 1 }],
    ['the reserved label', templateFile([sample(UNKNOWN_LABEL, [pose(OPEN)])])],
    ['an uppercase label', templateFile([sample('A', [pose(OPEN)])])],
    ['three hands', templateFile([sample('x', [pose(OPEN), pose(OPEN), pose(OPEN)])])],
    ['no hands', templateFile([sample('x', [])])],
    ['a bad dominant hand', templateFile([{ ...sample('x', [pose(OPEN)]), dominantHand: 'both' as never }])],
    ['a bad aspect ratio', templateFile([sample('x', [pose(OPEN)], { aspectRatio: 0 })])],
  ])('rejects %s', (_, file) => {
    expect(() => compileTemplateFile(file)).toThrow(TemplateFileError);
  });

  it('rejects a hand with the wrong number of landmarks or non-numbers', () => {
    const good = sample('x', [pose(OPEN)]);
    const short = { ...good, hands: [{ ...good.hands[0], handedness: 'right' as const, landmarks: good.hands[0]?.landmarks.slice(0, 20) ?? [] }] };
    expect(() => compileTemplateFile(templateFile([short]))).toThrow(/21 landmarks/);
    const nan = JSON.parse(JSON.stringify(good).replace(/\[([\d.e-]+),/, '["x",'));
    expect(() => compileTemplateFile(templateFile([nan]))).toThrow(/finite numbers/);
  });
});

describe('classifyFrame', () => {
  let oneHand: CompiledTemplate[];
  let twoHands: CompiledTemplate[];
  beforeAll(() => {
    oneHand = compileTemplateFile(ONE_HAND);
    twoHands = compileTemplateFile(TWO_HANDS);
  });

  it.each([
    ['open', OPEN],
    ['fist', FIST],
    ['point', POINT],
    ['vee', VEE],
  ] as const)('recognises a slightly shaky %s anywhere in the picture', (label, shape) => {
    const hand = pose(shape, { wrist: { x: 0.4, y: 0.7 }, size: 0.18, jitter: 0.02, seed: 11 });
    const result = classifyFrame(frameOf([hand]), oneHand);
    expect(result.label).toBe(label);
    expect(result.nearest).toBe(label);
    expect(result.confidence).toBeGreaterThanOrEqual(0.8);
  });

  it('recognises the mirror image and the left-handed version of a shape', () => {
    const frame = frameOf([pose(VEE, { jitter: 0.01 })]);
    expect(classifyFrame(mirrorFrame(frame), oneHand).label).toBe('vee');
    expect(classifyFrame(otherHandedScene(frame), oneHand).label).toBe('vee');
  });

  it('says unknown for a shape halfway between two templates', () => {
    const between = pose([0, 1, 0.5, 0, 0]);
    const result = classifyFrame(frameOf([between]), oneHand);
    expect(result.label).toBe(UNKNOWN_LABEL);
    expect(['point', 'vee']).toContain(result.nearest);
    expect(result.confidence).toBeLessThan(0.8);
  });

  it('says unknown with no hands, no templates, or no template with that many hands', () => {
    expect(classifyFrame(NO_HANDS(0), oneHand)).toEqual({ label: UNKNOWN_LABEL, confidence: 0, nearest: null });
    expect(classifyFrame(frameOf([pose(OPEN)]), [])).toEqual({ label: UNKNOWN_LABEL, confidence: 0, nearest: null });
    expect(classifyFrame(frameOf(pairApart()), oneHand)).toEqual({ label: UNKNOWN_LABEL, confidence: 0, nearest: null });
    expect(classifyFrame(frameOf([pose(POINT)]), twoHands).nearest).toBeNull();
  });

  it('tells two-hand templates apart, for left-handed signers too', () => {
    expect(classifyFrame(frameOf(pairApart({ jitter: 0.02, seed: 5 })), twoHands).label).toBe('apart');
    const close = frameOf(pairClose({ jitter: 0.02, seed: 9 }));
    expect(classifyFrame(close, twoHands).label).toBe('close');
    expect(classifyFrame(otherHandedScene(close), twoHands, { dominantHand: 'left' }).label).toBe('close');
    expect(classifyFrame(mirrorFrame(close), twoHands).label).toBe('close');
  });

  it('honours a stricter threshold', () => {
    const shaky = frameOf([pose(POINT, { jitter: 0.06, seed: 2 })]);
    const relaxed = classifyFrame(shaky, oneHand);
    expect(relaxed.nearest).toBe('point');
    const strict = classifyFrame(shaky, oneHand, { threshold: Math.min(1, relaxed.confidence + 0.001) });
    expect(strict.label).toBe(UNKNOWN_LABEL);
    expect(strict.nearest).toBe('point');
  });
});

describe('canCoachWord', () => {
  // Arbitrary letter labels on synthetic shapes, only to test coverage.
  const templates = compileTemplateFile(templateFile([sample('a', [pose(OPEN)]), sample('b', [pose(FIST)])]));

  it('needs a template for every letter of the word', () => {
    expect(canCoachWord('Ab-ba', templates)).toBe(true);
    expect(canCoachWord('abc', templates)).toBe(false);
    expect(canCoachWord('', templates)).toBe(false);
    expect(canCoachWord('पौधा', templates)).toBe(false);
    expect(canCoachWord('ab', [])).toBe(false);
  });
});
