import { resolveScannedWord } from '@/features/scanner/resolveWord';

const LEMMAS: Record<string, string> = { 'hi:किताब': 'w_book', 'hi:खेलना': 'w_play', 'en:book': 'w_book' };

jest.mock('@/data/repositories', () => ({
  repos: () => ({
    words: {
      lookupSurfaceForm: async (lang: string, form: string) => {
        const id = LEMMAS[`${lang}:${form}`];
        return id ? [id] : [];
      },
    },
  }),
}));

describe('resolveScannedWord', () => {
  it('looks a Devanagari token up in the Hindi lemma map', async () => {
    await expect(resolveScannedWord('किताब')).resolves.toEqual({ kind: 'word', wordId: 'w_book' });
  });

  it('reduces inflected Hindi forms to the dictionary form', async () => {
    await expect(resolveScannedWord('किताबों।')).resolves.toEqual({ kind: 'word', wordId: 'w_book' });
    await expect(resolveScannedWord('खेलती')).resolves.toEqual({ kind: 'word', wordId: 'w_play' });
  });

  it('returns not-found with the Hindi text for an unknown Devanagari word', async () => {
    await expect(resolveScannedWord('विज्ञान')).resolves.toEqual({ kind: 'notFound', text: 'विज्ञान' });
  });

  it('still resolves English tokens through the English path', async () => {
    await expect(resolveScannedWord('Book,')).resolves.toEqual({ kind: 'word', wordId: 'w_book' });
  });
});
