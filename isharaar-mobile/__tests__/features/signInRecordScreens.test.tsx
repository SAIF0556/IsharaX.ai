import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { Alert } from 'react-native';
import { AccountRow } from '@/features/auth/AccountRow';
import { SignInScreen } from '@/features/onboarding/SignInScreen';
import { useProfileDraft } from '@/features/profiles/draft';
import { initI18n } from '@/i18n';

type Status = 'signed-out' | 'ask' | 'declined' | 'pending' | 'sent';

/** The background sender, reduced to what a screen can see and ask of it. */
let mockStatus: Status = 'ask';
let mockDeletes = true;
const mockListeners = new Set<() => void>();
const mockSet = (next: Status) => {
  mockStatus = next;
  mockListeners.forEach(l => l());
};
const mockSync = {
  status: () => mockStatus,
  subscribe: (l: () => void) => {
    mockListeners.add(l);
    return () => mockListeners.delete(l);
  },
  agree: jest.fn((_role: string) => mockSet('pending')),
  decline: jest.fn(() => mockSet('declined')),
  flush: jest.fn(async () => undefined),
  deleteOnline: jest.fn(async () => {
    if (mockDeletes) {
      mockSet('declined');
    }
    return mockDeletes;
  }),
};
let mockSyncConfigured = true;
jest.mock('@/features/online/account', () => ({
  ACCOUNT_API_CONFIGURED: false,
  get SIGN_IN_SYNC_CONFIGURED() {
    return mockSyncConfigured;
  },
  account: jest.fn(),
  signInSync: () => mockSync,
  AccountError: class extends Error {},
}));

let mockAccount: { id: string; email: string } | null = null;
jest.mock('@/features/auth', () => ({
  GOOGLE_SIGN_IN_CONFIGURED: true,
  googleAuth: () => ({
    current: () => mockAccount,
    signIn: async () => {
      mockAccount = { id: 'g', email: 'parent@example.com' };
      return 'signed-in';
    },
    signOut: async () => {
      mockAccount = null;
    },
  }),
}));
const mockCheck = jest.fn(async () => 'passed');
jest.mock('@/features/studyTime', () => ({ grownUpGate: () => ({ check: () => mockCheck() }) }));
const mockOpenPolicy = jest.fn();
jest.mock('@/features/legal/privacy', () => ({ openPrivacyPolicy: () => mockOpenPolicy() }));
jest.mock('@react-navigation/native', () => ({ useNavigation: () => ({ goBack: jest.fn() }) }));

const signInProps = (navigate: jest.Mock) =>
  ({ navigation: { navigate }, route: { params: { next: 'CreateAvatar' } } }) as unknown as ComponentProps<typeof SignInScreen>;
const press = (id: string) => act(async () => { fireEvent.press(screen.getByTestId(id)); });
/** Presses the destructive button of the last confirmation the app showed. */
const confirmAlert = () => act(async () => {
  const buttons = (Alert.alert as jest.Mock).mock.calls.at(-1)![2] as Array<{ style?: string; onPress?: () => void }>;
  buttons.find(b => b.style === 'destructive')!.onPress!();
});

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  mockCheck.mockResolvedValue('passed');
  mockStatus = 'ask';
  mockDeletes = true;
  mockListeners.clear();
  mockSyncConfigured = true;
  mockAccount = null;
  useProfileDraft.getState().reset();
});

describe('the sign-in screen', () => {
  it.each(['parent', 'teacher'] as const)('asks a %s before anything is saved, then goes on at once', async role => {
    useProfileDraft.getState().update({ role });
    const navigate = jest.fn();
    await render(<SignInScreen {...signInProps(navigate)} />);
    await press('sign-in-google');
    expect(screen.getByText('Save your sign-in online?')).toBeTruthy();
    expect(screen.getByText('Nothing about your learner is sent.')).toBeTruthy();
    expect(screen.queryByTestId('sign-in-record-role-parent')).toBeNull();
    expect(mockSync.agree).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
    await press('sign-in-record-agree');
    expect(mockSync.agree).toHaveBeenCalledWith(role);
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
  });

  it('goes on just the same after "Not now", and saves nothing', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    const navigate = jest.fn();
    await render(<SignInScreen {...signInProps(navigate)} />);
    await press('sign-in-google');
    await press('sign-in-record-not-now');
    expect(mockSync.decline).toHaveBeenCalledTimes(1);
    expect(mockSync.agree).not.toHaveBeenCalled();
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
  });

  it('never asks a student', async () => {
    useProfileDraft.getState().update({ role: 'student' });
    const navigate = jest.fn();
    await render(<SignInScreen {...signInProps(navigate)} />);
    await press('sign-in-google');
    expect(screen.queryByTestId('sign-in-record-agree')).toBeNull();
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
  });

  it('does not ask twice, and does not ask while the server is switched off', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    mockStatus = 'declined';
    const navigate = jest.fn();
    const { unmount } = await render(<SignInScreen {...signInProps(navigate)} />);
    await press('sign-in-google');
    expect(navigate).toHaveBeenCalledTimes(1);
    await unmount();
    mockStatus = 'ask';
    mockSyncConfigured = false;
    await render(<SignInScreen {...signInProps(navigate)} />);
    await press('sign-in-google');
    expect(screen.queryByTestId('sign-in-record-agree')).toBeNull();
    expect(navigate).toHaveBeenCalledTimes(2);
  });

  it('opens the privacy policy from the card', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    await render(<SignInScreen {...signInProps(jest.fn())} />);
    await press('sign-in-google');
    await press('sign-in-privacy');
    expect(mockOpenPolicy).toHaveBeenCalledTimes(1);
  });
});

