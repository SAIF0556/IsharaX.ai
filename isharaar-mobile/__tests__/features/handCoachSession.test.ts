import {
  coachEvents,
  coachReducer,
  currentLetter,
  sessionProgress,
  startSession,
  summarize,
  type CoachAction,
  type CoachSession,
} from '@/features/mirror/handCoach/coachSession';

function play(session: CoachSession, actions: readonly CoachAction[]): CoachSession {
  return actions.reduce(coachReducer, session);
}

describe('coach session reducer (AGENT-02)', () => {
  it('asks for the letters and digits of the word in order, skipping spaces and marks', () => {
    const s = startSession('Book');
    expect(s.letters).toEqual(['b', 'o', 'o', 'k']);
    expect(s.statuses).toEqual(['pending', 'pending', 'pending', 'pending']);
    expect(currentLetter(s)).toBe('b');
    expect(sessionProgress(s)).toBe(0);
    expect(startSession("X-ray 2").letters).toEqual(['x', 'r', 'a', 'y', '2']);
  });

  it('counts only the letter being asked for; anything else is ignored, not marked wrong', () => {
    const s = startSession('ab');
    expect(coachReducer(s, { type: 'letterHeld', label: 'b' })).toBe(s);
    const next = coachReducer(s, { type: 'letterHeld', label: 'a' });
    expect(next.statuses).toEqual(['done', 'pending']);
    expect(currentLetter(next)).toBe('b');
    expect(sessionProgress(next)).toBe(0.5);
  });

  it('skips a letter and finishes after the last one', () => {
    const s = play(startSession('abc'), [{ type: 'letterHeld', label: 'a' }, { type: 'skip' }, { type: 'letterHeld', label: 'c' }]);
    expect(s.statuses).toEqual(['done', 'skipped', 'done']);
    expect(s.finished).toBe(true);
    expect(currentLetter(s)).toBeNull();
    expect(summarize(s)).toEqual({
      word: 'abc',
      letters: ['a', 'b', 'c'],
      statuses: ['done', 'skipped', 'done'],
      done: 2,
      skipped: 1,
      total: 3,
      endedEarly: false,
    });
  });

  it('can finish early, leaving the rest untried', () => {
    const s = play(startSession('abc'), [{ type: 'letterHeld', label: 'a' }, { type: 'finish' }]);
    expect(s.finished).toBe(true);
    expect(s.statuses).toEqual(['done', 'pending', 'pending']);
    expect(summarize(s)).toMatchObject({ done: 1, skipped: 0, total: 3, endedEarly: true });
  });

  it('ignores everything but restart once finished', () => {
    const done = play(startSession('a'), [{ type: 'letterHeld', label: 'a' }]);
    expect(coachReducer(done, { type: 'skip' })).toBe(done);
    expect(coachReducer(done, { type: 'letterHeld', label: 'a' })).toBe(done);
    expect(coachReducer(done, { type: 'finish' })).toBe(done);
    expect(coachReducer(done, { type: 'restart' })).toEqual(startSession('a'));
  });

  it('has nothing to ask for a word with no Latin letters or digits', () => {
    const s = startSession('पौधा');
    expect(s.letters).toEqual([]);
    expect(s.finished).toBe(true);
    expect(currentLetter(s)).toBeNull();
  });
});

describe('coach events (letter done / word done callbacks)', () => {
  it('reports each letter as it is done and the word when it finishes', () => {
    const s0 = startSession('ab');
    const s1 = coachReducer(s0, { type: 'letterHeld', label: 'a' });
    expect(coachEvents(s0, s1)).toEqual([{ type: 'letterDone', letter: 'a', index: 0 }]);
    const s2 = coachReducer(s1, { type: 'letterHeld', label: 'b' });
    expect(coachEvents(s1, s2)).toEqual([
      { type: 'letterDone', letter: 'b', index: 1 },
      { type: 'wordDone', summary: summarize(s2) },
    ]);
  });

  it('reports a skip only through the summary, and nothing for no change or a restart', () => {
    const s0 = startSession('ab');
    const s1 = coachReducer(s0, { type: 'skip' });
    expect(coachEvents(s0, s1)).toEqual([]);
    const s2 = coachReducer(s1, { type: 'finish' });
    expect(coachEvents(s1, s2)).toEqual([{ type: 'wordDone', summary: expect.objectContaining({ skipped: 1, endedEarly: true }) }]);
    expect(coachEvents(s2, s2)).toEqual([]);
    expect(coachEvents(s2, coachReducer(s2, { type: 'restart' }))).toEqual([]);
  });
});
