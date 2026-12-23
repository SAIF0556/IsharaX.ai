import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { useSession } from '@/app/session';
import { ParentDetailsScreen } from '@/features/onboarding/ParentDetailsScreen';
import { PersonaliseScreen } from '@/features/onboarding/PersonaliseScreen';
import { PinScreen } from '@/features/onboarding/PinScreen';
import { SignInScreen } from '@/features/onboarding/SignInScreen';
import { useProfileDraft } from '@/features/profiles/draft';
import { AccountError } from '@/features/online/account';
import { initI18n } from '@/i18n';

// The account server is switched on for every test in this file.
const mockAccount = {
  isConnected: jest.fn(() => true),
  begin: jest.fn(),
  completePin: jest.fn(),
  saveParentDetails: jest.fn(),
  recordConsent: jest.fn(),
  updateStudent: jest.fn(),
  forgetPin: jest.fn(),
};
jest.mock('@/features/online/account', () => {
  class MockAccountError extends Error {
    reason: string;
    retryAfterSeconds?: number;
    constructor(reason: string, options: { retryAfterSeconds?: number } = {}) {
      super(reason);
      this.reason = reason;
      this.retryAfterSeconds = options.retryAfterSeconds;
    }
  }
  return { ACCOUNT_API_CONFIGURED: true, account: () => mockAccount, AccountError: MockAccountError };
});

const mockSignIn = jest.fn();
jest.mock('@/features/auth', () => ({
  GOOGLE_SIGN_IN_CONFIGURED: true,
  googleAuth: () => ({ current: () => null, signIn: mockSignIn }),
}));

const mockDispatch = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ goBack: jest.fn(), dispatch: mockDispatch }),
  CommonActions: { reset: (state: unknown) => ({ type: 'RESET', state }) },
}));
const mockStore = new Map<string, unknown>();
jest.mock('@/data/kv/settings', () => ({
  settings: {
    getGuardian: () => mockStore.get('guardian'),
    setGuardian: (g: unknown) => mockStore.set('guardian', g),
    getLanguage: () => 'hi',
    getStudyClass: () => (mockStore.get('class') as number | null) ?? null,
    setStudyClass: (n: number | null) => mockStore.set('class', n),
    getStudyMedium: () => (mockStore.get('medium') as string | null) ?? null,
    setStudyMedium: (m: string | null) => mockStore.set('medium', m),
    getServerStudentId: (id: string) => mockStore.get(`server.${id}`),
    getGoogleAccount: () => undefined,
  },
}));

const props = <T,>(navigation: object, params?: object) => ({ navigation, route: { params } }) as unknown as T;
const flush = () => act(async () => undefined);

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.clearAllMocks();
  mockStore.clear();
  mockAccount.isConnected.mockReturnValue(true);
  useProfileDraft.getState().reset();
  useSession.setState({ profile: null });
});

