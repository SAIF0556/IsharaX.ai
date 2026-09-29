// English inflection generator for lemma_map (BE-2.9). Rules plus irregular tables, tuned for
// NCERT Class 6 text, which follows British spelling ("travelled", "labelled"). Output is meant to
// be spot-checked by a human; anything uncertain is reported rather than guessed.

import { normaliseToken } from '../pack-format/normalise.ts';

export type Pos = 'noun' | 'verb' | 'adj' | 'adv' | 'num' | 'pron' | 'other';

export interface Inflection {
  surface: string;
  origin: 'lemma' | 'rule' | 'irregular';
  /** 0 = the lemma itself, 1 = an inflected form. Lower rank wins on device when forms collide. */
  rank: number;
}

// ---------------------------------------------------------------------------------------------
// Irregular tables
// ---------------------------------------------------------------------------------------------

// prettier-ignore
const IRREGULAR_PLURALS: Record<string, string[]> = {
  child: ['children'], man: ['men'], woman: ['women'], person: ['people', 'persons'], foot: ['feet'],
  tooth: ['teeth'], goose: ['geese'], mouse: ['mice'], ox: ['oxen'], louse: ['lice'],
  leaf: ['leaves'], knife: ['knives'], wife: ['wives'], life: ['lives'], half: ['halves'], wolf: ['wolves'],
  calf: ['calves'], shelf: ['shelves'], loaf: ['loaves'], thief: ['thieves'], self: ['selves'], elf: ['elves'],
  scarf: ['scarves', 'scarfs'], hoof: ['hooves', 'hoofs'], sheep: ['sheep'], deer: ['deer'], fish: ['fish', 'fishes'],
  aircraft: ['aircraft'], series: ['series'], species: ['species'], cactus: ['cacti', 'cactuses'],
  fungus: ['fungi'], nucleus: ['nuclei'], radius: ['radii'], stimulus: ['stimuli'], datum: ['data'],
  bacterium: ['bacteria'], medium: ['media', 'mediums'], criterion: ['criteria'], phenomenon: ['phenomena'],
  analysis: ['analyses'], axis: ['axes'], crisis: ['crises'], thesis: ['theses'], basis: ['bases'],
  index: ['indices', 'indexes'], appendix: ['appendices', 'appendixes'], larva: ['larvae'],
  formula: ['formulae', 'formulas'], antenna: ['antennae', 'antennas'], alga: ['algae'], vertebra: ['vertebrae'],
  potato: ['potatoes'], tomato: ['tomatoes'], hero: ['heroes'], echo: ['echoes'], volcano: ['volcanoes'],
  mango: ['mangoes', 'mangos'], buffalo: ['buffaloes'], mosquito: ['mosquitoes'], torpedo: ['torpedoes'],
  domino: ['dominoes'], veto: ['vetoes'], cargo: ['cargoes'],
};

