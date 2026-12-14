import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { CyclingSigns, type SignChoice } from '@/features/play/CyclingSigns';
import { initI18n } from '@/i18n';

jest.mock('@/design/components/WordImage', () => ({ WordImage: () => null }));

jest.mock('@/features/play/ClipSequence', () => {
  const ReactActual = require('react');
  const { Pressable } = require('react-native');
  return {
    ClipSequence: ({ clips, onSequenceEnd }: { clips: Array<{ mp4: string | null }>; onSequenceEnd?: () => void }) =>
      ReactActual.createElement(Pressable, {
        testID: `clip-${clips[0]?.mp4}`,
        onPress: onSequenceEnd,
      }),
  };
});

jest.mock('@/design/theme', () => ({
  useTheme: () => ({
    colors: {
      primary: '#1E88E5',
      border: '#CCCCCC',
      videoBackdrop: '#111111',
    },
  }),
}));

const choices: SignChoice[] = [
  { id: 'c1', clip: { mp4: 'm/1.mp4', webp: null, durationMs: 1000 } },
  { id: 'c2', clip: { mp4: 'm/2.mp4', webp: null, durationMs: 1000 } },
  { id: 'c3', clip: { mp4: 'm/3.mp4', webp: null, durationMs: 1000 } },
];

beforeAll(() => initI18n('en'));

describe('CyclingSigns', () => {
  const baseProps = {
    choices,
    tier: 'A' as const,
    wrongIds: new Set<string>(),
    removedIds: new Set<string>(),
    onChoose: jest.fn(),
    testIDPrefix: 'choice',
    tileWidth: 140,
    tileHeight: 140,
    gap: 8,
  };

  it('advances to the next available sign immediately when the playing tile becomes wrong', async () => {
    const { rerender } = await render(<CyclingSigns {...baseProps} />);
    expect(screen.getByTestId('clip-m/1.mp4')).toBeTruthy();

    await rerender(<CyclingSigns {...baseProps} wrongIds={new Set(['c1'])} />);
    expect(screen.queryByTestId('clip-m/1.mp4')).toBeNull();
    expect(screen.getByTestId('clip-m/2.mp4')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('clip-m/2.mp4'));
    expect(screen.getByTestId('clip-m/3.mp4')).toBeTruthy();
  });

  it('advances to the next available sign immediately when the playing tile is removed by a hint', async () => {
    const { rerender } = await render(<CyclingSigns {...baseProps} />);
    expect(screen.getByTestId('clip-m/1.mp4')).toBeTruthy();

    await rerender(<CyclingSigns {...baseProps} removedIds={new Set(['c1'])} />);
    expect(screen.queryByTestId('clip-m/1.mp4')).toBeNull();
    expect(screen.getByTestId('clip-m/2.mp4')).toBeTruthy();
  });
});