describe('SignInScreen with the account server on', () => {
  const NEXT = { next: 'ParentDetails', afterDetails: 'CreateAvatar' };

  it('takes a new parent to create a PIN, remembering where onboarding goes after', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    mockSignIn.mockResolvedValue('signed-in');
    mockAccount.begin.mockResolvedValue({ hasPin: false });
    const navigate = jest.fn();
    await render(<SignInScreen {...props<ComponentProps<typeof SignInScreen>>({ navigate }, NEXT)} />);
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    await flush();
    expect(mockAccount.begin).toHaveBeenCalledWith('parent');
    expect(navigate).toHaveBeenCalledWith('Pin', { mode: 'create', next: NEXT });
  });

  it('asks a returning teacher for their PIN', async () => {
    useProfileDraft.getState().update({ role: 'teacher' });
    mockSignIn.mockResolvedValue('signed-in');
    mockAccount.begin.mockResolvedValue({ hasPin: true });
    const navigate = jest.fn();
    await render(<SignInScreen {...props<ComponentProps<typeof SignInScreen>>({ navigate }, { next: 'CreateAvatar' })} />);
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    await flush();
    expect(mockAccount.begin).toHaveBeenCalledWith('teacher');
    expect(navigate).toHaveBeenCalledWith('Pin', { mode: 'enter', next: { next: 'CreateAvatar' } });
  });

  it('does not involve the server for a student', async () => {
    useProfileDraft.getState().update({ role: 'student' });
    mockSignIn.mockResolvedValue('signed-in');
    const navigate = jest.fn();
    await render(<SignInScreen {...props<ComponentProps<typeof SignInScreen>>({ navigate }, { next: 'ConsentSelf' })} />);
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    await flush();
    expect(mockAccount.begin).not.toHaveBeenCalled();
    expect(navigate).toHaveBeenCalledWith('ConsentSelf');
  });

  it('says when the server cannot be reached, and lets the adult carry on without saving online', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    mockSignIn.mockResolvedValue('signed-in');
    mockAccount.begin.mockRejectedValue(new AccountError('offline'));
    const navigate = jest.fn();
    await render(<SignInScreen {...props<ComponentProps<typeof SignInScreen>>({ navigate }, NEXT)} />);
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    await flush();
    expect(navigate).not.toHaveBeenCalled();
    expect(screen.getByTestId('sign-in-notice').props.children).toMatch(/No internet connection/);
    await fireEvent.press(screen.getByTestId('sign-in-offline-continue'));
    expect(navigate).toHaveBeenCalledWith('ParentDetails', { next: 'CreateAvatar' });
  });

  it('gives a different message when the server answered with a problem', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    mockSignIn.mockResolvedValue('signed-in');
    mockAccount.begin.mockRejectedValue(new AccountError('error'));
    await render(<SignInScreen {...props<ComponentProps<typeof SignInScreen>>({ navigate: jest.fn() }, NEXT)} />);
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    await flush();
    expect(screen.getByTestId('sign-in-notice').props.children).toMatch(/could not save this just now/);
  });
});

describe('PinScreen', () => {
  const NEXT = { next: 'ParentDetails', afterDetails: 'ConsentParent' };
  const typePin = async (pin: string) => {
    for (const digit of pin) {
      await fireEvent.press(screen.getByLabelText(`Number ${digit}`));
    }
    await fireEvent.press(screen.getByLabelText('Done'));
    await flush();
  };

  it('creates a PIN by typing it twice, then goes on to the parent details', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    mockAccount.completePin.mockResolvedValue(undefined);
    const navigate = jest.fn();
    await render(<PinScreen {...props<ComponentProps<typeof PinScreen>>({ navigate }, { mode: 'create', next: NEXT })} />);
    expect(screen.getByText('Choose a 6-digit PIN')).toBeTruthy();
    await typePin('123456');
    expect(screen.getByText('Enter the same PIN again')).toBeTruthy();
    expect(mockAccount.completePin).not.toHaveBeenCalled();
    await typePin('123456');
    expect(mockAccount.completePin).toHaveBeenCalledWith({ role: 'parent', pin: '123456', create: true, viaGoogle: false });
    expect(navigate).toHaveBeenCalledWith('ParentDetails', { next: 'ConsentParent' });
  });

  it('starts again when the two PINs differ, and sends nothing', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    const navigate = jest.fn();
    await render(<PinScreen {...props<ComponentProps<typeof PinScreen>>({ navigate }, { mode: 'create', next: NEXT })} />);
    await typePin('123456');
    await typePin('123457');
    expect(screen.getByTestId('pin-message').props.children).toBe('The two PINs are different. Try again.');
    expect(screen.getByText('Choose a 6-digit PIN')).toBeTruthy();
    expect(mockAccount.completePin).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
  });

  it('checks a returning teacher’s PIN once, as the teacher role', async () => {
    useProfileDraft.getState().update({ role: 'teacher' });
    mockAccount.completePin.mockResolvedValue(undefined);
    const navigate = jest.fn();
    await render(<PinScreen {...props<ComponentProps<typeof PinScreen>>({ navigate }, { mode: 'enter', next: { next: 'CreateAvatar' } })} />);
    await typePin('654321');
    expect(mockAccount.completePin).toHaveBeenCalledWith({ role: 'teacher', pin: '654321', create: false, viaGoogle: false });
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
  });

  it('shows (and announces) that it is checking while the server answers', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    mockAccount.completePin.mockReturnValue(new Promise(() => {}));
    await render(<PinScreen {...props<ComponentProps<typeof PinScreen>>({ navigate: jest.fn() }, { mode: 'enter', next: NEXT })} />);
    expect(screen.queryByTestId('pin-busy')).toBeNull();
    await typePin('654321');
    expect(screen.getByTestId('pin-busy').props.children).toBe('Checking…');
    expect(screen.getByTestId('pin-busy').props.accessibilityLiveRegion).toBe('polite');
  });

  it('says so when the PIN is wrong or locked, and stays put', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    const navigate = jest.fn();
    await render(<PinScreen {...props<ComponentProps<typeof PinScreen>>({ navigate }, { mode: 'enter', next: NEXT })} />);
    mockAccount.completePin.mockRejectedValueOnce(new AccountError('wrong-pin'));
    await typePin('000000');
    expect(screen.getByTestId('pin-message').props.children).toBe('That PIN is not right. Try again.');
    mockAccount.completePin.mockRejectedValueOnce(new AccountError('pin-locked', { retryAfterSeconds: 120 }));
    await typePin('000000');
    expect(screen.getByTestId('pin-message').props.children).toBe('Too many tries. Wait 120 seconds.');
    expect(navigate).not.toHaveBeenCalled();
    expect(screen.queryByTestId('pin-continue-offline')).toBeNull();
  });

  it('offers to carry on without saving online when the server cannot be reached', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    mockAccount.completePin.mockRejectedValue(new AccountError('offline'));
    const navigate = jest.fn();
    await render(<PinScreen {...props<ComponentProps<typeof PinScreen>>({ navigate }, { mode: 'enter', next: NEXT })} />);
    await typePin('123456');
    expect(screen.getByTestId('pin-message').props.children).toMatch(/No internet connection/);
    await fireEvent.press(screen.getByTestId('pin-continue-offline'));
    expect(navigate).toHaveBeenCalledWith('ParentDetails', { next: 'ConsentParent' });
  });

  it('replaces a forgotten PIN, proving identity through Google', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    mockAccount.completePin.mockResolvedValue(undefined);
    const navigate = jest.fn();
    await render(<PinScreen {...props<ComponentProps<typeof PinScreen>>({ navigate }, { mode: 'enter', next: NEXT })} />);
    await fireEvent.press(screen.getByTestId('pin-forgot'));
    expect(screen.getByText('Choose a new 6-digit PIN')).toBeTruthy();
    await typePin('222222');
    await typePin('222222');
    expect(mockAccount.completePin).toHaveBeenCalledWith({ role: 'parent', pin: '222222', create: true, viaGoogle: true });
    expect(navigate).toHaveBeenCalledWith('ParentDetails', { next: 'ConsentParent' });
  });
});

