import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { LeaveDialog } from '@/design/components/LeaveDialog';
import type { IconName } from '@/design/icons/Icon';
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

function Guarded({ active, kind, icon }: { active: boolean; kind?: LeaveKind; icon?: IconName }) {
  const leave = useConfirmLeave(active, { kind, icon });
  return <LeaveDialog {...leave} />;
}

const action = { type: 'GO_BACK' };

/** What React Navigation does on header back, hardware Back or the Back gesture while blocked. */
async function tryToLeave() {
  await act(async () => mockOnBeforeRemove?.({ data: { action } }));
}

beforeAll(() => initI18n('en'));
beforeEach(() => {
  mockDispatch.mockReset();
  mockActive = false;
  mockOnBeforeRemove = null;
});

describe('useConfirmLeave (W-2, W-3, D-5)', () => {
  it('only blocks leaving while work is unfinished, and shows nothing until a leave is blocked', async () => {
    const view = await render(<Guarded active={false} />);
    expect(mockActive).toBe(false);
    await view.rerender(<Guarded active />);
    expect(mockActive).toBe(true);
    expect(screen.queryByTestId('leave-dialog')).toBeNull();
  });

  it('asks with icon-only buttons whose words are their spoken labels', async () => {
    await render(<Guarded active icon="games" />);
    await tryToLeave();
    expect(screen.getByTestId('leave-dialog')).toBeTruthy();
    expect(screen.getByText('Leave now?')).toBeTruthy();
    expect(screen.getByText(/not finished/)).toBeTruthy();

    const stay = screen.getByTestId('leave-stay');
    const leave = screen.getByTestId('leave-confirm');
    expect(stay.props.accessibilityLabel).toBe('Keep going');
    expect(leave.props.accessibilityLabel).toBe('Leave');
    // No visible words on the buttons: the design rule for navigation controls.
    expect(screen.queryByText('Keep going')).toBeNull();
    expect(screen.queryByText('Leave')).toBeNull();
  });

  it('"Keep going" stays; "Leave" dispatches the blocked action', async () => {
    await render(<Guarded active />);
    await tryToLeave();
    await fireEvent.press(screen.getByTestId('leave-stay'));
    expect(mockDispatch).not.toHaveBeenCalled();
    expect(screen.queryByTestId('leave-dialog')).toBeNull();

    await tryToLeave();
    await fireEvent.press(screen.getByTestId('leave-confirm'));
    expect(mockDispatch).toHaveBeenCalledWith(action);
    expect(screen.queryByTestId('leave-dialog')).toBeNull();
  });

  it('a tap outside the dialog or Back while it is open keeps the learner here', async () => {
    await render(<Guarded active />);
    await tryToLeave();
    await fireEvent.press(screen.getByTestId('leave-dismiss'));
    expect(screen.queryByTestId('leave-dialog')).toBeNull();

    await tryToLeave();
    // Android delivers hardware Back (and the Back gesture) to an open Modal as onRequestClose.
    await fireEvent(screen.getByTestId('leave-dialog'), 'requestClose');
    expect(screen.queryByTestId('leave-dialog')).toBeNull();
    expect(mockDispatch).not.toHaveBeenCalled();
  });

  it('uses form wording for a half-written form', async () => {
    await render(<Guarded active kind="form" />);
    await tryToLeave();
    expect(screen.getByText('Discard your message?')).toBeTruthy();
    expect(screen.getByTestId('leave-stay').props.accessibilityLabel).toBe('Keep writing');
    expect(screen.getByTestId('leave-confirm').props.accessibilityLabel).toBe('Discard');
  });
});