/** base → [past, past participle(s)...] */
// prettier-ignore
const IRREGULAR_VERBS: Record<string, string[]> = {
  arise: ['arose', 'arisen'], awake: ['awoke', 'awoken'], be: ['am', 'is', 'are', 'was', 'were', 'been', 'being'],
  bear: ['bore', 'borne', 'born'], beat: ['beat', 'beaten'], become: ['became', 'become'], begin: ['began', 'begun', 'beginning'],
  bend: ['bent'], bet: ['bet'], bind: ['bound'], bite: ['bit', 'bitten'], bleed: ['bled'], blow: ['blew', 'blown'],
  break: ['broke', 'broken'], breed: ['bred'], bring: ['brought'], build: ['built'], burn: ['burnt', 'burned'],
  burst: ['burst'], buy: ['bought'], catch: ['caught'], choose: ['chose', 'chosen'], cling: ['clung'],
  come: ['came', 'come'], cost: ['cost'], creep: ['crept'], cut: ['cut', 'cutting'], deal: ['dealt'], dig: ['dug', 'digging'],
  do: ['does', 'did', 'done'], draw: ['drew', 'drawn'], dream: ['dreamt', 'dreamed'], drink: ['drank', 'drunk'],
  drive: ['drove', 'driven'], eat: ['ate', 'eaten'], fall: ['fell', 'fallen'], feed: ['fed'], feel: ['felt'],
  fight: ['fought'], find: ['found'], flee: ['fled'], fling: ['flung'], fly: ['flew', 'flown', 'flies'],
  forbid: ['forbade', 'forbidden', 'forbidding'], forget: ['forgot', 'forgotten', 'forgetting'],
  forgive: ['forgave', 'forgiven'], freeze: ['froze', 'frozen'], get: ['got', 'gotten', 'getting'], give: ['gave', 'given'],
  go: ['goes', 'went', 'gone'], grind: ['ground'], grow: ['grew', 'grown'], hang: ['hung', 'hanged'],
  have: ['has', 'had', 'having'], hear: ['heard'], hide: ['hid', 'hidden'], hit: ['hit', 'hitting'], hold: ['held'],
  hurt: ['hurt'], keep: ['kept'], kneel: ['knelt', 'kneeled'], know: ['knew', 'known'], lay: ['laid'], lead: ['led'],
  lean: ['leant', 'leaned'], leap: ['leapt', 'leaped'], learn: ['learnt', 'learned'], leave: ['left'], lend: ['lent'],
  let: ['let', 'letting'], lie: ['lay', 'lain', 'lied', 'lying'], light: ['lit', 'lighted'], lose: ['lost'], make: ['made'],
  mean: ['meant'], meet: ['met'], pay: ['paid'], put: ['put', 'putting'], quit: ['quit', 'quitting'], read: ['read'],
  ride: ['rode', 'ridden'], ring: ['rang', 'rung'], rise: ['rose', 'risen'], run: ['ran', 'run', 'running'], say: ['said'],
  see: ['saw', 'seen'], seek: ['sought'], sell: ['sold'], send: ['sent'], set: ['set', 'setting'], sew: ['sewed', 'sewn'],
  shake: ['shook', 'shaken'], shine: ['shone', 'shined'], shoot: ['shot'], show: ['showed', 'shown'],
  shrink: ['shrank', 'shrunk'], shut: ['shut', 'shutting'], sing: ['sang', 'sung'], sink: ['sank', 'sunk'],
  sit: ['sat', 'sitting'], sleep: ['slept'], slide: ['slid'], smell: ['smelt', 'smelled'], speak: ['spoke', 'spoken'],
  spell: ['spelt', 'spelled'], spend: ['spent'], spill: ['spilt', 'spilled'], spin: ['spun', 'spinning'],
  split: ['split', 'splitting'], spread: ['spread'], spring: ['sprang', 'sprung'], stand: ['stood'], steal: ['stole', 'stolen'],
  stick: ['stuck'], sting: ['stung'], strike: ['struck'], swear: ['swore', 'sworn'], sweep: ['swept'], swim: ['swam', 'swum', 'swimming'],
  swing: ['swung'], take: ['took', 'taken'], teach: ['taught'], tear: ['tore', 'torn'], tell: ['told'], think: ['thought'],
  throw: ['threw', 'thrown'], understand: ['understood'], wake: ['woke', 'woken'], wear: ['wore', 'worn'],
  weave: ['wove', 'woven'], weep: ['wept'], win: ['won', 'winning'], wind: ['wound'], write: ['wrote', 'written'],
};

// prettier-ignore
const IRREGULAR_ADJECTIVES: Record<string, string[]> = {
  good: ['better', 'best'], bad: ['worse', 'worst'], far: ['farther', 'further', 'farthest', 'furthest'],
  little: ['less', 'least'], many: ['more', 'most'], much: ['more', 'most'], old: ['older', 'oldest', 'elder', 'eldest'],
};

/** Multi-syllable verbs with final stress that double the last consonant (admit → admitted). */
// prettier-ignore
const STRESS_FINAL_DOUBLING = new Set([
  'admit', 'commit', 'occur', 'prefer', 'refer', 'regret', 'permit', 'control', 'patrol', 'equip', 'omit',
  'submit', 'transfer', 'compel', 'expel', 'propel', 'rebel', 'repel', 'excel', 'confer', 'defer', 'deter', 'infer',
]);

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

// ---------------------------------------------------------------------------------------------
// Rules
// ---------------------------------------------------------------------------------------------

function isVowel(c: string | undefined): boolean {
  return c !== undefined && VOWELS.has(c);
}

function syllables(word: string): number {
  const groups = word.replace(/e$/, '').match(/[aeiouy]+/g);
  return Math.max(1, groups?.length ?? 1);
}

/** Consonant-vowel-consonant ending of a stressed final syllable: stop → stopp-, big → bigg-. */
function doublesFinalConsonant(word: string): boolean {
  if (STRESS_FINAL_DOUBLING.has(word)) return true;
  if (syllables(word) !== 1 || word.length < 3) return false;
  const [c1, v, c2] = [word.at(-3), word.at(-2), word.at(-1)];
  return !isVowel(c1) && isVowel(v) && !isVowel(c2) && !['w', 'x', 'y'].includes(c2 ?? '');
}

/** British doubling of final -l after a single vowel (travel → travelled), plus the US form. */
function britishLStems(word: string): string[] {
  if (syllables(word) >= 2 && word.endsWith('l') && isVowel(word.at(-2)) && !isVowel(word.at(-3))) {
    return [word + 'l', word];
  }
  return [];
}

export function sibilantPlural(word: string): string {
  if (/(s|x|z|ch|sh)$/.test(word)) return word + 'es';
  if (/[^aeiou]y$/.test(word)) return word.slice(0, -1) + 'ies';
  return word + 's';
}

function thirdPerson(verb: string): string {
  if (/[^aeiou]o$/.test(verb)) return verb + 'es';
  return sibilantPlural(verb);
}

function pastRegular(verb: string): string[] {
  const l = britishLStems(verb);
  if (l.length) return l.map((stem) => stem + 'ed');
  if (verb.endsWith('e')) return [verb + 'd'];
  if (/[^aeiou]y$/.test(verb)) return [verb.slice(0, -1) + 'ied'];
  if (doublesFinalConsonant(verb)) return [verb + verb.at(-1) + 'ed'];
  return [verb + 'ed'];
}

