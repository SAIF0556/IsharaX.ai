import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { SignPopup } from '@/features/books/SignPopup';
import { initI18n } from '@/i18n';

jest.mock('@/app/session', () => {
  const { create } = require('zustand');
  return {
    useCurrentProfile: () => ({ id: 'p1' }),
    useSession: create(() => ({ tier: 'A', videoSpeed: 1, setVideoSpeed: jest.fn() })),
  };
});
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    libraryWords: { recordView: jest.fn().mockResolvedValue(undefined) },
    words: {},
  }),
}));
jest.mock('@/features/play/ClipSequence', () => ({
  ClipSequence: () => null,
}));
jest.mock('@/features/play/clips', () => ({
  fingerspellClips: jest.fn().mockResolvedValue([]),
}));
jest.mock('@/features/library/SignPlayer', () => ({
  SignPlayer: ({ driveId }: { driveId: string }) => require('react').createElement('View', { testID: `mock-player-${driveId}` }),
}));

const VIDEO: LibraryVideo = {
  id: 1,
  title: 'Tree',
  lang: 'en',
  variant: 1,
  driveId: 'driveTree001',
  bytes: 100,
  inBooks: true,
  gloss: '',
};

beforeAll(() => initI18n('en'));

describe('SignPopup accessibility', () => {
  it('exposes the backdrop close target as a sibling button outside the card', async () => {
    const onClose = jest.fn();
    await render(<SignPopup videos={[VIDEO]} text="Tree" onClose={onClose} />);

    expect(screen.getAllByRole('button', { name: 'Close' })).toHaveLength(2);
    expect(screen.getByText('Tree')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('sign-popup-card-surface'));
    expect(onClose).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByTestId('sign-popup-backdrop'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
