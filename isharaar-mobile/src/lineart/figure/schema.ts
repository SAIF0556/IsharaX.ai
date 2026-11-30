/**
 * Scene JSON v0 for Picture Meaning (subset of section 4.1 of the Picture Meaning technical document):
 * one clause, one actor, one looping action. `validateFigureScene` fails closed: anything the figure
 * library cannot draw is reported as unsupported, and the app then shows no picture.
 */
export const FIGURES = ['boy', 'girl', 'child'] as const;
export const ACTIONS = ['run', 'walk', 'jump', 'sit', 'eat', 'hold', 'throw', 'say'] as const;
/** Longest quotation a speech bubble carries. */
export const MAX_SAYS = 16;
/** Things a figure can hold, eat or throw (drawn as a small glyph in the hand). */
export const HELD_OBJECTS = ['ball', 'bag', 'book', 'flower', 'banana', 'glass', 'basket', 'bell', 'food'] as const;
/** Places drawn as a backdrop. */
export const PLACES = ['tree', 'house', 'school', 'table', 'bed', 'mat'] as const;
/** Actions that need an object to make sense. */
export const OBJECT_ACTIONS = ['hold', 'throw'] as const;
/** Four-legged animals, drawn by their own renderer. They walk, run, jump, sit and eat; they cannot hold or throw. */
export const ANIMALS = ['dog', 'cat', 'horse', 'lamb'] as const;
export const ANIMAL_ACTIONS = ['walk', 'run', 'jump', 'sit', 'eat', 'say'] as const;
/** What an animal can be shown eating. */
export const ANIMAL_FOODS = ['food', 'banana'] as const;
export const GROUP_SIZES = [1, 2, 3] as const;
export const TENSES = ['past', 'present', 'future'] as const;
export const MANNERS = ['fast', 'slow'] as const;
export const WORD_ROLES = ['actor', 'action', 'manner', 'object', 'recipient', 'path', 'place'] as const;
export const TRANSFER_VERBS = ['throw'] as const;
export const OBJECTS = ['food'] as const;
export const RECIPIENTS = ['dog'] as const;

export type FigureName = (typeof FIGURES)[number];
export type AnimalName = (typeof ANIMALS)[number];
/** Who does the action: a person figure or an animal. */
export type ActorFigure = FigureName | AnimalName;
export type ActionName = (typeof ACTIONS)[number];
export type MannerName = (typeof MANNERS)[number];
export type TenseName = (typeof TENSES)[number];
export type WordRole = 'actor' | 'action' | 'manner' | 'object' | 'recipient' | 'path' | 'place';
export type HeldObject = (typeof HELD_OBJECTS)[number];
export type PlaceName = (typeof PLACES)[number];

export interface FigureScene {
  /** The sentence as printed. */
  text: string;
  /** `count` 2 or 3 draws a pair or a small group doing the same thing together ("Anju and Farida", "They"). */
  actor: { figure: ActorFigure; name: string; count?: 1 | 2 | 3 };
  action: ActionName;
  aspect: 'ongoing';
  manner: MannerName | null;
  /** When it happens, shown as a timeline strip (before, now, after). Absent: no strip (hand-written scenes). */
  tense?: TenseName;
  /** For "say": the words in the speech bubble, exactly as quoted in the sentence. Absent: a bubble with dots. */
  says?: string;
  /** "did not run": a cross is drawn over the action. */
  negated?: boolean;
  /** What is held, eaten or thrown. Required for hold and throw. */
  object?: HeldObject;
  /** A backdrop the figure is at or going to. */
  place?: PlaceName;
  /** Which printed word triggers which part of the picture (the app highlights it while the cue plays). */
  wordMap: Array<{ word: string; role: WordRole }>;
}

export type Unsupported = 'malformed' | 'figure' | 'action' | 'aspect' | 'manner' | 'tense' | 'object' | 'place';
export type Validated = { ok: true; scene: FigureScene } | { ok: false; reason: Unsupported };

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const oneOf = <T extends string>(list: readonly T[], v: unknown): v is T => typeof v === 'string' && (list as readonly string[]).includes(v);

