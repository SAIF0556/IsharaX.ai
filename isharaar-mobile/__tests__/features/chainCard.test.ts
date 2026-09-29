import { seedDevContent } from '@/data/content/devSeed';
import { createWordsRepo, type FingerspellClip } from '@/data/repositories/wordsRepo';
import {
  buildChainSteps,
  chainReducer,
  currentStep,
  highlightedCharIndex,
  initialChainState,
  nextVideoClip,
  type ChainEvent,
  type ChainState,
  type ClipRef,
} from '@/features/chaincard/chainMachine';
import { composeFingerspelling, spellableSymbols } from '@/features/chaincard/fingerspelling';
import { loadChainCard } from '@/features/chaincard/loadChainCard';
import { planSlots } from '@/features/chaincard/playerSlots';
import { openTestDb } from '../../test/sqlite';

const clip = (name: string): ClipRef => ({ mp4: `${name}.mp4`, webp: null, durationMs: 600 });
const SIGN = clip('sign');

function cat(found = true, hasPicture = true) {
  return buildChainSteps({
    found,
    hasPicture,
    sign: SIGN,
    letters: [...'cat'].map((ch, charIndex) => ({ charIndex, clip: clip(ch) })),
  });
}

function run(state: ChainState, ...events: ChainEvent[]): ChainState {
  return events.reduce(chainReducer, state);
}

const endCurrent = (s: ChainState): ChainEvent => ({ type: 'STEP_ENDED', index: s.index });

function playToEnd(state: ChainState, maxSteps = 50): ChainState[] {
  const seen = [state];
  let s = state;
  while (s.status === 'playing' && seen.length < maxSteps) {
    s = chainReducer(s, endCurrent(s));
    seen.push(s);
  }
  return seen;
}

describe('fingerspelling composition', () => {
  it('spells letters and digits only, keeping exact character positions for the highlight', () => {
    expect(spellableSymbols("Well-known 6's")).toEqual([...'wellknown6s']);
    const clips = new Map<string, FingerspellClip>([['a', { symbol: 'a', video: 'fs/a.mp4', webp: null, durationMs: 500 }]]);
    expect(composeFingerspelling('A-a b', clips)).toEqual([
      { symbol: 'a', charIndex: 0, clip: clips.get('a') },
      { symbol: 'a', charIndex: 2, clip: clips.get('a') },
      { symbol: 'b', charIndex: 4, clip: null },
    ]);
  });
});

