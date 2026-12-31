import { studyTime } from '@/features/studyTime';
import { createStudyTimeService, type StudyTimeDeps } from '@/features/studyTime/studyTimeService';
import { focusDevice } from '@/lib/focus';

jest.mock('@/features/studyTime/studyTimeService', () => ({ createStudyTimeService: jest.fn(() => ({})) }));

it('builds the studyTime() singleton with timers that run on the device delay', async () => {
  const delay = jest.spyOn(focusDevice, 'delay').mockResolvedValue(undefined);
  studyTime();
  const deps: StudyTimeDeps = jest.mocked(createStudyTimeService).mock.calls[0]![0];
  const fired = jest.fn();

  deps.setTimer!(fired, 3_000);
  await deps.sleep!(500);

  expect(delay.mock.calls).toEqual([[3_000], [500]]);
  expect(fired).toHaveBeenCalledTimes(1);
  delay.mockRestore();
});
