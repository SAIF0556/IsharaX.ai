import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import React from 'react';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import type { SimplifyFn } from '@/features/online/studyHelp/simplifyClient';
import { SimplifyCard } from '@/features/sentence/SimplifyCard';
import { initI18n } from '@/i18n';

jest.mock('@/features/library/librarySigns', () => ({ findLibrarySigns: jest.fn(async () => []) }));
jest.mock('@/features/scanner/resolveWord', () => ({ resolveScannedWord: jest.fn() }));

beforeAll(() => initI18n('en'));

const result = {
  simpleLines: ['Plants make their own food.', 'They use sunlight.'],
  keyTerms: [
    { term: 'food', signSynonyms: [], glossHint: 'what we eat' },
    { term: 'sunlight', signSynonyms: ['sun'], glossHint: '' },
    { term: 'chlorophyll', signSynonyms: [], glossHint: 'green colour in leaves' },
  ],
  visualExample: 'A leaf is a tiny kitchen.',
  modelUsed: 'gemini-3.8-flash',
};

const sun = { id: 42, title: 'Sun' } as LibraryVideo;
const ground = jest.fn(async () => [
  { term: 'food', glossHint: 'what we eat', wordId: 'w-food', library: null, matched: 'food' },
  { term: 'sunlight', glossHint: '', wordId: null, library: sun, matched: 'sun' },
  { term: 'chlorophyll', glossHint: 'green colour in leaves', wordId: null, library: null, matched: null },
]);

async function setup(simplify: SimplifyFn | undefined, available = true) {
  const onOpenWord = jest.fn();
  const onOpenLibrary = jest.fn();
  await render(
    <SimplifyCard
      text="Plants prepare food by photosynthesis."
      lang="en"
      available={available}
      simplify={simplify}
      grade={6}
      ground={ground}
      onOpenWord={onOpenWord}
      onOpenLibrary={onOpenLibrary}
    />,
  );
  return { onOpenWord, onOpenLibrary };
}

describe('SimplifyCard (AGENT-01)', () => {
  it('shows a disabled button with a hint when study help is unavailable', async () => {
    await setup(undefined, false);
    expect(await screen.findByTestId('simplify-unavailable')).toBeTruthy();
    expect(screen.getByTestId('simplify-button').props.accessibilityState?.disabled).toBe(true);
  });

  it('simplifies on tap and opens only verified local signs', async () => {
    const simplify = jest.fn(async () => ({ ok: true as const, result }));
    const { onOpenWord, onOpenLibrary } = await setup(simplify);
    await fireEvent.press(await screen.findByTestId('simplify-button'));
    await waitFor(() => expect(screen.getByTestId('simplify-result')).toBeTruthy());

    expect(simplify).toHaveBeenCalledWith(expect.objectContaining({ text: 'Plants prepare food by photosynthesis.', lang: 'en', grade: 6 }));
    expect(screen.getByText(/made by AI/)).toBeTruthy();
    expect(screen.getByText('• Plants make their own food.')).toBeTruthy();
    expect(screen.getByText('A leaf is a tiny kitchen.')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('simplify-term-0'));
    expect(onOpenWord).toHaveBeenCalledWith('w-food');
    await fireEvent.press(screen.getByTestId('simplify-term-1'));
    expect(onOpenLibrary).toHaveBeenCalledWith(42);
    expect(screen.getByTestId('simplify-term-2').props.accessibilityState?.disabled).toBe(true);
  });

  it('shows a calm message and a retry when the helper is busy', async () => {
    const simplify = jest
      .fn<ReturnType<SimplifyFn>, Parameters<SimplifyFn>>()
      .mockResolvedValueOnce({ ok: false, reason: 'busy' })
      .mockResolvedValueOnce({ ok: true, result });
    await setup(simplify);
    await fireEvent.press(await screen.findByTestId('simplify-button'));
    expect(await screen.findByTestId('simplify-failed-busy')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('simplify-retry'));
    await waitFor(() => expect(screen.getByTestId('simplify-result')).toBeTruthy());
  });

  it('offers no retry once the daily quota is used up', async () => {
    await setup(jest.fn(async () => ({ ok: false as const, reason: 'quota' as const })));
    await fireEvent.press(await screen.findByTestId('simplify-button'));
    expect(await screen.findByTestId('simplify-failed-quota')).toBeTruthy();
    expect(screen.queryByTestId('simplify-retry')).toBeNull();
  });
});
