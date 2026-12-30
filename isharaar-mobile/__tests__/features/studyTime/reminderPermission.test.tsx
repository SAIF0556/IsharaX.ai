import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { ReminderSection } from '@/features/parent/ReminderSection';
import { initI18n } from '@/i18n';

const mockExpectLeave = jest.fn();
const mockEnable = jest.fn();

jest.mock('@/features/studyTime', () => ({ studyTime: () => ({ expectLeave: mockExpectLeave }) }));
jest.mock('@/features/reminders', () => ({ reminders: () => ({ enable: mockEnable }) }));

beforeAll(() => initI18n('en'));

it('marks an expected leave before the reminder permission dialog', async () => {
  mockEnable.mockResolvedValue('enabled');
  await render(<ReminderSection />);
  await act(async () => {
    await fireEvent.press(screen.getByTestId('reminder-toggle'));
  });
  expect(mockExpectLeave).toHaveBeenCalledTimes(1);
  expect(mockExpectLeave.mock.invocationCallOrder[0]!).toBeLessThan(mockEnable.mock.invocationCallOrder[0]!);
});