describe('ParentDetailsScreen with the account server on', () => {
  const render_ = (navigate = jest.fn()) =>
    render(<ParentDetailsScreen {...props<ComponentProps<typeof ParentDetailsScreen>>({ navigate }, { next: 'CreateAvatar' })} />);
  const isDisabled = () => screen.getByTestId('parent-details-next').props.accessibilityState.disabled;

  it('needs the name as well as the relationship, and a plain phone number if one is given', async () => {
    await render_();
    await fireEvent.press(screen.getByTestId('relation-mother'));
    expect(isDisabled()).toBe(true);
    await fireEvent.changeText(screen.getByTestId('parent-name'), 'Asha Rao');
    expect(isDisabled()).toBe(false);
    await fireEvent.changeText(screen.getByTestId('parent-phone'), '12345');
    expect(screen.getByTestId('parent-phone-invalid')).toBeTruthy();
    expect(isDisabled()).toBe(true);
    await fireEvent.changeText(screen.getByTestId('parent-phone'), '98765 43210');
    expect(screen.queryByTestId('parent-phone-invalid')).toBeNull();
    expect(isDisabled()).toBe(false);
  });

  it('gives each field an autofill hint, and a keyboard key that goes to the next field, then "done"', async () => {
    await render_();
    expect(screen.getByTestId('parent-name').props).toMatchObject({ autoComplete: 'name', textContentType: 'name', returnKeyType: 'next' });
    expect(screen.getByTestId('parent-phone').props).toMatchObject({ autoComplete: 'tel', textContentType: 'telephoneNumber', returnKeyType: 'next' });
    expect(screen.getByTestId('parent-city').props).toMatchObject({ autoComplete: 'postal-address-locality', returnKeyType: 'next' });
    expect(screen.getByTestId('parent-state').props).toMatchObject({ autoComplete: 'postal-address-region', returnKeyType: 'done' });
    await fireEvent.changeText(screen.getByTestId('parent-phone'), '12345');
    expect(screen.getByTestId('parent-phone-invalid').props.accessibilityLiveRegion).toBe('polite');
  });

  it('saves everything to the account, asks for contact consent only if ticked, then goes on', async () => {
    mockAccount.saveParentDetails.mockResolvedValue({});
    const navigate = jest.fn();
    await render_(navigate);
    await fireEvent.press(screen.getByTestId('relation-father'));
    await fireEvent.changeText(screen.getByTestId('parent-name'), '  Asha Rao  ');
    await fireEvent.changeText(screen.getByTestId('parent-phone'), '98765-43210');
    await fireEvent.changeText(screen.getByTestId('parent-city'), ' Pune ');
    await fireEvent.changeText(screen.getByTestId('parent-state'), 'Maharashtra');
    await fireEvent.press(screen.getByTestId('source-school'));
    await fireEvent.press(screen.getByTestId('parent-details-next'));
    await flush();
    expect(mockAccount.saveParentDetails).toHaveBeenCalledWith({
      fullName: 'Asha Rao', relationship: 'father', language: 'hi', phone: '9876543210', city: 'Pune', state: 'Maharashtra', acquisitionSource: 'school',
    });
    expect(mockAccount.recordConsent).not.toHaveBeenCalled();
    expect(mockStore.get('guardian')).toEqual({ relationship: 'father', name: '  Asha Rao  ' });
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
  });

  it('records the contact consent when ticked, and sends empty optional fields as null', async () => {
    mockAccount.saveParentDetails.mockResolvedValue({});
    mockAccount.recordConsent.mockResolvedValue({});
    await render_();
    await fireEvent.press(screen.getByTestId('relation-guardian'));
    await fireEvent.changeText(screen.getByTestId('parent-name'), 'Sam');
    await fireEvent.press(screen.getByTestId('parent-contact-ok'));
    await fireEvent.press(screen.getByTestId('parent-details-next'));
    await flush();
    expect(mockAccount.saveParentDetails).toHaveBeenCalledWith(expect.objectContaining({ phone: null, city: null, state: null, acquisitionSource: null }));
    expect(mockAccount.recordConsent).toHaveBeenCalledWith('parent', { type: 'marketing_contact', version: 'contact-v1', accepted: true });
  });

  it('stays on the screen when saving fails, and lets the parent carry on without saving online', async () => {
    mockAccount.saveParentDetails.mockRejectedValue(new AccountError('offline'));
    const navigate = jest.fn();
    await render_(navigate);
    await fireEvent.press(screen.getByTestId('relation-mother'));
    await fireEvent.changeText(screen.getByTestId('parent-name'), 'Asha');
    await fireEvent.press(screen.getByTestId('parent-details-next'));
    await flush();
    expect(navigate).not.toHaveBeenCalled();
    expect(screen.getByTestId('parent-details-problem').props.children).toMatch(/No internet connection/);
    await fireEvent.press(screen.getByTestId('parent-details-offline-continue'));
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
  });

  it('does not show the extra fields when not signed in to the server', async () => {
    mockAccount.isConnected.mockReturnValue(false);
    await render_();
    expect(screen.queryByTestId('parent-phone')).toBeNull();
    await fireEvent.press(screen.getByTestId('relation-mother'));
    expect(isDisabled()).toBe(false);
  });
});

