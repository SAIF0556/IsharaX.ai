/**
 * Assignment QR scanner (FE-3.6): torch and tap to focus for a code shown in a dim classroom
 * (audit W-6), and an icon-only "open My Words" button once the words are in (W-10).
 */
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import { ReceiveAssignmentScreen } from '@/features/teacher/ReceiveAssignmentScreen';
import { encodeAssignment } from '@/features/teacher/qrCodec';
import { initI18n } from '@/i18n';

type CameraProps = { isActive: boolean; torchMode?: 'on' | 'off' };

const mockCameraProps: CameraProps[] = [];
const mockFocusTo = jest.fn();
let mockOnScanned: ((objects: Array<{ value?: string }>) => void) | null = null;

jest.mock('react-native-vision-camera', () => {
  const ReactMod = require('react');
  const Camera = ReactMod.forwardRef((props: CameraProps, ref: React.Ref<unknown>) => {
    mockCameraProps.push(props);
    ReactMod.useImperativeHandle(ref, () => ({ focusTo: (...args: unknown[]) => mockFocusTo(...args) }));
    return ReactMod.createElement('Camera', { testID: 'mock-camera' });
  });
  return {
    Camera,
    useCameraPermission: () => ({ hasPermission: true, requestPermission: jest.fn() }),
    useObjectOutput: ({ onObjectsScanned }: { onObjectsScanned: (objects: Array<{ value?: string }>) => void }) => {
      mockOnScanned = onObjectsScanned;
      return {};
    },
  };
});
jest.mock('@react-navigation/native', () => ({ useIsFocused: () => true, useNavigation: () => ({ goBack: jest.fn() }) }));
jest.mock('@/app/session', () => ({ useCurrentProfile: () => ({ id: 'p1' }) }));
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    teacher: { receiveAssignment: jest.fn().mockResolvedValue('new') },
    journal: { recordView: jest.fn().mockResolvedValue(undefined) },
  }),
}));

const goBack = jest.fn();
const open = () =>
  render(<ReceiveAssignmentScreen {...({ navigation: { goBack }, route: { key: 's1', name: 'ScanAssignment' } } as unknown as ComponentProps<typeof ReceiveAssignmentScreen>)} />);
const latestCamera = () => mockCameraProps[mockCameraProps.length - 1];

beforeAll(() => initI18n('en'));
beforeEach(() => {
  // The screen lets the same code be read again after 2 s; fake timers keep that out of real time.
  jest.useFakeTimers();
  mockCameraProps.length = 0;
  mockFocusTo.mockReset().mockResolvedValue(undefined);
  mockOnScanned = null;
  goBack.mockReset();
});
afterEach(() => jest.useRealTimers());

describe('ReceiveAssignmentScreen', () => {
  it('switches the torch on and off (W-6)', async () => {
    await open();
    expect(latestCamera()?.torchMode).toBe('off');

    await fireEvent.press(screen.getByTestId('assignment-torch'));
    expect(latestCamera()?.torchMode).toBe('on');
    expect(screen.getByTestId('assignment-torch').props.accessibilityLabel).toBe('Light off');

    await fireEvent.press(screen.getByTestId('assignment-torch'));
    expect(latestCamera()?.torchMode).toBe('off');
    expect(screen.getByTestId('assignment-torch').props.accessibilityLabel).toBe('Light on');
  });

  it('focuses where the preview is tapped (W-6)', async () => {
    await open();
    await fireEvent(screen.getByTestId('assignment-surface'), 'pressIn', { nativeEvent: { locationX: 40, locationY: 120 } });
    expect(mockFocusTo).toHaveBeenCalledWith({ x: 40, y: 120 });
  });

  it('turns the camera and torch off once the words are in, and offers an icon-only way back (W-10)', async () => {
    await open();
    await fireEvent.press(screen.getByTestId('assignment-torch'));
    const [code] = encodeAssignment({ packId: 'sci-6-ch1', wordIds: ['w1', 'w2'] });
    await act(async () => mockOnScanned?.([{ value: code }]));

    expect(screen.getByText('2 new words from your teacher')).toBeTruthy();
    // TalkBack reads the result out when it appears (audit W-9).
    expect(screen.getByTestId('assignment-status').props.accessibilityLiveRegion).toBe('polite');
    expect(latestCamera()).toMatchObject({ isActive: false, torchMode: 'off' });
    expect(screen.queryByTestId('assignment-torch')).toBeNull();

    const done = screen.getByTestId('assignment-done');
    expect(done.props.accessibilityLabel).toBe('Open My Words');
    expect(screen.queryByText('Open My Words')).toBeNull();
    await fireEvent.press(done);
    expect(goBack).toHaveBeenCalled();
  });
});