describe('the Google account in the Parent Area', () => {
  beforeEach(() => {
    mockAccount = { id: 'g', email: 'parent@example.com' };
  });

  it('shows nothing about online records while the server is off or nobody is signed in', async () => {
    mockSyncConfigured = false;
    const { unmount } = await render(<AccountRow />);
    expect(screen.queryByText('Save your sign-in online?')).toBeNull();
    await unmount();
    mockSyncConfigured = true;
    mockAccount = null;
    mockStatus = 'signed-out';
    await render(<AccountRow />);
    expect(screen.queryByText('Save your sign-in online?')).toBeNull();
  });

  it('asks someone who signed in before, who first says whether they are a parent or a teacher', async () => {
    await render(<AccountRow />);
    await press('sign-in-record-agree');
    expect(mockSync.agree).not.toHaveBeenCalled();
    await press('sign-in-record-role-teacher');
    await press('sign-in-record-agree');
    expect(mockCheck).toHaveBeenCalledTimes(1);
    expect(mockSync.agree).toHaveBeenCalledWith('teacher');
    expect(screen.getByText(/Waiting to save your sign-in online/)).toBeTruthy();
    await act(async () => mockSet('sent'));
    expect(screen.getByText('Your sign-in is saved online.')).toBeTruthy();
  });

  it('saves nothing when the phone lock check fails, and goes on when the phone has no lock', async () => {
    mockCheck.mockResolvedValueOnce('failed');
    await render(<AccountRow />);
    await press('sign-in-record-role-parent');
    await press('sign-in-record-agree');
    expect(mockSync.agree).not.toHaveBeenCalled();
    mockCheck.mockResolvedValueOnce('no-way');
    await press('sign-in-record-agree');
    expect(mockSync.agree).toHaveBeenCalledWith('parent');
  });

  it('tries again to send a waiting answer when the Parent Area opens', async () => {
    mockStatus = 'pending';
    await render(<AccountRow />);
    expect(mockSync.flush).toHaveBeenCalledTimes(1);
  });

  it('lets someone who said no change their mind', async () => {
    mockStatus = 'declined';
    await render(<AccountRow />);
    // Not "only on this phone": an earlier install, or a deletion that failed, may have left a record online.
    expect(screen.getByText('You chose not to save your sign-in online.')).toBeTruthy();
    await press('sign-in-record-save');
    expect(screen.getByTestId('sign-in-record-agree')).toBeTruthy();
  });

  it('deletes the online record only after a confirmation and the phone lock check', async () => {
    mockStatus = 'sent';
    await render(<AccountRow />);
    await press('sign-in-record-delete');
    expect(mockSync.deleteOnline).not.toHaveBeenCalled();
    mockCheck.mockResolvedValueOnce('failed');
    await confirmAlert();
    expect(mockSync.deleteOnline).not.toHaveBeenCalled();
    await press('sign-in-record-delete');
    await confirmAlert();
    expect(mockSync.deleteOnline).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Your online record is deleted.')).toBeTruthy();
  });

  it('says so when the deletion did not happen, and keeps the button', async () => {
    mockStatus = 'sent';
    mockDeletes = false;
    await render(<AccountRow />);
    await press('sign-in-record-delete');
    await confirmAlert();
    expect(screen.getByText(/was not deleted/)).toBeTruthy();
    expect(screen.queryByText('Your online record is deleted.')).toBeNull();
    expect(screen.getByTestId('sign-in-record-delete')).toBeTruthy();
  });

  it('offers deletion after a reinstall too, when the phone no longer knows what it saved', async () => {
    mockStatus = 'declined';
    await render(<AccountRow />);
    expect(screen.getByTestId('sign-in-record-delete')).toBeTruthy();
  });
});
