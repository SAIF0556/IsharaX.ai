/**
 * Sentence to scene. This module builds the prompt, parses the model's reply and validates it; it does
 * not call any model itself. The caller passes `complete` (a function that sends the prompt to a model and
 * returns its text), so this runs in the content pipeline or a backend that holds the key, never on the
 * phone, and tests can pass a fake. Anything that does not validate comes back as unsupported.
 */
import { ACTIONS, FIGURES, MANNERS, OBJECTS, RECIPIENTS, TRANSFER_VERBS, WORD_ROLES, validateScene, type AnyScene } from './schema.ts';

export type Extraction = { ok: true; scene: AnyScene } | { ok: false; reason: string };
export type Complete = (prompt: string) => Promise<string>;

export function buildPrompt(sentence: string): string {
  const list = (xs: readonly string[]) => xs.map(x => `"${x}"`).join(', ');
  return [
    'You turn one English sentence into a scene for a line-art animation that helps deaf children understand it.',
    'Reply with ONE JSON object and nothing else. Never invent words outside the allowed lists.',
    '',
    'Two kinds of scene exist.',
    `1. A figure doing an action: {"text", "actor":{"figure":${list(FIGURES)},"name"}, "action":${list(ACTIONS)}, "aspect":"ongoing", "manner":${list(MANNERS)} or null, "wordMap":[...]}`,
    `2. A figure sending an object to another: {"kind":"transfer", "text", "agent":{"figure":${list(FIGURES)},"name"}, "verb":${list(TRANSFER_VERBS)}, "object":${list(OBJECTS)}, "recipient":{"figure":${list(RECIPIENTS)}}, "wordMap":[...]}`,
    `wordMap lists the printed words that trigger the picture: {"word": the word as printed, "role": one of ${list(WORD_ROLES)}}.`,
    '"text" must be the sentence exactly as given.',
    '',
    'If the sentence cannot be drawn with these lists (another verb, figure, object, tense or structure), reply {"unsupported": true, "reason": "<short reason>"}. A wrong picture is worse than none.',
    '',
    `Sentence: ${JSON.stringify(sentence)}`,
  ].join('\n');
}

/** Pull the JSON object out of a model reply (it may arrive in a code fence) and validate it. */
export function parseExtraction(raw: string, sentence: string): Extraction {
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) {
    return { ok: false, reason: 'no-json' };
  }
  let data: unknown;
  try {
    data = JSON.parse(raw.slice(start, end + 1));
  } catch {
    return { ok: false, reason: 'bad-json' };
  }
  if (typeof data === 'object' && data !== null && (data as { unsupported?: unknown }).unsupported === true) {
    const reason = (data as { reason?: unknown }).reason;
    return { ok: false, reason: typeof reason === 'string' ? `unsupported: ${reason}` : 'unsupported' };
  }
  // The scene always carries the sentence as given, whatever the model echoed back.
  const v = validateScene(typeof data === 'object' && data !== null ? { ...data, text: sentence } : data);
  return v.ok ? v : { ok: false, reason: `invalid: ${v.reason}` };
}

export async function extractScene(sentence: string, complete: Complete): Promise<Extraction> {
  try {
    return parseExtraction(await complete(buildPrompt(sentence)), sentence);
  } catch {
    return { ok: false, reason: 'model-error' };
  }
}
