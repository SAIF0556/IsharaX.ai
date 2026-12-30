import { renderHook } from '@testing-library/react-native';
import { useGrownUpCheck } from '@/features/studyTime/useGrownUpCheck';
import { initI18n } from '@/i18n';

const mockNavigate = jest.fn();
const mockCurrent = jest.fn();
const mockCheck = jest.fn();
const mockShow = jest.fn();

jest.mock('@react-navigation/native', () => ({
  CommonActions: { reset: (state: unknown) => state },
  useNavigation: () => ({ navigate: mockNavigate, dispatch: jest.fn() }),
}));
jest.mock('@/features/studyTime', () => ({
  studyTime: () => ({ current: mockCurrent, end: jest.fn() }),
  grownUpGate: () => ({ check: mockCheck, clearSessionPin: jest.fn() }),
}));
jest.mock('@/design/components/Toast', () => ({
  useToast: { getState: () => ({ show: mockShow }) },
}));
jest.mock('@/app/session', () => ({ useSession: { getState: () => ({ setProfile: jest.fn() }) } }));

beforeAll(() => initI18n('en'));
beforeEach(() => jest.clearAllMocks());

async function guard() {
  const { result } = await renderHook(() => useGrownUpCheck());
  await result.current('ParentArea');
}

describe('useGrownUpCheck', () => {
  const session = { endsAt: new Date(2026, 11, 30, 7, 4).getTime() };

  it('performs the action at once when no study time runs', async () => {
    mockCurrent.mockReturnValue(null);
    await guard();
    expect(mockCheck).not.toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith('ParentArea');
  });

  it('performs the action after a passed check', async () => {
    mockCurrent.mockReturnValue(session);
    mockCheck.mockResolvedValue('passed');
    await guard();
    expect(mockNavigate).toHaveBeenCalledWith('ParentArea');
  });

  it('opens the PIN screen when a PIN is needed', async () => {
    mockCurrent.mockReturnValue(session);
    mockCheck.mockResolvedValue('needs-pin');
    await guard();
    expect(mockNavigate).toHaveBeenCalledWith('GrownUpPin', { then: 'ParentArea' });
  });

  it('says when study time ends if there is no way to check', async () => {
    mockCurrent.mockReturnValue(session);
    mockCheck.mockResolvedValue('no-way');
    await guard();
    expect(mockShow).toHaveBeenCalledWith('lock', 'Study time ends at 07:04.', 'tryAgain');
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('does nothing after a failed check', async () => {
    mockCurrent.mockReturnValue(session);
    mockCheck.mockResolvedValue('failed');
    await guard();
    expect(mockNavigate).not.toHaveBeenCalled();
    expect(mockShow).not.toHaveBeenCalled();
  });
});
