import { applyReview, createScheduler, DAY_MS, defaultParams, resultFor, type CardState } from '@/lib/fsrs/scheduler';

const T0 = Date.UTC(2026, 9, 1, 9, 0, 0);
const deterministic = () => createScheduler(defaultParams({ enable_fuzz: false }));

describe('FSRS wrapper (FE-2.1)', () => {
  it('maps outcomes to ratings and never uses Easy', () => {
    expect(resultFor({ correct: true, hinted: false })).toBe('good');
    expect(resultFor({ correct: true, hinted: true })).toBe('hard');
    expect(resultFor({ correct: false, hinted: false })).toBe('again');
    expect(resultFor({ correct: false, hinted: true })).toBe('again');
  });

  it('schedules a new word for a later day, never minutes later', () => {
    const s = deterministic();
    for (const result of ['again', 'hard', 'good'] as const) {
      const card = applyReview(s, null, result, T0);
      expect(card.dueAt - T0).toBeGreaterThanOrEqual(DAY_MS);
    }
  });

  it('grows intervals on repeated good answers and shortens them after a lapse', () => {
    const s = deterministic();
    let card: CardState | null = null;
    let now = T0;
    const intervals: number[] = [];
    for (let i = 0; i < 4; i += 1) {
      card = applyReview(s, card, 'good', now);
      intervals.push(card.dueAt - now);
      now = card.dueAt;
    }
    expect(intervals[3] ?? 0).toBeGreaterThan(intervals[1] ?? 0);
    const lapsed = applyReview(s, card, 'again', now);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.dueAt - now).toBeLessThan(intervals[3] ?? 0);
  });

  it('brings starred (difficult) words back sooner, capped at half the interval', () => {
    const s = deterministic();
    let card: CardState | null = null;
    let now = T0;
    for (let i = 0; i < 3; i += 1) {
      card = applyReview(s, card, 'good', now);
      now = card.dueAt;
    }
    const plain = applyReview(s, card, 'good', now);
    const starred = applyReview(s, card, 'good', now, { starred: true });
    expect(starred.dueAt - now).toBeLessThan(plain.dueAt - now);
    expect(starred.dueAt - now).toBeGreaterThanOrEqual(Math.round((plain.dueAt - now) / 2) - 1);
  });

  it('clamps a clock set backwards instead of using negative elapsed time', () => {
    const s = deterministic();
    const first = applyReview(s, null, 'good', T0 + 10 * DAY_MS);
    const back = applyReview(s, first, 'good', T0);
    expect(back.lastReviewAt).toBe(first.lastReviewAt);
    expect(Number.isFinite(back.stability)).toBe(true);
    expect(back.dueAt).toBeGreaterThan(first.lastReviewAt);
  });

  it('replays deterministically from a stored log', () => {
    const log: Array<{ result: 'again' | 'hard' | 'good'; dayOffset: number }> = [
      { result: 'good', dayOffset: 0 },
      { result: 'hard', dayOffset: 2 },
      { result: 'good', dayOffset: 5 },
      { result: 'again', dayOffset: 12 },
      { result: 'good', dayOffset: 14 },
    ];
    const replay = () => {
      const s = deterministic();
      return log.reduce<CardState | null>((card, e) => applyReview(s, card, e.result, T0 + e.dayOffset * DAY_MS), null);
    };
    expect(replay()).toEqual(replay());
  });

  it('schedules a 20-card session in under 50 ms', () => {
    const s = createScheduler();
    let cards: Array<CardState | null> = Array.from({ length: 20 }, () => null);
    // warm the JIT like a real session that follows app start
    cards = cards.map(c => applyReview(s, c, 'good', T0));
    const start = Date.now();
    cards.map(c => applyReview(s, c, 'good', T0 + 2 * DAY_MS));
    expect(Date.now() - start).toBeLessThan(50);
  });

  it('keeps a sensible load over 90 days x 100 words (<= 20 reviews per day)', () => {
    const s = deterministic();
    const cards = new Map<number, CardState>();
    const perDay: number[] = [];
    const introducePerDay = 4;
    let nextWord = 0;
    for (let day = 0; day < 90; day += 1) {
      const now = T0 + day * DAY_MS;
      const due = [...cards.entries()].filter(([, c]) => c.dueAt <= now + 12 * 60 * 60 * 1000);
      let reviews = 0;
      // the learner mostly gets words right; every 7th answer is wrong
      due.forEach(([id, c], i) => {
        const result = (id + i + day) % 7 === 0 ? 'again' : 'good';
        cards.set(id, applyReview(s, c, result, now));
        reviews += 1;
      });
      for (let n = 0; n < introducePerDay && nextWord < 100; n += 1, nextWord += 1) {
        cards.set(nextWord, applyReview(s, null, 'good', now));
        reviews += 1;
      }
      perDay.push(reviews);
    }
    expect(Math.max(...perDay)).toBeLessThanOrEqual(20);
    // after the library is fully introduced the daily load must settle well below the cap
    expect(perDay.slice(60).reduce((a, b) => a + b, 0) / 30).toBeLessThan(10);
  });
});