describe('PersonaliseScreen with the account server on', () => {
  const withProfile = (serverId?: string) => {
    useSession.setState({ profile: { id: 'p1' } as never });
    if (serverId) {
      mockStore.set('server.p1', serverId);
    }
  };

  it('sends the class, medium and nickname to the account, forgets the PIN, and goes home', async () => {
    withProfile('s-1');
    mockAccount.updateStudent.mockResolvedValue({});
    await render(<PersonaliseScreen {...props<ComponentProps<typeof PersonaliseScreen>>({ dispatch: mockDispatch })} />);
    await fireEvent.press(screen.getByTestId('personalise-class-6'));
    await fireEvent.press(screen.getByTestId('personalise-medium-hi'));
    await fireEvent.changeText(screen.getByTestId('personalise-nickname'), '  Mira ');
    await fireEvent.press(screen.getByTestId('personalise-start'));
    await flush();
    expect(mockAccount.updateStudent).toHaveBeenCalledWith('s-1', { studyClass: 6, medium: 'hi', nickname: 'Mira' });
    expect(mockAccount.forgetPin).toHaveBeenCalled();
    expect(mockStore.get('class')).toBe(6);
    expect(mockDispatch).toHaveBeenCalledWith(expect.objectContaining({ type: 'RESET' }));
  });

  it('still goes home, and still keeps the choice on the phone, when the account cannot be reached', async () => {
    withProfile('s-1');
    mockAccount.updateStudent.mockRejectedValue(new AccountError('offline'));
    await render(<PersonaliseScreen {...props<ComponentProps<typeof PersonaliseScreen>>({ dispatch: mockDispatch })} />);
    await fireEvent.press(screen.getByTestId('personalise-class-6'));
    await fireEvent.press(screen.getByTestId('personalise-start'));
    await flush();
    expect(mockStore.get('class')).toBe(6);
    expect(mockDispatch).toHaveBeenCalled();
    expect(mockAccount.forgetPin).toHaveBeenCalled();
  });

  it('sends nothing when skipped with nothing typed, but still forgets the PIN', async () => {
    withProfile('s-1');
    await render(<PersonaliseScreen {...props<ComponentProps<typeof PersonaliseScreen>>({ dispatch: mockDispatch })} />);
    await fireEvent.press(screen.getByTestId('personalise-skip'));
    await flush();
    expect(mockAccount.updateStudent).not.toHaveBeenCalled();
    expect(mockAccount.forgetPin).toHaveBeenCalled();
    expect(mockDispatch).toHaveBeenCalled();
  });

  it('sends a typed nickname even when skipped', async () => {
    withProfile('s-1');
    mockAccount.updateStudent.mockResolvedValue({});
    await render(<PersonaliseScreen {...props<ComponentProps<typeof PersonaliseScreen>>({ dispatch: mockDispatch })} />);
    await fireEvent.changeText(screen.getByTestId('personalise-nickname'), 'Mira');
    await fireEvent.press(screen.getByTestId('personalise-skip'));
    await flush();
    expect(mockAccount.updateStudent).toHaveBeenCalledWith('s-1', { nickname: 'Mira' });
  });

  it('has no nickname box and sends nothing for a learner the account never heard of', async () => {
    withProfile();
    await render(<PersonaliseScreen {...props<ComponentProps<typeof PersonaliseScreen>>({ dispatch: mockDispatch })} />);
    expect(screen.queryByTestId('personalise-nickname')).toBeNull();
    await fireEvent.press(screen.getByTestId('personalise-class-6'));
    await fireEvent.press(screen.getByTestId('personalise-start'));
    await flush();
    expect(mockAccount.updateStudent).not.toHaveBeenCalled();
    expect(mockDispatch).toHaveBeenCalled();
  });

  it('caps slow updateStudent calls at 10s, prevents double taps, and still navigates Home', async () => {
    jest.useFakeTimers();
    try {
      withProfile('s-1');
      mockAccount.updateStudent.mockImplementation(() => new Promise(() => undefined));
      await render(<PersonaliseScreen {...props<ComponentProps<typeof PersonaliseScreen>>({ dispatch: mockDispatch })} />);
      await fireEvent.press(screen.getByTestId('personalise-class-6'));
      await fireEvent.press(screen.getByTestId('personalise-start'));
      await fireEvent.press(screen.getByTestId('personalise-start'));
      expect(mockAccount.updateStudent).toHaveBeenCalledTimes(1);
      expect(screen.getByTestId('personalise-start').props.accessibilityState.disabled).toBe(true);
      expect(screen.getByTestId('personalise-skip').props.accessibilityState.disabled).toBe(true);

      await act(async () => {
        jest.advanceTimersByTime(10_000);
      });
      await flush();
      expect(mockAccount.forgetPin).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(expect.objectContaining({ type: 'RESET' }));
    } finally {
      jest.useRealTimers();
    }
  });
});
