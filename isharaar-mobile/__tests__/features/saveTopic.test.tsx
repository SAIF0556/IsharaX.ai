import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Alert } from 'react-native';
import { SaveTopic } from '@/features/library/SaveTopic';
import { initI18n } from '@/i18n';

const mockShowToast = jest.fn();
jest.mock('@/design/components/Toast', () => ({
  useToast: (selector: (s: { show: typeof mockShowToast }) => unknown) => selector({ show: mockShowToast }),
}));

jest.mock('@/lib/useOnline', () => ({ readOnline: () => true }));

const mockSaveMany = jest.fn();
jest.mock('@/features/library/libraryCache', () => ({
  saveMany: (...args: unknown[]) => mockSaveMany(...args),
}));

jest.mock('@/data/repositories', () => ({
  repos: () => ({
    library: {
      topicBytes: async () => ({ videos: 40, bytes: 40 * 1024 * 1024 }),
      topicDriveIds: async () => Array.from({ length: 40 }, (_, i) => `drive_${i}`),
    },
  }),
}));

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.clearAllMocks();
});

afterEach(() => jest.restoreAllMocks());

describe('SaveTopic', () => {
  it('does not show "All saved on this phone" when the learner cancels mid-download', async () => {
    jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      const saveBtn = buttons?.find(b => b.text === 'Save offline');
      saveBtn?.onPress?.();
    });
    mockSaveMany.mockResolvedValue({ done: 3, failed: 0, total: 40 });

    await render(<SaveTopic topicId="t1" />);
    await act(async () => {});

    await fireEvent.press(screen.getByTestId('library-save-topic'));
    await act(async () => {});

    expect(mockShowToast).not.toHaveBeenCalledWith('check', 'All saved on this phone');
  });
});
