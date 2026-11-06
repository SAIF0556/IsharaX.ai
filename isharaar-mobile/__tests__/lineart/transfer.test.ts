import { buildPrompt, extractScene, parseExtraction } from '@/lineart/figure/extract';
import { PICTURE_SCENES, sceneCueIds, sceneForSentence, sceneFrameAt, scenePeriod, sentenceKey } from '@/lineart/figure/scenes';
import { DOG_SCENES, validateScene, validateTransferScene } from '@/lineart/figure/schema';
import { TRANSFER_PERIOD, transferFrameAt } from '@/lineart/figure/stage';
import { toSvg } from '@/lineart/frame';
import type { Role } from '@/lineart/scene';

const COLORS: Record<Role, string> = { ink: '#000', grid: '#ccc', primary: '#00f', accent: '#f60', tint: '#eef', glow: '#fe8' };
const scene = DOG_SCENES[0]!;
const svg = (t: number) => toSvg(transferFrameAt(scene, t), COLORS);
const food = (t: number) => transferFrameAt(scene, t).items.find(i => i.kind === 'circle' && i.fill === 'accent');

describe('transfer scene (He threw the food to the dog)', () => {
  it('loops: a frame one period later is identical', () => {
    for (const t of [0, 0.7, 1.9, 2.5, 3.3]) {
      expect(svg(t + TRANSFER_PERIOD)).toBe(svg(t));
    }
  });

  it('holds the food in the hand, then flies it to the dog, then it is eaten', () => {
    const inHand = food(0.5)!;
    const flying = food(2.5)!;
    const nearDog = food(2.95)!;
    expect(inHand.pts[0]![0]).toBeLessThan(120);
    expect(flying.pts[0]![0]).toBeGreaterThan(inHand.pts[0]![0]);
    expect(nearDog.pts[0]![0]).toBeGreaterThan(flying.pts[0]![0]);
    expect(nearDog.pts[0]![0]).toBeLessThan(220);
    expect(food(3.6)).toBeUndefined();
  });

  it('moves the throwing arm: different frames before the wind-up, at the wind-up and after the release', () => {
    expect(new Set([svg(0.5), svg(1.5), svg(2.0), svg(3.0)]).size).toBe(4);
  });

  it('matches a golden frame at the release', () => {
    expect(svg(2.0)).toMatchSnapshot();
  });
});

describe('scene lookup', () => {
  it('finds a scene by sentence, ignoring case, spacing and end punctuation', () => {
    expect(sentenceKey('  He THREW the food   to the dog! ')).toBe('he threw the food to the dog');
    expect(sceneForSentence('he threw the food to the dog')).toEqual(scene);
    expect(sceneForSentence('Ram is running.')).toBeDefined();
  });

  it('shows no picture for a sentence without a scene', () => {
    expect(sceneForSentence('Some of the food he was munching towards the dog.')).toBeUndefined();
  });

  it('plays every bundled scene: a period, cue ids and a non-empty frame', () => {
    expect(PICTURE_SCENES.length).toBeGreaterThanOrEqual(4);
    for (const s of PICTURE_SCENES) {
      expect(scenePeriod(s)).toBeGreaterThan(0);
      expect(sceneCueIds(s).length).toBeGreaterThan(0);
      expect(sceneFrameAt(s, 0.3).items.length).toBeGreaterThan(3);
    }
  });
});

describe('transfer validation', () => {
  it('fails closed with a reason', () => {
    const reason = (patch: object) => {
      const v = validateTransferScene({ ...scene, ...patch });
      return v.ok ? 'ok' : v.reason;
    };
    expect(reason({})).toBe('ok');
    expect(reason({ verb: 'kick' })).toBe('verb');
    expect(reason({ object: 'car' })).toBe('object');
    expect(reason({ recipient: { figure: 'cat' } })).toBe('recipient');
    expect(reason({ agent: { figure: 'robot', name: 'He' } })).toBe('figure');
    expect(reason({ wordMap: [{ word: 'x', role: 'noun' }] })).toBe('malformed');
    expect(validateScene({ ...scene, kind: 'other' }).ok).toBe(false);
  });
});

describe('extractor', () => {
  const good = JSON.stringify({ ...scene, text: 'echoed wrongly' });

  it('puts the allowed vocabulary and the sentence in the prompt', () => {
    const p = buildPrompt('He threw the food to the dog.');
    expect(p).toContain('"dog"');
    expect(p).toContain('"throw"');
    expect(p).toContain('He threw the food to the dog.');
  });

  it('accepts a reply in a code fence and always keeps the sentence as given', () => {
    const r = parseExtraction('```json\n' + good + '\n```', 'He threw the food to the dog.');
    expect(r.ok && r.scene.text).toBe('He threw the food to the dog.');
  });

  it('reports unsupported, invalid and unreadable replies', () => {
    expect(parseExtraction('{"unsupported": true, "reason": "needs two verbs"}', 's')).toEqual({ ok: false, reason: 'unsupported: needs two verbs' });
    expect(parseExtraction(JSON.stringify({ ...scene, verb: 'kick' }), 's')).toEqual({ ok: false, reason: 'invalid: verb' });
    expect(parseExtraction('I cannot do that', 's')).toEqual({ ok: false, reason: 'no-json' });
    expect(parseExtraction('{oops}', 's')).toEqual({ ok: false, reason: 'bad-json' });
  });

  it('calls the model through the function it is given, and survives a model error', async () => {
    const seen: string[] = [];
    const ok = await extractScene('He threw the food to the dog.', async p => {
      seen.push(p);
      return good;
    });
    expect(ok.ok).toBe(true);
    expect(seen).toHaveLength(1);
    expect(await extractScene('x', async () => { throw new Error('down'); })).toEqual({ ok: false, reason: 'model-error' });
  });
});