export function validateFigureScene(input: unknown): Validated {
  const actor = isObject(input) && isObject(input.actor) ? input.actor : undefined;
  const text = isObject(input) ? input.text : undefined;
  const name = actor?.name;
  if (!isObject(input) || !actor || typeof text !== 'string' || typeof name !== 'string') {
    return { ok: false, reason: 'malformed' };
  }
  const figure = actor.figure;
  const action = input.action;
  if (!oneOf(FIGURES, figure) && !oneOf(ANIMALS, figure)) {
    return { ok: false, reason: 'figure' };
  }
  if (!oneOf(ACTIONS, action)) {
    return { ok: false, reason: 'action' };
  }
  const isAnimal = oneOf(ANIMALS, figure);
  // Horses do not sit like a dog or a cat; drawing one that way would be a wrong picture.
  if (isAnimal && (!oneOf(ANIMAL_ACTIONS, action) || (figure === 'horse' && action === 'sit'))) {
    return { ok: false, reason: 'action' };
  }
  const rawCount = actor.count ?? undefined;
  const count = (GROUP_SIZES as readonly unknown[]).includes(rawCount) ? (rawCount as 1 | 2 | 3) : undefined;
  if (rawCount !== undefined && count === undefined) {
    return { ok: false, reason: 'malformed' };
  }
  if (input.aspect !== 'ongoing') {
    return { ok: false, reason: 'aspect' };
  }
  const manner = input.manner ?? null;
  if (manner !== null && !oneOf(MANNERS, manner)) {
    return { ok: false, reason: 'manner' };
  }
  const tense = input.tense ?? undefined;
  if (tense !== undefined && !oneOf(TENSES, tense)) {
    return { ok: false, reason: 'tense' };
  }
  const saysRaw = input.says ?? undefined;
  if (saysRaw !== undefined && (action !== 'say' || typeof saysRaw !== 'string' || saysRaw.trim() === '' || saysRaw.length > MAX_SAYS)) {
    return { ok: false, reason: 'malformed' };
  }
  const negatedRaw = input.negated ?? undefined;
  if (negatedRaw !== undefined && typeof negatedRaw !== 'boolean') {
    return { ok: false, reason: 'malformed' };
  }
  const object = input.object ?? undefined;
  if (object !== undefined && !oneOf(HELD_OBJECTS, object)) {
    return { ok: false, reason: 'object' };
  }
  if (object === undefined && oneOf(OBJECT_ACTIONS, action)) {
    return { ok: false, reason: 'object' };
  }
  if (isAnimal && object !== undefined && !(action === 'eat' && oneOf(ANIMAL_FOODS, object))) {
    return { ok: false, reason: 'object' };
  }
  const place = input.place ?? undefined;
  if (place !== undefined && !oneOf(PLACES, place)) {
    return { ok: false, reason: 'place' };
  }
  // A mat is something an animal sits on; nobody else is drawn on one.
  if (place === 'mat' && !(isAnimal && action === 'sit')) {
    return { ok: false, reason: 'place' };
  }
  const wordMap = Array.isArray(input.wordMap) ? input.wordMap : [];
  const words: FigureScene['wordMap'] = [];
  for (const w of wordMap) {
    const role = isObject(w) ? w.role : undefined;
    if (!isObject(w) || typeof w.word !== 'string' || !oneOf(WORD_ROLES, role)) {
      return { ok: false, reason: 'malformed' };
    }
    words.push({ word: w.word, role });
  }
  return {
    ok: true,
    scene: { text, actor: { figure, name, ...(count && count > 1 ? { count } : {}) }, action, aspect: 'ongoing', manner, ...(tense ? { tense } : {}), ...(negatedRaw ? { negated: true } : {}), ...(saysRaw ? { says: saysRaw.trim() } : {}), ...(object ? { object } : {}), ...(place ? { place } : {}), wordMap: words },
  };
}

