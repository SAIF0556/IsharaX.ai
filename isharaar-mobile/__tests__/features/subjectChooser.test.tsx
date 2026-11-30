import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { LibraryChoiceView } from '@/features/play/LibraryChoiceView';
import { SubjectChooser } from '@/features/study/SubjectChooser';
import { initI18n } from '@/i18n';

jest.mock('@/features/library/SignPlayer', () => ({ SignPlayer: () => null }));
jest.mock('@/design/components/SignVideoFrame', () => ({ SignVideoFrame: ({ children }: { children: React.ReactNode }) => children }));

const SUBJECTS = [
  { topicId: 'class7.science', id: 'science', name: 'Science', videoCount: 10 },
  { topicId: 'class7.maths', id: 'maths', name: 'Mathematics', videoCount: 5 },
];

describe('SubjectChooser', () => {
  beforeAll(() => initI18n('en'));

  it('shows nothing without a class or without subjects', async () => {
    const setSubject = jest.fn();
    await render(<SubjectChooser info={{ scope: null, subjects: SUBJECTS, label: null, setSubject }} />);
    expect(screen.queryByTestId('subject-chooser')).toBeNull();
    await render(<SubjectChooser info={{ scope: { klass: 7, medium: 'en', subjectId: null }, subjects: [], label: 'Class 7', setSubject }} />);
    expect(screen.queryByTestId('subject-chooser')).toBeNull();
  });

  it('names the class and subject and reports the learner\'s choice', async () => {
    const setSubject = jest.fn();
    await render(
      <SubjectChooser info={{ scope: { klass: 7, medium: 'en', subjectId: 'science' }, subjects: SUBJECTS, label: 'Class 7 · Science', setSubject }} />,
    );
    expect(screen.getByText('Playing from Class 7 · Science')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('subject-maths'));
    expect(setSubject).toHaveBeenCalledWith('maths');
    await fireEvent.press(screen.getByTestId('subject-all'));
    expect(setSubject).toHaveBeenLastCalledWith(null);
  });

  it('shows Hindi strings under the Hindi app language', async () => {
    await initI18n('hi');
    await render(<SubjectChooser info={{ scope: { klass: 7, medium: 'hi', subjectId: null }, subjects: SUBJECTS, label: 'कक्षा 7', setSubject: jest.fn() }} />);
    expect(screen.getByText('सभी विषय')).toBeTruthy();
    await initI18n('en');
  });
});

describe('LibraryChoiceView', () => {
  beforeAll(() => initI18n('en'));
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const Q = {
    mode: 'library_choice' as const, wordId: 'lib:d1', driveId: 'd1', answerId: 'lib:d1',
    options: [{ id: 'lib:d1', label: 'Cell' }, { id: 'lib:d2', label: 'Atom' }, { id: 'lib:d3', label: 'Force' }, { id: 'lib:d4', label: 'Light' }],
  };

  it('a wrong choice then the right one completes as not first time', async () => {
    const onComplete = jest.fn();
    await render(<LibraryChoiceView question={Q} onComplete={onComplete} />);
    await fireEvent.press(screen.getByTestId('answer-lib:d2'));
    await fireEvent.press(screen.getByTestId('answer-lib:d1'));
    jest.advanceTimersByTime(1000);
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ wordId: 'lib:d1', correct: false }));
  });

  it('the right choice first time is correct', async () => {
    const onComplete = jest.fn();
    await render(<LibraryChoiceView question={Q} onComplete={onComplete} />);
    await fireEvent.press(screen.getByTestId('answer-lib:d1'));
    jest.advanceTimersByTime(1000);
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ correct: true }));
  });
});
