import {
  featuresOfFrame,
  fingerExtension,
  fingertipDistances,
  frameFeatures,
  nearEdge,
  normalizeHand,
  palmSize,
  pickHands,
  twoHandFeatures,
} from '@/features/mirror/handCoach/geometry';
import { LM, type Hand } from '@/features/mirror/handCoach/types';
import {
  FIST,
  frameOf,
  mirrorFrame,
  OPEN,
  otherHandedScene,
  pairApart,
  pairClose,
  POINT,
  pose,
  VEE,
} from './_support/handCoachFixtures';

function expectSameVector(a: readonly number[] | undefined, b: readonly number[] | undefined) {
  expect(a).toBeDefined();
  expect(b).toBeDefined();
  expect(a?.length).toBe(b?.length);
  (a ?? []).forEach((v, i) => expect(v).toBeCloseTo((b ?? [])[i] as number, 6));
}

function vectorOf(hands: readonly Hand[], extra: Parameters<typeof frameOf>[2] = {}, dominant: 'left' | 'right' = 'right') {
  return featuresOfFrame(frameOf(hands, 0, extra), dominant)?.vector;
}

describe('hand normalisation (AGENT-02)', () => {
  it('puts the wrist at the origin and makes the palm one unit, wherever and however big the hand is', () => {
    for (const hand of [pose(VEE), pose(VEE, { wrist: { x: 0.3, y: 0.6 }, size: 0.25 }), pose(VEE, { wrist: { x: 0.7, y: 0.5 }, size: 0.06 })]) {
      const normal = normalizeHand(hand);
      expect(normal).not.toBeNull();
      const wrist = normal?.points[LM.WRIST];
      expect(wrist?.x).toBeCloseTo(0, 9);
      expect(wrist?.y).toBeCloseTo(0, 9);
      expect(wrist?.z).toBeCloseTo(0, 9);
      expect(palmSize(normal?.points ?? [])).toBeCloseTo(1, 9);
    }
  });

  it('gives the same features for the same shape at any position and distance from the camera', () => {
    expectSameVector(vectorOf([pose(POINT)]), vectorOf([pose(POINT, { wrist: { x: 0.25, y: 0.6 }, size: 0.2 })]));
  });

  it('undoes a non-square picture using the aspect ratio', () => {
    const square = pose(VEE, { roll: 0.4 });
    const aspect = 0.75;
    const portrait: Hand = { ...square, landmarks: square.landmarks.map(p => ({ x: p.x / aspect, y: p.y, z: p.z / aspect })) };
    expectSameVector(vectorOf([square]), vectorOf([portrait], { aspectRatio: aspect }));
  });

  it('rejects malformed and collapsed hands', () => {
    const hand = pose(OPEN);
    expect(normalizeHand({ ...hand, landmarks: hand.landmarks.slice(0, 20) })).toBeNull();
    expect(normalizeHand({ ...hand, landmarks: hand.landmarks.map((p, i) => (i === 3 ? { ...p, x: NaN } : p)) })).toBeNull();
    expect(normalizeHand({ ...hand, landmarks: hand.landmarks.map(() => ({ x: 0.5, y: 0.5, z: 0 })) })).toBeNull();
    expect(frameFeatures([])).toBeNull();
  });
});

describe('finger extension and fingertip distances', () => {
  const extension = (hand: Hand) => fingerExtension(normalizeHand(hand)?.points ?? []);

  it('reads an open hand as straight and a fist as curled', () => {
    extension(pose(OPEN)).forEach(v => expect(v).toBeGreaterThan(0.85));
    extension(pose(FIST)).forEach(v => expect(v).toBeLessThan(0.3));
  });

  it('tells one raised finger from the rest', () => {
    const [thumb, index, middle, ring, little] = extension(pose(POINT));
    expect(index).toBeGreaterThan(0.85);
    for (const v of [thumb, middle, ring, little]) {
      expect(v).toBeLessThan(0.3);
    }
  });

  it('does not change when the hand turns in the picture', () => {
    const upright = normalizeHand(pose(VEE))?.points ?? [];
    const turned = normalizeHand(pose(VEE, { roll: 1.1 }))?.points ?? [];
    expectSameVector(fingerExtension(upright), fingerExtension(turned));
    expectSameVector(fingertipDistances(upright), fingertipDistances(turned));
    // ...but the orientation features do, so a turned hand is not the same feature vector.
    const a = vectorOf([pose(VEE)]) ?? [];
    const b = vectorOf([pose(VEE, { roll: 1.1 })]) ?? [];
    expect(a.some((v, i) => Math.abs(v - (b[i] as number)) > 0.05)).toBe(true);
  });
});

describe('mirror and handedness invariance (FRD 3.11)', () => {
  it('gives the same features for a selfie-mirrored picture of the same hand', () => {
    for (const hand of [pose(POINT, { roll: 0.3 }), pose(VEE, { handedness: 'left' })]) {
      const frame = frameOf([hand]);
      expectSameVector(featuresOfFrame(frame)?.vector, featuresOfFrame(mirrorFrame(frame))?.vector);
    }
  });

  it('reads a left hand making the mirror-image shape the same as the right hand', () => {
    const right = frameOf([pose(VEE, { roll: 0.5 })]);
    expectSameVector(featuresOfFrame(right)?.vector, featuresOfFrame(otherHandedScene(right))?.vector);
  });

  it('gives a left-handed signer the same two-hand features as a right-handed one', () => {
    const scene = frameOf(pairClose());
    expectSameVector(featuresOfFrame(scene, 'right')?.vector, featuresOfFrame(otherHandedScene(scene), 'left')?.vector);
    // And for a mirrored picture too.
    expectSameVector(featuresOfFrame(scene, 'right')?.vector, featuresOfFrame(mirrorFrame(scene), 'right')?.vector);
  });
});

describe('two hands', () => {
  it('picks the dominant hand as the main hand whatever the order', () => {
    const [right, left] = pairApart() as [Hand, Hand];
    expect(pickHands([left, right], 'right')?.main).toBe(right);
    expect(pickHands([left, right], 'left')?.main).toBe(left);
    expect(pickHands([left], 'right')?.main).toBe(left);
    expect(pickHands([], 'right')).toBeNull();
    expectSameVector(vectorOf([right, left]), vectorOf([left, right]));
  });

  it('records where the other hand is and how close the fingertips are', () => {
    const [right, left] = pairApart() as [Hand, Hand];
    const apart = twoHandFeatures(right, left);
    expect(apart?.offset.x).toBeLessThan(-1);
    expect(apart?.contacts).toHaveLength(30);

    const [r2, l2] = pairClose() as [Hand, Hand];
    const close = twoHandFeatures(r2, l2);
    expect(Math.min(...(close?.contacts ?? []))).toBeLessThan(Math.min(...(apart?.contacts ?? [])));
  });

  it('uses one hand when the second is unusable, and two otherwise', () => {
    const [right, left] = pairApart() as [Hand, Hand];
    expect(frameFeatures([right, left])?.handCount).toBe(2);
    expect(frameFeatures([right, { ...left, landmarks: left.landmarks.slice(0, 5) }])?.handCount).toBe(1);
  });
});

describe('nearEdge', () => {
  it('flags a hand that touches the edge of the picture', () => {
    expect(nearEdge(frameOf([pose(OPEN)]))).toBe(false);
    expect(nearEdge(frameOf([pose(OPEN, { wrist: { x: 0.98, y: 0.75 } })]))).toBe(true);
  });
});
