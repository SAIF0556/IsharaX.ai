import type { PageWord } from '@/data/repositories/booksRepo';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { distinctTokens, pageWordIds } from '@/features/books/pageGame';

const w = (text: string): PageWord => ({ text, x: 0, y: 0, width: 1, height: 1 });
const SIGNS: Record<string, string> = { plant: 'w_plant', leaf: 'w_leaf', water: 'w_water', पानी: 'w_water' };
const resolve = async (text: string): Promise<ChainTarget> => {
  const id = SIGNS[text.toLowerCase().replace(/[^\p{L}\p{M}]/gu, '')];
  return id ? { kind: 'word', wordId: id } : { kind: 'notFound', text };
};

describe('chapter quest page words', () => {
  it('keeps distinct tokens in reading order and drops fragments and repeats', () => {
    expect(distinctTokens(['A', 'plant,', 'needs', 'Plant', 'water', '5', 'a', '.'].map(w))).toEqual(['plant,', 'needs', 'water']);
  });

  it('finds signs for the words on the page, once each, in order', async () => {
    const ids = await pageWordIds(['The', 'leaf', 'of', 'a', 'plant', 'and', 'water', 'leaf'].map(w), resolve);
    expect(ids).toEqual(['w_leaf', 'w_plant', 'w_water']);
  });

  it('works for Hindi words and respects the cap', async () => {
    expect(await pageWordIds(['पानी', 'चाहिए'].map(w), resolve)).toEqual(['w_water']);
    expect(await pageWordIds(['plant', 'leaf', 'water'].map(w), resolve, 2)).toEqual(['w_plant', 'w_leaf']);
  });

  it('finds nothing on a page with no known signs', async () => {
    expect(await pageWordIds(['hello', 'there'].map(w), resolve)).toEqual([]);
  });
});
