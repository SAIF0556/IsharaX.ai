/**
 * Hindi rule data for the Trie lemmatiser (Frontend Tech Doc FE-3.4).
 *
 * The rules are DATA, not code: chapter packs may ship a richer curated set (reviewed by a
 * Hindi linguist) and the app merges it over this default, which covers the common verb
 * auxiliaries, participle endings and noun plural endings found in NCERT Class 6 text.
 * Nothing here is a translation; it only reduces an inflected form to a dictionary form that
 * can be looked up in lemma_map(lang = 'hi').
 */
export type Tense = 'past' | 'present' | 'future';

export interface AuxPhrase {
  /** Normalised tokens that follow the verb stem, for example ['रहा', 'था']. */
  tokens: readonly string[];
  tense: Tense;
}

export interface SuffixRule {
  /** Characters removed from the end of a single word. */
  suffix: string;
  /** Characters appended to the remaining stem ('' for none). */
  replace: string;
  pos: 'verb' | 'noun';
}

export interface HindiRules {
  aux: readonly AuxPhrase[];
  suffixes: readonly SuffixRule[];
  /** Hindi ending that turns a verb stem into its infinitive. */
  infinitive: string;
}

// Auxiliaries: progressive (रहा/रही/रहे), copulas (है/हैं/हो/था/थी/थे/थीं), completed (गया/गई...).
const PROGRESSIVE = ['रहा', 'रही', 'रहे', 'रहीं'];
const PAST_COPULA = ['था', 'थी', 'थे', 'थीं'];
const PRESENT_COPULA = ['है', 'हैं', 'हो', 'हूँ', 'हूं'];

export const DEFAULT_HINDI_RULES: HindiRules = {
  infinitive: 'ना',
  aux: [
    ...PROGRESSIVE.flatMap((p): AuxPhrase[] => [
      ...PAST_COPULA.map(c => ({ tokens: [p, c], tense: 'past' as const })),
      ...PRESENT_COPULA.map(c => ({ tokens: [p, c], tense: 'present' as const })),
    ]),
    ...PAST_COPULA.map(c => ({ tokens: [c], tense: 'past' as const })),
    ...PRESENT_COPULA.map(c => ({ tokens: [c], tense: 'present' as const })),
    ...['गया', 'गई', 'गयी', 'गए', 'गये', 'गईं'].map(g => ({ tokens: [g], tense: 'past' as const })),
    ...['चुका', 'चुकी', 'चुके'].map(g => ({ tokens: [g], tense: 'past' as const })),
  ],
  suffixes: [
    // Habitual / participle verb endings: खेलता, खेलती, खेलते, खेलतीं.
    { suffix: 'ती', replace: '', pos: 'verb' },
    { suffix: 'ता', replace: '', pos: 'verb' },
    { suffix: 'ते', replace: '', pos: 'verb' },
    { suffix: 'तीं', replace: '', pos: 'verb' },
    // Perfective: खेला, खेली, खेले, खेलीं.
    { suffix: 'ा', replace: '', pos: 'verb' },
    { suffix: 'ी', replace: '', pos: 'verb' },
    { suffix: 'े', replace: '', pos: 'verb' },
    // Future: खेलेगा, खेलेगी, खेलेंगे.
    { suffix: 'एगा', replace: '', pos: 'verb' },
    { suffix: 'एगी', replace: '', pos: 'verb' },
    { suffix: 'ेगा', replace: '', pos: 'verb' },
    { suffix: 'ेगी', replace: '', pos: 'verb' },
    { suffix: 'ेंगे', replace: '', pos: 'verb' },
    { suffix: 'ेंगी', replace: '', pos: 'verb' },
    // Noun plurals and oblique: किताबों, किताबें, लड़कियाँ, लड़के.
    { suffix: 'ों', replace: '', pos: 'noun' },
    { suffix: 'ें', replace: '', pos: 'noun' },
    { suffix: 'ियाँ', replace: 'ी', pos: 'noun' },
    { suffix: 'ियों', replace: 'ी', pos: 'noun' },
    { suffix: 'ाएँ', replace: 'ा', pos: 'noun' },
    { suffix: 'ाओं', replace: 'ा', pos: 'noun' },
    { suffix: 'े', replace: 'ा', pos: 'noun' },
    { suffix: 'ो', replace: '', pos: 'noun' },
  ],
};

export const DEFAULT_HINDI_STOPWORDS: readonly string[] = [
  'का', 'की', 'के', 'में', 'से', 'को', 'पर', 'और', 'या', 'भी', 'तो', 'ही', 'यह', 'वह', 'ये', 'वे',
  'एक', 'कि', 'जो', 'था', 'थी', 'थे', 'है', 'हैं', 'हो', 'रहा', 'रही', 'रहे', 'के', 'लिए', 'साथ', 'तक',
  'इस', 'उस', 'इन', 'उन', 'कर', 'करके', 'हूँ', 'हूं', 'थीं', 'क्या', 'कोई', 'कुछ',
];

export const DEFAULT_ENGLISH_STOPWORDS: readonly string[] = [
  'a', 'an', 'the', 'is', 'are', 'am', 'was', 'were', 'be', 'been', 'being', 'to', 'of', 'in', 'on', 'at',
  'and', 'or', 'but', 'it', 'its', 'this', 'that', 'these', 'those', 'for', 'with', 'by', 'as', 'from',
  'has', 'have', 'had', 'do', 'does', 'did', 'will', 'shall', 'would', 'can', 'could', 'he', 'she', 'they',
  'we', 'you', 'i', 'his', 'her', 'their', 'our', 'your', 'my', 'not', 'so', 'if', 'then', 'there',
];