function presentParticiple(verb: string): string[] {
  const l = britishLStems(verb);
  if (l.length) return l.map((stem) => stem + 'ing');
  if (verb.endsWith('ie')) return [verb.slice(0, -2) + 'ying'];
  if (/(ee|ye|oe)$/.test(verb) || verb === 'be') return [verb + 'ing'];
  if (verb.endsWith('e') && verb.length > 2) return [verb.slice(0, -1) + 'ing'];
  if (doublesFinalConsonant(verb)) return [verb + verb.at(-1) + 'ing'];
  return [verb + 'ing'];
}

function comparatives(adj: string): string[] {
  const n = syllables(adj);
  const inflects = n === 1 || (n === 2 && /(y|ow|le|er)$/.test(adj));
  if (!inflects) return [];
  if (adj.endsWith('e')) return [adj + 'r', adj + 'st'];
  if (/[^aeiou]y$/.test(adj)) return [adj.slice(0, -1) + 'ier', adj.slice(0, -1) + 'iest'];
  if (doublesFinalConsonant(adj)) return [adj + adj.at(-1) + 'er', adj + adj.at(-1) + 'est'];
  return [adj + 'er', adj + 'est'];
}

// ---------------------------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------------------------

export interface InflectResult {
  inflections: Inflection[];
  /** Why nothing beyond the lemma was generated, when that happens. */
  note?: string;
}

export function inflectEnglish(lemma: string, pos: readonly string[]): InflectResult {
  const base = normaliseToken(lemma, 'en');
  if (base === null || base !== lemma) {
    return {
      inflections: [],
      note: `lemma "${lemma}" is not a single normalised token (multi-word or punctuation)`,
    };
  }
  const forms = new Map<string, Inflection>();
  const add = (surface: string, origin: Inflection['origin']) => {
    const normalised = normaliseToken(surface, 'en');
    if (normalised === null || normalised !== surface)
      throw new Error(`generated form "${surface}" is not normalised`);
    if (!forms.has(surface)) forms.set(surface, { surface, origin, rank: origin === 'lemma' ? 0 : 1 });
  };
  add(base, 'lemma');

  for (const p of pos) {
    if (p === 'noun') {
      const irregular = IRREGULAR_PLURALS[base];
      if (irregular) irregular.forEach((f) => add(f, 'irregular'));
      else add(sibilantPlural(base), 'rule');
    } else if (p === 'verb') {
      // Irregular entries are added first, so a rule producing the same string ("goes") keeps the
      // irregular origin. Irregular lists spell out any -ing form the rules would get wrong.
      const irregular = IRREGULAR_VERBS[base] ?? [];
      irregular.forEach((f) => add(f, 'irregular'));
      if (base === 'be') continue;
      if (base !== 'have') add(thirdPerson(base), 'rule');
      if (irregular.length === 0) pastRegular(base).forEach((f) => add(f, 'rule'));
      if (!irregular.some((f) => f.endsWith('ing'))) presentParticiple(base).forEach((f) => add(f, 'rule'));
    } else if (p === 'adj') {
      const irregular = IRREGULAR_ADJECTIVES[base];
      if (irregular) irregular.forEach((f) => add(f, 'irregular'));
      else comparatives(base).forEach((f) => add(f, 'rule'));
    }
  }
  const inflections = [...forms.values()];
  return pos.length === 0
    ? { inflections, note: 'no part of speech recorded: only the lemma itself is mapped' }
    : { inflections };
}

export interface LemmaWord {
  id: string;
  lemma_en: string | null;
  pos: string[];
}

export interface LemmaRow {
  surface_form: string;
  word_id: string;
  origin: Inflection['origin'];
  rank: number;
}

export interface LemmaReport {
  rows: LemmaRow[];
  notes: { word_id: string; note: string }[];
  /** Surface forms that map to more than one word; lowest rank wins on device, humans should check. */
  collisions: { surface_form: string; word_ids: string[] }[];
}

export function generateEnglishLemmaMap(words: readonly LemmaWord[]): LemmaReport {
  const rows: LemmaRow[] = [];
  const notes: LemmaReport['notes'] = [];
  const bySurface = new Map<string, string[]>();
  for (const w of [...words].sort((a, b) => a.id.localeCompare(b.id))) {
    if (!w.lemma_en) continue;
    const { inflections, note } = inflectEnglish(w.lemma_en, w.pos);
    if (note) notes.push({ word_id: w.id, note });
    for (const inf of inflections) {
      rows.push({ surface_form: inf.surface, word_id: w.id, origin: inf.origin, rank: inf.rank });
      bySurface.set(inf.surface, [...(bySurface.get(inf.surface) ?? []), w.id]);
    }
  }
  const collisions = [...bySurface.entries()]
    .filter(([, ids]) => ids.length > 1)
    .map(([surface_form, word_ids]) => ({ surface_form, word_ids }))
    .sort((a, b) => a.surface_form.localeCompare(b.surface_form));
  return { rows, notes, collisions };
}
