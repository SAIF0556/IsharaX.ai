import { fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { Share } from 'react-native';
import { LogExportScreen } from '@/features/parent/LogExportScreen';
import { initI18n } from '@/i18n';
import { getLogSnapshot, log, resetLogForTests } from '@/lib/logger';
import { setLogKvForTests } from '@/lib/logStore';

const mockProfile = { id: 'p1', hasPin: false };
const mockVerify = jest.fn();
let mockStudyActive = false;
jest.mock('@/features/studyTime/useStudyActive', () => ({ useStudyActive: () => mockStudyActive }));
jest.mock('@/app/session', () => ({ useCurrentProfile: () => mockProfile }));
jest.mock('@/features/pin', () => ({ pinService: () => ({ verify: (...a: unknown[]) => mockVerify(...a) }) }));
jest.mock('@react-navigation/native', () => ({ useNavigation: () => ({ goBack: jest.fn() }) }));

const open = () => render(<LogExportScreen {...({ navigation: { goBack: jest.fn() } } as unknown as ComponentProps<typeof LogExportScreen>)} />);

beforeAll(() => initI18n('en'));
beforeEach(() => {
  const data = new Map<string, string>();
  setLogKvForTests({
    getString: k => data.get(k),
    set: (k, v) => {
      data.set(k, v);
    },
    remove: k => data.delete(k),
  });
  resetLogForTests();
  mockProfile.hasPin = false;
  mockVerify.mockReset();
  mockStudyActive = false;
  jest.spyOn(Share, 'share').mockResolvedValue({ action: Share.sharedAction });
});
afterEach(() => jest.restoreAllMocks());
afterAll(() => setLogKvForTests(undefined));

describe('LogExportScreen', () => {
  it('without a PIN, asks the adult to confirm before showing the share button', async () => {
    log.warn('x.failed');
    await open();
    expect(screen.queryByTestId('logexport-share')).toBeNull();
    await fireEvent.press(screen.getByTestId('logexport-adult'));
    expect(screen.getByTestId('logexport-count')).toBeTruthy();
  });

  it('shares scrubbed text through the share sheet', async () => {
    log.warn('x.failed', { error: 'a@b.org' });
    await open();
    await fireEvent.press(screen.getByTestId('logexport-adult'));
    await fireEvent.press(screen.getByTestId('logexport-share'));
    const arg = (Share.share as jest.Mock).mock.calls[0][0] as { message: string };
    expect(arg.message).toContain('x.failed');
    expect(arg.message).toContain('[email]');
    expect(arg.message).not.toContain('a@b.org');
    expect(await screen.findByTestId('logexport-status')).toBeTruthy();
  });

  it('with a real PIN, does not unlock until the PIN verifies', async () => {
    mockProfile.hasPin = true;
    mockVerify.mockResolvedValue({ kind: 'wrong', attemptsBeforeLock: 4, lockedUntil: 0 });
    await open();
    expect(screen.queryByTestId('logexport-adult')).toBeNull();
    expect(screen.queryByTestId('logexport-share')).toBeNull();
    for (const d of ['1', '2', '3', '4']) {
      await fireEvent.press(screen.getByLabelText(`Number ${d}`));
    }
    await fireEvent.press(screen.getByLabelText('Done'));
    expect(await screen.findByTestId('logexport-message')).toBeTruthy();
    expect(screen.queryByTestId('logexport-share')).toBeNull();
  });

  it('with a real PIN, unlocks when it is right', async () => {
    mockProfile.hasPin = true;
    log.info('x');
    mockVerify.mockResolvedValue({ kind: 'ok' });
    await open();
    for (const d of ['1', '2', '3', '4']) {
      await fireEvent.press(screen.getByLabelText(`Number ${d}`));
    }
    await fireEvent.press(screen.getByLabelText('Done'));
    expect(await screen.findByTestId('logexport-share')).toBeTruthy();
  });

  it('hides the share button during study time', async () => {
    mockStudyActive = true;
    log.info('x');
    await open();
    await fireEvent.press(screen.getByTestId('logexport-adult'));
    expect(screen.getByTestId('logexport-count')).toBeTruthy();
    expect(screen.queryByTestId('logexport-share')).toBeNull();
  });

  it('clears the saved log', async () => {
    log.info('x');
    await open();
    await fireEvent.press(screen.getByTestId('logexport-adult'));
    await fireEvent.press(screen.getByTestId('logexport-clear'));
    expect(await screen.findByTestId('logexport-status')).toBeTruthy();
    expect(getLogSnapshot()).toEqual([]);
  });
});
