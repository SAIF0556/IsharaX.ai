import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { Linking } from 'react-native';
import { CrashReportingSection } from '@/features/feedback/CrashReportingSection';
import { FeedbackScreen } from '@/features/feedback/FeedbackScreen';
import { initI18n } from '@/i18n';

const mockCrash = { setCrashReporting: jest.fn(), on: false };

jest.mock('@/features/feedback/supportConfig.json', () => ({ email: 'help@example.org' }));
const support = require('@/features/feedback/supportConfig.json') as { email: string };
let mockLeaveGuard = false;
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ goBack: jest.fn() }),
  usePreventRemove: (active: boolean) => {
    mockLeaveGuard = active;
  },
}));
jest.mock('@/lib/crash', () => ({
  crashReportingAvailable: () => true,
  setCrashReporting: (on: boolean) => mockCrash.setCrashReporting(on),
}));
jest.mock('@/data/kv/settings', () => ({ settings: { getCrashReporting: () => mockCrash.on } }));

const open = (kind?: 'feedback' | 'inquiry') =>
  render(<FeedbackScreen {...({ route: { params: kind ? { kind } : undefined } } as unknown as ComponentProps<typeof FeedbackScreen>)} />);

beforeAll(() => initI18n('en'));
beforeEach(() => {
  support.email = 'help@example.org';
  mockCrash.setCrashReporting.mockClear();
  jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
  // React Native's Linking is already a mock, so spyOn returns it with its earlier calls.
  (Linking.openURL as jest.Mock).mockClear();
});
afterEach(() => jest.restoreAllMocks());

describe('FeedbackScreen', () => {
  it('asks before Back drops a half-written message, but not for an empty or sent one (W-3)', async () => {
    await open();
    expect(mockLeaveGuard).toBe(false);
    await fireEvent.changeText(screen.getByTestId('feedback-message'), 'The camera is too dark');
    expect(mockLeaveGuard).toBe(true);
    await fireEvent.changeText(screen.getByTestId('feedback-message'), '   ');
    expect(mockLeaveGuard).toBe(false);
    await fireEvent.press(screen.getByTestId('feedback-rating-great'));
    expect(mockLeaveGuard).toBe(true);
    await fireEvent.changeText(screen.getByTestId('feedback-message'), 'Loved the pictures');
    await fireEvent.press(screen.getByTestId('feedback-area-books'));
    await fireEvent.press(screen.getByTestId('feedback-send'));
    await act(async () => {});
    expect(screen.getByTestId('feedback-opened')).toBeTruthy();
    expect(mockLeaveGuard).toBe(false);
  });

  it('opens the email app with feedback written out, and says nothing was sent by the app', async () => {
    await open();
    await fireEvent.press(screen.getByTestId('feedback-rating-great'));
    await fireEvent.press(screen.getByTestId('feedback-area-books'));
    await fireEvent.changeText(screen.getByTestId('feedback-message'), 'Loved the pictures');
    await fireEvent.press(screen.getByTestId('feedback-send'));
    await act(async () => {});
    const url = (Linking.openURL as jest.Mock).mock.calls[0][0] as string;
    expect(url.startsWith('mailto:help@example.org?subject=')).toBe(true);
    expect(decodeURIComponent(url)).toContain('[IsharaX.ai feedback] Great - Books');
    expect(decodeURIComponent(url)).toContain('Loved the pictures');
    expect(decodeURIComponent(url)).toContain('App version: 0.1.0');
    expect(screen.getByTestId('feedback-opened')).toBeTruthy();
    expect(screen.getByText(/does not send it or keep it/)).toBeTruthy();
  });

  it('switches to the question form, which needs a topic and a real question', async () => {
    await open('inquiry');
    expect(screen.getByTestId('inquiry-topic-privacy')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('feedback-send'));
    expect(screen.getByTestId('feedback-problems')).toBeTruthy();
    expect(Linking.openURL).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByTestId('feedback-kind-feedback'));
    expect(screen.queryByTestId('feedback-problems')).toBeNull();
    await fireEvent.press(screen.getByTestId('feedback-kind-inquiry'));
    await fireEvent.press(screen.getByTestId('inquiry-topic-privacy'));
    await fireEvent.changeText(screen.getByTestId('feedback-message'), 'Where is my data kept?');
    await fireEvent.changeText(screen.getByTestId('feedback-reply'), 'parent@example.org');
    await fireEvent.press(screen.getByTestId('feedback-send'));
    await act(async () => {});
    const body = decodeURIComponent((Linking.openURL as jest.Mock).mock.calls[0][0] as string);
    expect(body).toContain('[IsharaX.ai inquiry] Privacy');
    expect(body).toContain('Reply to: parent@example.org');
  });

  it('shows what extra details are added and leaves them out when switched off', async () => {
    await open();
    expect(screen.getByTestId('feedback-info').props.children).toContain('App version: 0.1.0');
    await fireEvent.press(screen.getByTestId('feedback-include-info'));
    expect(screen.queryByTestId('feedback-info')).toBeNull();
    await fireEvent.press(screen.getByTestId('feedback-rating-ok'));
    await fireEvent.press(screen.getByTestId('feedback-send'));
    await act(async () => {});
    expect(decodeURIComponent((Linking.openURL as jest.Mock).mock.calls[0][0] as string)).not.toContain('App version');
  });

  it('shows the address when there is no email app', async () => {
    (Linking.openURL as jest.Mock).mockRejectedValue(new Error('no handler'));
    await open();
    await fireEvent.press(screen.getByTestId('feedback-rating-ok'));
    await fireEvent.press(screen.getByTestId('feedback-send'));
    await act(async () => {});
    expect(screen.getByTestId('feedback-no-email-app')).toBeTruthy();
    expect(screen.getByText('help@example.org')).toBeTruthy();
  });

  it('cannot send until a support address is set, and says so', async () => {
    support.email = '';
    await open();
    expect(screen.getByTestId('feedback-not-set-up')).toBeTruthy();
    expect(screen.getByTestId('feedback-send').props.accessibilityState.disabled).toBe(true);
  });
});

describe('CrashReportingSection', () => {
  it('is hidden when no Sentry key is set', async () => {
    await render(<CrashReportingSection available={false} />);
    expect(screen.queryByTestId('crash-toggle')).toBeNull();
  });

  it('starts off, explains what is sent, and turns on and off', async () => {
    await render(<CrashReportingSection available />);
    expect(screen.getByTestId('crash-toggle').props.accessibilityState.selected).toBe(false);
    expect(screen.getByText(/no name, photos, words or files, and nothing about what is tapped/)).toBeTruthy();
    await fireEvent.press(screen.getByTestId('crash-toggle'));
    expect(mockCrash.setCrashReporting).toHaveBeenLastCalledWith(true);
    expect(screen.getByTestId('crash-toggle').props.accessibilityState.selected).toBe(true);
    await fireEvent.press(screen.getByTestId('crash-toggle'));
    expect(mockCrash.setCrashReporting).toHaveBeenLastCalledWith(false);
  });
});
