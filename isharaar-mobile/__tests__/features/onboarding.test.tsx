import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { AskParentScreen } from '@/features/onboarding/AskParentScreen';
import { ParentDetailsScreen } from '@/features/onboarding/ParentDetailsScreen';
import { PersonaliseScreen } from '@/features/onboarding/PersonaliseScreen';
import { RoleChoiceScreen } from '@/features/onboarding/RoleChoiceScreen';
import { SignInScreen } from '@/features/onboarding/SignInScreen';
import { CreateAdultConfirmScreen } from '@/features/profiles/CreateAdultConfirmScreen';
import { CreateAgeScreen } from '@/features/profiles/CreateAgeScreen';
import { useProfileDraft } from '@/features/profiles/draft';
import { initI18n } from '@/i18n';

const mockDispatch = jest.fn();
const mockStore = new Map<string, unknown>();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ goBack: jest.fn(), dispatch: mockDispatch }),
  CommonActions: { reset: (state: unknown) => ({ type: 'RESET', state }) },
}));
jest.mock('@/design/components/Logo', () => ({ Logo: () => null }));
// These tests describe a build with no Google client id, whatever the real config holds.
jest.mock('@/features/auth/config', () => ({ GOOGLE_WEB_CLIENT_ID: '' }));
jest.mock('@/data/kv/settings', () => ({
  settings: {
    getGuardian: () => mockStore.get('guardian'),
    setGuardian: (g: unknown) => mockStore.set('guardian', g),
    getStudyClass: () => (mockStore.get('class') as number | null) ?? null,
    setStudyClass: (n: number | null) => mockStore.set('class', n),
    getStudyMedium: () => (mockStore.get('medium') as string | null) ?? null,
    setStudyMedium: (m: string | null) => mockStore.set('medium', m),
    getGoogleAccount: () => undefined,
    setGoogleAccount: jest.fn(),
    clearGoogleAccount: jest.fn(),
  },
}));

const props = <T,>(navigation: object, params?: object) => ({ navigation, route: { params } }) as unknown as T;

beforeAll(() => initI18n('en'));
beforeEach(() => {
  jest.clearAllMocks();
  mockStore.clear();
  useProfileDraft.getState().reset();
});

describe('RoleChoiceScreen', () => {
  it('sends a student straight to making an avatar, with no sign-in', async () => {
    const navigate = jest.fn();
    await render(<RoleChoiceScreen {...props<ComponentProps<typeof RoleChoiceScreen>>({ navigate, canGoBack: () => false })} />);
    await fireEvent.press(screen.getByTestId('role-student'));
    expect(useProfileDraft.getState().draft.role).toBe('student');
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
  });

  it('sends a parent to sign in, then their details, then the learner', async () => {
    const navigate = jest.fn();
    await render(<RoleChoiceScreen {...props<ComponentProps<typeof RoleChoiceScreen>>({ navigate, canGoBack: () => false })} />);
    await fireEvent.press(screen.getByTestId('role-parent'));
    expect(useProfileDraft.getState().draft.role).toBe('parent');
    expect(navigate).toHaveBeenCalledWith('SignIn', { next: 'ParentDetails', afterDetails: 'CreateAvatar' });
  });

  it('sends a teacher to sign in, then their own avatar', async () => {
    const navigate = jest.fn();
    await render(<RoleChoiceScreen {...props<ComponentProps<typeof RoleChoiceScreen>>({ navigate, canGoBack: () => false })} />);
    await fireEvent.press(screen.getByTestId('role-teacher'));
    expect(useProfileDraft.getState().draft.role).toBe('teacher');
    expect(navigate).toHaveBeenCalledWith('SignIn', { next: 'CreateAvatar' });
  });
});

describe('SignInScreen while Google is not set up in this build', () => {
  it('says so, and lets a parent continue to their details', async () => {
    useProfileDraft.getState().update({ role: 'parent' });
    const navigate = jest.fn();
    await render(<SignInScreen {...props<ComponentProps<typeof SignInScreen>>({ navigate }, { next: 'ParentDetails', afterDetails: 'ConsentParent' })} />);
    expect(screen.getByText(/Teachers|parent set this up/)).toBeTruthy();
    await fireEvent.press(screen.getByTestId('sign-in-google'));
    expect(screen.getByTestId('sign-in-notice')).toBeTruthy();
    expect(navigate).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByTestId('sign-in-skip'));
    expect(navigate).toHaveBeenCalledWith('ParentDetails', { next: 'ConsentParent' });
  });

  it('lets a teacher continue to make their avatar, and an adult student on to consent', async () => {
    useProfileDraft.getState().update({ role: 'teacher' });
    const toAvatar = jest.fn();
    const { unmount } = await render(<SignInScreen {...props<ComponentProps<typeof SignInScreen>>({ navigate: toAvatar }, { next: 'CreateAvatar' })} />);
    await fireEvent.press(screen.getByTestId('sign-in-skip'));
    expect(toAvatar).toHaveBeenCalledWith('CreateAvatar');
    await unmount();
    useProfileDraft.getState().update({ role: 'student' });
    const toConsent = jest.fn();
    await render(<SignInScreen {...props<ComponentProps<typeof SignInScreen>>({ navigate: toConsent }, { next: 'ConsentSelf' })} />);
    await fireEvent.press(screen.getByTestId('sign-in-skip'));
    expect(toConsent).toHaveBeenCalledWith('ConsentSelf');
  });
});

