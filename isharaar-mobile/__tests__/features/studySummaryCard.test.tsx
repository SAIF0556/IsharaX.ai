import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { StudySummaryCard } from '@/features/parent/StudySummaryCard';
import type { StudySummary } from '@/features/parent/summaryRouter';
import { initI18n } from '@/i18n';

beforeAll(() => initI18n('en'));

let quiet: jest.SpyInstance[] = [];
beforeEach(() => {
  quiet = [jest.spyOn(console, 'log').mockImplementation(() => undefined), jest.spyOn(console, 'error').mockImplementation(() => undefined)];
});
afterEach(() => quiet.forEach(spy => spy.mockRestore()));

const plan = (source: StudySummary['source']): StudySummary => ({ bullets: [`${source} one`, `${source} two`, `${source} three`], source });

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

describe('StudySummaryCard (AGENT-03 Part B)', () => {
  it('waits for a tap, shows loading, then three bullets with where they were made', async () => {
    const pending = deferred<StudySummary>();
    const make = jest.fn(() => pending.promise);
    await render(<StudySummaryCard profileId="p1" lang="en" make={make} />);

    expect(make).not.toHaveBeenCalled();
    expect(screen.getByText("This week's practice plan")).toBeTruthy();
    await fireEvent.press(screen.getByTestId('study-summary-button'));
    expect(make).toHaveBeenCalledWith('p1', 'en');
    expect(screen.getByTestId('study-summary-loading')).toBeTruthy();
    expect(screen.getByTestId('study-summary-button').props.accessibilityState?.disabled).toBe(true);

    await act(async () => pending.resolve(plan('template')));
    expect(screen.getByTestId('study-summary-result')).toBeTruthy();
    expect(screen.getByText('• template one')).toBeTruthy();
    expect(screen.getByText('• template three')).toBeTruthy();
    expect(screen.getByTestId('study-summary-source-template').props.children).toBe("Made on this phone from this week's practice.");
    expect(screen.queryByTestId('study-summary-button')).toBeNull();
  });

  it('says when a plan was made online or by a model on the phone, and makes it again on retry', async () => {
    const make = jest.fn<Promise<StudySummary>, [string, 'en' | 'hi']>().mockResolvedValueOnce(plan('template')).mockResolvedValueOnce(plan('online')).mockResolvedValueOnce(plan('on-device'));
    await render(<StudySummaryCard profileId="p1" lang="en" make={make} />);
    await fireEvent.press(screen.getByTestId('study-summary-button'));
    expect(await screen.findByTestId('study-summary-source-template')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('study-summary-retry'));
    expect(await screen.findByTestId('study-summary-source-online')).toBeTruthy();
    expect(screen.getByText(/Made online by AI from counts only/)).toBeTruthy();
    expect(screen.getByText('• online two')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('study-summary-retry'));
    expect(await screen.findByTestId('study-summary-source-on-device')).toBeTruthy();
    expect(screen.getByText(/Made on this phone by AI/)).toBeTruthy();
    expect(make).toHaveBeenCalledTimes(3);
  });

  it('shows a calm message and a retry when the practice could not be read', async () => {
    const make = jest.fn<Promise<StudySummary>, [string, 'en' | 'hi']>().mockRejectedValueOnce(new Error('db locked')).mockResolvedValueOnce(plan('template'));
    await render(<StudySummaryCard profileId="p1" lang="en" make={make} />);
    await fireEvent.press(screen.getByTestId('study-summary-button'));
    expect(await screen.findByTestId('study-summary-failed')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('study-summary-retry'));
    expect(await screen.findByTestId('study-summary-result')).toBeTruthy();
  });

  it('starts over for another learner or language, and drops an answer that arrives late', async () => {
    const first = deferred<StudySummary>();
    const make = jest.fn(() => first.promise);
    const view = await render(<StudySummaryCard profileId="p1" lang="en" make={make} />);
    await fireEvent.press(screen.getByTestId('study-summary-button'));

    await view.rerender(<StudySummaryCard profileId="p2" lang="en" make={make} />);
    await act(async () => first.resolve(plan('online')));
    expect(screen.queryByTestId('study-summary-result')).toBeNull();
    expect(screen.getByTestId('study-summary-button').props.accessibilityState?.disabled).toBe(false);

    const hindi = jest.fn(async () => plan('template'));
    await view.rerender(<StudySummaryCard profileId="p2" lang="hi" make={hindi} />);
    expect(screen.queryByTestId('study-summary-result')).toBeNull();
    await fireEvent.press(screen.getByTestId('study-summary-button'));
    expect(hindi).toHaveBeenCalledWith('p2', 'hi');
  });
});
