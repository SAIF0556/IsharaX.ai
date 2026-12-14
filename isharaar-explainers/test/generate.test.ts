import { describe, expect, it } from 'vitest';
import { extractJson, generateStoryboard, type LlmClient } from '../src/generate/generate.ts';
import { groundingProblems } from '../src/generate/grounding.ts';
import { verifyStoryboard } from '../src/verify/storyboard.ts';

const SRC = [
  {
    label: 'NCERT Science Class 6, ch. 14',
    text: 'Water evaporates from the sea. Clouds form. Rain falls on the land. Rivers flow back to the sea.',
  },
];

const good = {
  id: 'water-cycle',
  subject: 'biology',
  classLevel: 6,
  topic: 'The water cycle',
  sources: ['NCERT Science Class 6, ch. 14'],
  scenes: [
    {
      kind: 'processLoop',
      caption: 'Water moves in a cycle.',
      steps: ['Evaporation', 'Clouds form', 'Rain falls'],
    },
  ],
};
const req = { topic: 'The water cycle', subject: 'biology' as const, classLevel: 6, sources: SRC };

/** A stand-in for the API: returns scripted replies in order and records what it was sent. */
function fake(replies: (string | { stop_reason: string })[]) {
  const sent: { role: string; content: string }[][] = [];
  let i = 0;
  const llm: LlmClient = {
    async create(p) {
      sent.push(p.messages.map((m) => ({ ...m })));
      const r = replies[i++];
      if (r === undefined)
        throw new Error('fake ran out of scripted replies: the code called the API more times than expected');
      const usage = { input_tokens: 1000, output_tokens: 500 };
      return typeof r === 'string'
        ? { content: [{ type: 'text', text: r }], usage, stop_reason: 'end_turn' }
        : { content: [], usage, stop_reason: r.stop_reason };
    },
  };
  return { llm, sent };
}

describe('extractJson', () => {
  it('handles code fences and surrounding prose', () => {
    expect(extractJson('Here you go:\n```json\n{"a":1}\n```')).toEqual({ a: 1 });
    expect(() => extractJson('no json')).toThrow();
  });
});

describe('generateStoryboard', () => {
  it('accepts a valid first reply and prices the call', async () => {
    const { llm } = fake([JSON.stringify(good)]);
    const r = await generateStoryboard(llm, req);
    expect(r).toMatchObject({ ok: true, attempts: 1 });
    // 1000 in × $4/M + 500 out × $20/M
    expect(r.costUsd).toBeCloseTo(0.014, 6);
  });

  it('feeds the checker’s reasons back and accepts the repair', async () => {
    const bad = { ...good, scenes: [{ kind: 'pythagoras', caption: 'x', a: 3, b: 4 }] }; // wrong subject
    const { llm, sent } = fake([JSON.stringify(bad), JSON.stringify(good)]);
    const r = await generateStoryboard(llm, req);
    expect(r).toMatchObject({ ok: true, attempts: 2 });
    const repair = sent[1]!.at(-1)!;
    expect(repair.role).toBe('user');
    expect(repair.content).toContain('not allowed in a biology storyboard');
  });

  it('gives up after maxAttempts and reports why', async () => {
    const { llm } = fake(Array(3).fill('not json at all'));
    const r = await generateStoryboard(llm, req);
    expect(r).toMatchObject({ ok: false, reason: 'malformed', attempts: 3 });
  });

  it('rejects invented sources and ungrounded process steps, then repairs', async () => {
    const invented = {
      ...good,
      sources: ['Wikipedia'],
      scenes: [{ ...good.scenes[0]!, steps: ['Photosynthesis', 'Mitosis', 'Osmosis'] }],
    };
    const { llm } = fake([JSON.stringify(invented), JSON.stringify(good)]);
    const r = await generateStoryboard(llm, req);
    expect(r).toMatchObject({ ok: true, attempts: 2 });
  });

  it('does not retry a refusal, and respects a model that declines the topic', async () => {
    const refused = fake([{ stop_reason: 'refusal' }]);
    expect(await generateStoryboard(refused.llm, req)).toMatchObject({
      ok: false,
      reason: 'refused',
      attempts: 1,
    });
    const declined = fake([JSON.stringify({ error: 'cannot be shown with these scenes' })]);
    expect(await generateStoryboard(declined.llm, req)).toMatchObject({
      ok: false,
      reason: 'declined',
      attempts: 1,
    });
  });

  it('never trusts an answer the model smuggles in', async () => {
    const sb = {
      id: 'pyth-x',
      subject: 'maths',
      classLevel: 9,
      topic: 'Pythagoras',
      sources: [SRC[0]!.label],
      scenes: [{ kind: 'pythagoras', caption: 'A right triangle.', a: 3, b: 4, c: 99 }],
    };
    const { llm } = fake([JSON.stringify(sb)]);
    const r = await generateStoryboard(llm, { ...req, subject: 'maths' });
    expect(r.ok && r.storyboard.scenes[0]).toMatchObject({ result: { c: 5 } });
  });
  it('stops on max_tokens truncation and never sends an empty assistant message on retry', async () => {
    const truncated = fake([{ stop_reason: 'max_tokens' }]);
    expect(await generateStoryboard(truncated.llm, req)).toMatchObject({
      ok: false,
      reason: 'truncated',
      attempts: 1,
    });

    const emptyFirst = fake([{ stop_reason: 'end_turn' }, JSON.stringify(good)]);
    const repaired = await generateStoryboard(emptyFirst.llm, req);
    expect(repaired).toMatchObject({ ok: true, attempts: 2 });
    for (const callMessages of emptyFirst.sent) {
      for (const msg of callMessages) {
        expect(msg.content.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

describe('grounding', () => {
  it('passes grounded process steps', () => {
    const v = verifyStoryboard(good);
    if (!v.ok) throw new Error(v.problems.join());
    expect(groundingProblems(v.storyboard, SRC)).toEqual([]);
  });

  it('catches ungrounded short-word process steps', () => {
    const v = verifyStoryboard({
      ...good,
      scenes: [{ kind: 'processLoop', caption: 'Water cycle.', steps: ['Evaporation', 'Clouds form', 'Fog'] }],
    });
    if (!v.ok) throw new Error(v.problems.join());
    const problems = groundingProblems(v.storyboard, SRC);
    expect(problems.some((p) => p.includes('scenes.0.steps.2'))).toBe(true);
  });
});