describe('Chain Card sequence', () => {
  it('found word: sign → each letter → print → picture → sign again', () => {
    expect(cat().map(s => s.phase)).toEqual([
      'sign',
      'fingerspell',
      'fingerspell',
      'fingerspell',
      'print',
      'picture',
      'signReplay',
    ]);
  });

  it('skips the picture step when the word has no picture', () => {
    expect(cat(true, false).map(s => s.phase)).not.toContain('picture');
  });

  it('not found: fingerspelling then print only (no sign, no picture)', () => {
    expect(cat(false).map(s => s.phase)).toEqual(['fingerspell', 'fingerspell', 'fingerspell', 'print']);
  });

  it('auto-plays every step once and stops', () => {
    const states = playToEnd(initialChainState(cat(), { rate: 1, mirror: false }));
    expect(states.map(s => currentStep(s)?.phase)).toEqual([
      'sign',
      'fingerspell',
      'fingerspell',
      'fingerspell',
      'print',
      'picture',
      'signReplay',
      'signReplay',
    ]);
    expect(states.at(-1)?.status).toBe('done');
  });

  it('highlights the letter being fingerspelled, and nothing otherwise', () => {
    const states = playToEnd(initialChainState(cat(), { rate: 1, mirror: false }));
    expect(states.map(highlightedCharIndex)).toEqual([null, 0, 1, 2, null, null, null, null]);
  });

  it('loops back to the start when loop is on, bumping the epoch', () => {
    let s = run(initialChainState(cat(), { rate: 1, mirror: false }), { type: 'TOGGLE_LOOP' });
    const epochs: number[] = [];
    for (let i = 0; i < 7; i++) {
      s = chainReducer(s, endCurrent(s));
      epochs.push(s.epoch);
    }
    expect(s).toMatchObject({ index: 0, status: 'playing' });
    expect(epochs).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('ignores stale "ended" events from a step that is no longer current', () => {
    const s = run(initialChainState(cat(), { rate: 1, mirror: false }), { type: 'STEP_ENDED', index: 0 });
    expect(chainReducer(s, { type: 'STEP_ENDED', index: 0 })).toBe(s);
  });

  it('pause and resume keep the position', () => {
    const s = run(initialChainState(cat(), { rate: 1, mirror: false }), { type: 'STEP_ENDED', index: 0 }, { type: 'PAUSE' });
    expect(s).toMatchObject({ index: 1, status: 'paused' });
    expect(run(s, { type: 'RESUME' })).toMatchObject({ index: 1, status: 'playing' });
  });

  it('replay restarts from the sign with a new epoch, even from the same index', () => {
    const start = initialChainState(cat(), { rate: 1, mirror: false });
    const done = playToEnd(start).at(-1) as ChainState;
    const replayed = run(done, { type: 'REPLAY' });
    expect(replayed).toMatchObject({ index: 0, status: 'playing' });
    expect(replayed.epoch).toBeGreaterThan(done.epoch);
    expect(run(start, { type: 'REPLAY' }).epoch).toBe(1);
  });

  it('jumps to a phase', () => {
    expect(run(initialChainState(cat(), { rate: 1, mirror: false }), { type: 'JUMP', phase: 'print' })).toMatchObject({
      index: 4,
    });
  });

  it('speed and mirror are state, not sequencing', () => {
    const s = run(initialChainState(cat(), { rate: 1, mirror: false }), { type: 'SET_RATE', rate: 0.5 }, { type: 'TOGGLE_MIRROR' });
    expect(s).toMatchObject({ rate: 0.5, mirror: true, index: 0 });
  });

  it('nextVideoClip skips stills and wraps only when looping', () => {
    const atPrint = run(initialChainState(cat(), { rate: 1, mirror: false }), { type: 'JUMP', phase: 'print' });
    expect(nextVideoClip(atPrint)).toBe(SIGN);
    const atEnd = run(atPrint, { type: 'JUMP', phase: 'signReplay' });
    expect(nextVideoClip(atEnd)).toBeNull();
    expect(nextVideoClip(run(atEnd, { type: 'TOGGLE_LOOP' }))).toBe(SIGN);
  });
});

describe('warm player pool', () => {
  it('alternates clips between two players and preloads the next one', () => {
    const steps = cat();
    expect(planSlots(steps, 0, false)).toEqual({
      active: 0,
      slots: [{ stepIndex: 0, uri: 'sign.mp4' }, { stepIndex: 1, uri: 'c.mp4' }],
    });
    expect(planSlots(steps, 1, false)).toEqual({
      active: 1,
      slots: [{ stepIndex: 2, uri: 'a.mp4' }, { stepIndex: 1, uri: 'c.mp4' }],
    });
  });

  it('keeps preloading the sign replay across the print and picture stills', () => {
    const steps = cat();
    const plan = planSlots(steps, 4, false);
    expect(plan.active).toBeNull();
    expect(plan.slots.find(s => s?.stepIndex === 6)?.uri).toBe('sign.mp4');
  });

  it('never evicts the playing clip on an odd-length loop wrap', () => {
    const steps = cat(); // 5 playable clips: sign, c, a, t, sign
    const last = planSlots(steps, 6, true);
    expect(last.active).toBe(0);
    expect(last.slots[0]).toEqual({ stepIndex: 6, uri: 'sign.mp4' });
    expect(last.slots[1]).toBeNull();
  });

  it('skips steps whose clip is missing from the pack', () => {
    const steps = buildChainSteps({
      found: true,
      hasPicture: false,
      sign: { mp4: null, webp: null, durationMs: null },
      letters: [{ charIndex: 0, clip: clip('x') }],
    });
    expect(planSlots(steps, 0, false)).toEqual({ active: null, slots: [{ stepIndex: 1, uri: 'x.mp4' }, null] });
  });
});

describe('loadChainCard (real content DB)', () => {
  it('resolves media and runtime fingerspelling for a found word', async () => {
    const db = openTestDb();
    await seedDevContent(db);
    const data = await loadChainCard({ kind: 'word', wordId: 'w_book' }, createWordsRepo(db));
    expect(data).toMatchObject({ found: true, printEn: 'book', printHi: 'किताब' });
    const letters = data.steps.filter(s => s.phase === 'fingerspell');
    expect(letters).toHaveLength(4);
    expect(letters[1]).toMatchObject({ clip: { mp4: 'file:///android_asset/starter/fs/o.mp4' }, charIndex: 1 });
  });

  it('builds the Not Found card from the scanned text', async () => {
    const db = openTestDb();
    await seedDevContent(db);
    const data = await loadChainCard({ kind: 'notFound', text: 'soil' }, createWordsRepo(db));
    expect(data.found).toBe(false);
    expect(data.steps.map(s => s.phase)).toEqual(['fingerspell', 'fingerspell', 'fingerspell', 'fingerspell', 'print']);
  });
});