/** Hand-written scenes for the prototype (no extractor yet). */
export const RAM_SCENES: FigureScene[] = [
  {
    text: 'Ram is running.',
    actor: { figure: 'boy', name: 'Ram' },
    action: 'run',
    aspect: 'ongoing',
    manner: null,
    wordMap: [{ word: 'Ram', role: 'actor' }, { word: 'running', role: 'action' }],
  },
  {
    text: 'Ram is running fast.',
    actor: { figure: 'boy', name: 'Ram' },
    action: 'run',
    aspect: 'ongoing',
    manner: 'fast',
    wordMap: [{ word: 'Ram', role: 'actor' }, { word: 'running', role: 'action' }, { word: 'fast', role: 'manner' }],
  },
  {
    text: 'Ram is running slowly.',
    actor: { figure: 'boy', name: 'Ram' },
    action: 'run',
    aspect: 'ongoing',
    manner: 'slow',
    wordMap: [{ word: 'Ram', role: 'actor' }, { word: 'running', role: 'action' }, { word: 'slowly', role: 'manner' }],
  },
];

// ---------------------------------------------------------------------------------------------------
// Transfer scenes: one figure sends an object along a path to another figure ("He threw the food to the dog").

export type TransferVerb = (typeof TRANSFER_VERBS)[number];
export type ObjectName = (typeof OBJECTS)[number];
export type RecipientName = (typeof RECIPIENTS)[number];

export interface TransferScene {
  kind: 'transfer';
  text: string;
  agent: { figure: FigureName; name: string };
  verb: TransferVerb;
  object: ObjectName;
  recipient: { figure: RecipientName };
  wordMap: Array<{ word: string; role: WordRole }>;
}

/** Any scene the renderer can play. */
export type AnyScene = FigureScene | TransferScene;
export type ValidatedAny = { ok: true; scene: AnyScene } | { ok: false; reason: Unsupported | 'verb' | 'object' | 'recipient' };

function readWordMap(raw: unknown): FigureScene['wordMap'] | null {
  const words: FigureScene['wordMap'] = [];
  for (const w of Array.isArray(raw) ? raw : []) {
    const role = isObject(w) ? w.role : undefined;
    if (!isObject(w) || typeof w.word !== 'string' || !oneOf(WORD_ROLES, role)) {
      return null;
    }
    words.push({ word: w.word, role });
  }
  return words;
}

export function validateTransferScene(input: unknown): ValidatedAny {
  if (!isObject(input) || input.kind !== 'transfer' || typeof input.text !== 'string') {
    return { ok: false, reason: 'malformed' };
  }
  const agent = input.agent;
  const recipient = input.recipient;
  if (!isObject(agent) || typeof agent.name !== 'string' || !isObject(recipient)) {
    return { ok: false, reason: 'malformed' };
  }
  if (!oneOf(FIGURES, agent.figure)) {
    return { ok: false, reason: 'figure' };
  }
  if (!oneOf(TRANSFER_VERBS, input.verb)) {
    return { ok: false, reason: 'verb' };
  }
  if (!oneOf(OBJECTS, input.object)) {
    return { ok: false, reason: 'object' };
  }
  if (!oneOf(RECIPIENTS, recipient.figure)) {
    return { ok: false, reason: 'recipient' };
  }
  const wordMap = readWordMap(input.wordMap);
  if (!wordMap) {
    return { ok: false, reason: 'malformed' };
  }
  return {
    ok: true,
    scene: { kind: 'transfer', text: input.text, agent: { figure: agent.figure, name: agent.name }, verb: input.verb, object: input.object, recipient: { figure: recipient.figure }, wordMap },
  };
}

/** Validate either kind of scene (fails closed). */
export function validateScene(input: unknown): ValidatedAny {
  return isObject(input) && input.kind === 'transfer' ? validateTransferScene(input) : validateFigureScene(input);
}

export const DOG_SCENES: TransferScene[] = [
  {
    kind: 'transfer',
    text: 'He threw the food to the dog.',
    agent: { figure: 'boy', name: 'He' },
    verb: 'throw',
    object: 'food',
    recipient: { figure: 'dog' },
    wordMap: [{ word: 'He', role: 'actor' }, { word: 'threw', role: 'action' }, { word: 'food', role: 'object' }, { word: 'to', role: 'path' }, { word: 'dog', role: 'recipient' }],
  },
];
