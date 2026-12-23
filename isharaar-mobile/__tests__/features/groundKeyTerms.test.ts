import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { candidatesFor, groundKeyTerms, type GroundDeps } from '@/features/sentence/groundKeyTerms';

jest.mock('@/features/library/librarySigns', () => ({ findLibrarySigns: jest.fn() }));
jest.mock('@/features/scanner/resolveWord', () => ({ resolveScannedWord: jest.fn() }));

const video = (id: number, title: string): LibraryVideo =>
  ({ id, title, lang: 'en', variant: 1, driveId: `d${id}`, bytes: 1, inBooks: false, gloss: '' }) as LibraryVideo;

function deps(words: Record<string, string>, library: Record<string, LibraryVideo[]>): GroundDeps & {
  resolveWord: jest.Mock;
  findLibrary: jest.Mock;
} {
  return {
    resolveWord: jest.fn(async (text: string): Promise<ChainTarget> => {
      const id = words[text.toLowerCase()];
      return id ? { kind: 'word', wordId: id } : { kind: 'notFound', text };
    }),
    findLibrary: jest.fn(async (text: string) => library[text.toLowerCase()] ?? []),
  };
}

describe('candidatesFor', () => {
  it('lists the term then synonyms, without blanks or repeats', () => {
    expect(candidatesFor({ term: ' Plant ', signSynonyms: ['plant', ' ', 'tree', 'Tree', 'leaf'], glossHint: '' })).toEqual([
      'Plant',
      'tree',
      'leaf',
    ]);
  });
});

describe('groundKeyTerms (AGENT-01 client-side grounding)', () => {
  it('prefers a starter-pack sign, trying synonyms in order', async () => {
    const d = deps({ food: 'w-food' }, { photosynthesis: [video(1, 'Photosynthesis')] });
    const [term] = await groundKeyTerms([{ term: 'photosynthesis', signSynonyms: ['meal', 'food'], glossHint: 'plants make food' }], d);
    expect(term).toEqual({ term: 'photosynthesis', glossHint: 'plants make food', wordId: 'w-food', library: null, matched: 'food' });
  });

  it('falls back to the Signs Library when the pack has no sign', async () => {
    const v = video(7, 'Sun');
    const d = deps({}, { sun: [v] });
    const [term] = await groundKeyTerms([{ term: 'sunlight', signSynonyms: ['sun'], glossHint: '' }], d);
    expect(term).toMatchObject({ wordId: null, library: v, matched: 'sun' });
  });

  it('leaves an unmatched term without a sign instead of guessing', async () => {
    const [term] = await groundKeyTerms([{ term: 'chlorophyll', signSynonyms: ['green'], glossHint: 'green colour' }], deps({}, {}));
    expect(term).toEqual({ term: 'chlorophyll', glossHint: 'green colour', wordId: null, library: null, matched: null });
  });

  it('treats a failing lookup as no match', async () => {
    const d = deps({}, {});
    d.resolveWord.mockRejectedValue(new Error('content.db closed'));
    d.findLibrary.mockRejectedValue(new Error('library.db missing'));
    const [term] = await groundKeyTerms([{ term: 'leaf', signSynonyms: [], glossHint: '' }], d);
    expect(term?.matched).toBeNull();
  });
});
