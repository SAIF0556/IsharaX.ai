import { renderHook } from '@testing-library/react-native';
import { Alert, type AlertButton } from 'react-native';
import { initI18n } from '@/i18n';
import { useConfirmLeave, type LeaveKind } from '@/lib/useConfirmLeave';

type BeforeRemove = (event: { data: { action: { type: string } } }) => void;

const mockDispatch = jest.fn();
let mockActive = false;
let mockOnBeforeRemove: BeforeRemove | null = null;

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ dispatch: mockDispatch }),
  usePreventRemove: (active: boolean, cb: BeforeRemove) => {
    mockActive = active;
    mockOnBeforeRemove = cb;
  },
}));

beforeAll(() => initI18n('en'));
beforeEach(() => {
  mockDispatch.mockReset();
  mockActive = false;
  mockOnBeforeRemove = null;
});

async function blockedLeave(active: boolean, kind?: LeaveKind) {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await renderHook(() => useConfirmLeave(active, kind));
  const action = { type: 'GO_BACK' };
  mockOnBeforeRemove?.({ data: { action } });
  const [title, body, buttons] = alert.mock.calls[0] ?? [];
  alert.mockRestore();
  return { title, body, buttons: (buttons ?? []) as AlertButton[], action };
}

describe('useConfirmLeave (W-2, W-3)', () => {
  it('only blocks leaving while work is unfinished', async () => {
    await renderHook(() => useConfirmLeave(false));
    expect(mockActive).toBe(false);
    await renderHook(() => useConfirmLeave(true));
    expect(mockActive).toBe(true);
  });

  it('asks with "Keep going" as the cancel button, and leaves only on "Leave"', async () => {
    const { title, body, buttons, action } = await blockedLeave(true);
    expect(title).toBe('Leave now?');
    expect(body).toMatch(/not finished/);
    const [stay, leave] = buttons;
    expect(stay).toMatchObject({ text: 'Keep going', style: 'cancel' });
    expect(leave).toMatchObject({ text: 'Leave', style: 'destructive' });

    stay?.onPress?.();
    expect(mockDispatch).not.toHaveBeenCalled();
    leave?.onPress?.();
    expect(mockDispatch).toHaveBeenCalledWith(action);
  });

  it('uses form wording for a half-written form', async () => {
    const { title, buttons } = await blockedLeave(true, 'form');
    expect(title).toBe('Discard your message?');
    expect(buttons.map(b => b.text)).toEqual(['Keep writing', 'Discard']);
  });
});