describe('the age steps follow the role', () => {
  it('a student under 18 is asked to bring a parent; a parent adding a child goes on to consent', async () => {
    useProfileDraft.getState().update({ role: 'student', avatar: 'boy1' });
    const student = jest.fn();
    const { unmount } = await render(<CreateAgeScreen {...props<ComponentProps<typeof CreateAgeScreen>>({ navigate: student })} />);
    await fireEvent.press(screen.getByTestId('age-u18'));
    expect(student).toHaveBeenCalledWith('AskParent');
    await unmount();
    useProfileDraft.getState().update({ role: 'parent' });
    const parent = jest.fn();
    await render(<CreateAgeScreen {...props<ComponentProps<typeof CreateAgeScreen>>({ navigate: parent })} />);
    await fireEvent.press(screen.getByTestId('age-unsure'));
    expect(parent).toHaveBeenCalledWith('ConsentParent');
  });

  it('an adult student may sign in (optional) before consent; a teacher goes straight to consent', async () => {
    useProfileDraft.getState().update({ role: 'student' });
    const navigate = jest.fn();
    const { unmount } = await render(<CreateAdultConfirmScreen {...props<ComponentProps<typeof CreateAdultConfirmScreen>>({ navigate })} />);
    await fireEvent.press(screen.getAllByText('No')[0] as never);
    await fireEvent.press(screen.getByTestId('adult-confirm'));
    expect(navigate).toHaveBeenCalledWith('SignIn', { next: 'ConsentSelf' });
    await unmount();
    useProfileDraft.getState().update({ role: 'teacher' });
    const teacher = jest.fn();
    await render(<CreateAdultConfirmScreen {...props<ComponentProps<typeof CreateAdultConfirmScreen>>({ navigate: teacher })} />);
    await fireEvent.press(screen.getAllByText('No')[0] as never);
    await fireEvent.press(screen.getByTestId('adult-confirm'));
    expect(teacher).toHaveBeenCalledWith('ConsentSelf');
  });
});

describe('AskParentScreen', () => {
  it('offers a parent sign-in (then consent) or carrying on without an account', async () => {
    useProfileDraft.getState().update({ role: 'student' });
    const navigate = jest.fn();
    await render(<AskParentScreen {...props<ComponentProps<typeof AskParentScreen>>({ navigate })} />);
    await fireEvent.press(screen.getByTestId('ask-parent-continue'));
    expect(navigate).toHaveBeenCalledWith('ConsentParent');
    await fireEvent.press(screen.getByTestId('ask-parent-sign-in'));
    expect(useProfileDraft.getState().draft.role).toBe('parent');
    expect(navigate).toHaveBeenCalledWith('SignIn', { next: 'ParentDetails', afterDetails: 'ConsentParent' });
  });
});

describe('ParentDetailsScreen', () => {
  it('needs the relationship, keeps the name optional and only on this phone, then goes on', async () => {
    const navigate = jest.fn();
    await render(<ParentDetailsScreen {...props<ComponentProps<typeof ParentDetailsScreen>>({ navigate }, { next: 'CreateAvatar' })} />);
    expect(screen.getByTestId('parent-details-next').props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(screen.getByTestId('relation-mother'));
    await fireEvent.changeText(screen.getByTestId('parent-name'), '  Asha  ');
    await fireEvent.press(screen.getByTestId('parent-details-next'));
    expect(mockStore.get('guardian')).toEqual({ relationship: 'mother', name: '  Asha  ' });
    expect(navigate).toHaveBeenCalledWith('CreateAvatar');
  });
});

describe('PersonaliseScreen', () => {
  it('saves the class and medium chosen, then opens Home', async () => {
    await render(<PersonaliseScreen {...props<ComponentProps<typeof PersonaliseScreen>>({ dispatch: mockDispatch })} />);
    await fireEvent.press(screen.getByTestId('personalise-class-6'));
    await fireEvent.press(screen.getByTestId('personalise-medium-hi'));
    await act(async () => {
      fireEvent.press(screen.getByTestId('personalise-start'));
    });
    expect(mockStore.get('class')).toBe(6);
    expect(mockStore.get('medium')).toBe('hi');
    expect(mockDispatch).toHaveBeenCalledWith({ type: 'RESET', state: { index: 0, routes: [{ name: 'Home' }] } });
  });

  it('can be skipped without saving anything', async () => {
    await render(<PersonaliseScreen {...props<ComponentProps<typeof PersonaliseScreen>>({ dispatch: mockDispatch })} />);
    await fireEvent.press(screen.getByTestId('personalise-skip'));
    expect(mockStore.size).toBe(0);
    expect(mockDispatch).toHaveBeenCalledWith({ type: 'RESET', state: { index: 0, routes: [{ name: 'Home' }] } });
  });
});
