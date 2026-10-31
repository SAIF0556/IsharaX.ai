import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { SignNameScreen } from '@/features/signname/SignNameScreen';
import { cleanName, hasOtherScript, MAX_NAME_LENGTH, nameTiles, tileForClip } from '@/features/signname/signName';
import { initI18n } from '@/i18n';

describe('name logic', () => {
  it('keeps letters and single spaces only', () => {
    expect(cleanName('  Meera   Devi ')).toBe('Meera Devi');
    expect(cleanName("A-n'n4a")).toBe('Anna');
    expect(cleanName('12 !!')).toBe('');
    expect(cleanName('x'.repeat(60))).toHaveLength(MAX_NAME_LENGTH);
  });

  it('spots a name typed in another script', () => {
    expect(hasOtherScript('मीरा')).toBe(true);
    expect(hasOtherScript('Meera मीरा')).toBe(true);
    expect(hasOtherScript('Meera 7')).toBe(false);
  });

  it('makes one tile per letter, with a gap for a space, and finds the tile of a clip', () => {
    const tiles = nameTiles('Ra jo');
    expect(tiles.map(t => t.letter)).toEqual(['R', 'A', null, 'J', 'O']);
    expect(tiles.map(t => t.clipIndex)).toEqual([0, 1, null, 2, 3]);
    expect(tileForClip(tiles, 2)).toBe(3);
    expect(tileForClip(tiles, 9)).toBe(-1);
  });
});

const mockClipIndex = { set: (_: number) => {} };
let mockClips: Array<{ mp4: string | null; webp: string | null; durationMs: number | null }> = [];
const mockPlayed: Array<{ count: number; rate: number; loop: boolean }> = [];

jest.mock('@/app/session', () => ({ useSession: (select: (s: { tier: string }) => unknown) => select({ tier: 'A' }) }));
jest.mock('@react-navigation/native', () => ({ useNavigation: () => ({ goBack: jest.fn() }) }));
jest.mock('@/data/repositories', () => ({ repos: () => ({ words: {} }) }));
jest.mock('@/features/play/clips', () => ({ fingerspellClips: async () => mockClips }));
jest.mock('@/features/play/ClipSequence', () => ({
  ClipSequence: (p: { clips: unknown[]; rate: number; loop: boolean; onIndexChange: (i: number) => void }) => {
    mockPlayed.push({ count: p.clips.length, rate: p.rate, loop: p.loop });
    mockClipIndex.set = p.onIndexChange;
    return null;
  },
}));
jest.mock('@/design/components/SignVideoFrame', () => ({ SignVideoFrame: ({ children }: { children: React.ReactNode }) => children }));

const clip = (n: number) => ({ mp4: `file:///a${n}.mp4`, webp: null, durationMs: 1000 });

describe('SignNameScreen', () => {
  beforeAll(() => initI18n('en'));
  beforeEach(() => {
    mockPlayed.length = 0;
    mockClips = [clip(1), clip(2), clip(3), clip(4)];
  });

  const open = async () => render(<SignNameScreen {...({} as unknown as ComponentProps<typeof SignNameScreen>)} />);

  it('spells the typed name, highlights the letter being signed, and never stores the name', async () => {
    await open();
    expect(screen.getByTestId('sign-name-show').props.accessibilityState.disabled).toBe(true);
    await fireEvent.changeText(screen.getByTestId('sign-name-input'), 'Meera');
    await fireEvent.press(screen.getByTestId('sign-name-show'));
    await act(async () => {});
    expect(screen.getByTestId('name-letter-0')).toBeTruthy();
    expect(mockPlayed.at(-1)).toMatchObject({ count: 4, rate: 1, loop: false });
    await act(async () => mockClipIndex.set(2));
    expect(screen.getByTestId('name-letter-2').props.accessibilityState.selected).toBe(true);
    expect(screen.getByText('Your name is not saved.')).toBeTruthy();
  });

  it('plays one letter alone on a tap, and the whole name again on a second tap', async () => {
    await open();
    await fireEvent.changeText(screen.getByTestId('sign-name-input'), 'Meer');
    await fireEvent.press(screen.getByTestId('sign-name-show'));
    await act(async () => {});
    await fireEvent.press(screen.getByTestId('name-letter-1'));
    expect(mockPlayed.at(-1)).toMatchObject({ count: 1, loop: true });
    await fireEvent.press(screen.getByTestId('name-letter-1'));
    expect(mockPlayed.at(-1)).toMatchObject({ count: 4, loop: false });
  });

  it('can slow the signing down', async () => {
    await open();
    await fireEvent.changeText(screen.getByTestId('sign-name-input'), 'Ali');
    await fireEvent.press(screen.getByTestId('sign-name-show'));
    await act(async () => {});
    await fireEvent.press(screen.getByTestId('sign-name-slow'));
    expect(mockPlayed.at(-1)?.rate).toBe(0.5);
  });

  it('asks for English letters when another script is typed', async () => {
    await open();
    await fireEvent.changeText(screen.getByTestId('sign-name-input'), 'मीरा');
    expect(screen.getByTestId('sign-name-english-only')).toBeTruthy();
    expect(screen.getByTestId('sign-name-show').props.accessibilityState.disabled).toBe(true);
  });

  it('says so when the letter clips are missing from the phone', async () => {
    mockClips = [{ mp4: null, webp: null, durationMs: null }];
    await open();
    await fireEvent.changeText(screen.getByTestId('sign-name-input'), 'A');
    await fireEvent.press(screen.getByTestId('sign-name-show'));
    await act(async () => {});
    expect(screen.getByTestId('sign-name-no-clips')).toBeTruthy();
  });
});
