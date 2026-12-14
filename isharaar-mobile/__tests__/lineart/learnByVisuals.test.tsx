import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import type { Book } from '@/data/repositories/booksRepo';
import { BookChooser } from '@/features/books/BookChooser';
import { CheckCard } from '@/features/concepts/CheckCard';
import { chapterProgress, withLesson } from '@/features/concepts/progress';
import { initI18n } from '@/i18n';
import { ALL_CHAPTERS, CHAPTERS, chapterByNumber, chapterForBook, chapterForTopic, chapterOfLesson, lessonById } from '@/lineart/lessons';
import type { Check } from '@/lineart/lessons';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));

beforeAll(() => initI18n('en'));

const book = (fileName: string, filePath: string): Book =>
  ({ id: 'b1', profileId: 'p', fileName, filePath, pageCount: 10, sizeBytes: 1, lang: 'other', addedAt: 0, lastPage: 0 }) as unknown as Book;

describe('chapter registry', () => {
  it('lists the ten Class 6 Maths chapters in book order, each tied to its Signs Library topic', () => {
    expect(CHAPTERS.map(c => c.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    CHAPTERS.forEach(c => expect(c.topicId).toBe(`class6.maths.${c.number}`));
  });

  it('keeps every lesson id unique across chapters, and finds a lesson and its chapter', () => {
    const ids = CHAPTERS.flatMap(c => c.lessons.map(l => l.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(lessonById('area-tangram')?.id).toBe('area-tangram');
    expect(chapterOfLesson('area-tangram')?.number).toBe(6);
    expect(chapterOfLesson('nope')).toBeUndefined();
  });

  it('tells which chapter a book is, from its stored file or its title', () => {
    expect(chapterForBook(book('Maths – Chapter 6', 'books/bundled-fhgp106.pdf'))?.number).toBe(6);
    expect(chapterForBook(book('anything', 'books/bundled-fegp110.pdf'))?.number).toBe(10);
    // A downloaded book has no code in its path: the title says which chapter it is.
    expect(chapterForBook(book('Maths – Chapter 3', 'books/ncert-abcDEF123456.pdf'))?.number).toBe(3);
    expect(chapterForBook(book('My notes', 'books/imported-1.pdf'))).toBeUndefined();
    expect(chapterForBook(book('Maths – Chapter 99', 'books/x.pdf'))).toBeUndefined();
  });

  it('tells the chapter of every Class 6 subject, from its NCERT code, bundled title or download title', () => {
    const found = (title: string, path: string) => {
      const c = chapterForBook(book(title, path));
      return c ? `${c.subject}.${c.number}` : undefined;
    };
    expect(found('Science – Chapter 2', 'books/bundled-fhcu102.pdf')).toBe('science.2');
    expect(found('x', 'books/ncert/class6/social-science/fhes114.pdf')).toBe('social.14');
    expect(found('x', 'books/ncert/class6/hindi/fhml113.pdf')).toBe('hindi.13');
    expect(found('x', 'books/ncert/class6/english/fepr105.pdf')).toBe('english.5');
    expect(found('x', 'books/ncert/class6/arts/fhkr122.pdf')).toBe('arts.22');
    expect(found('x', 'books/ncert/class6/physical/fhky105.pdf')).toBe('physical.5');
    expect(found('x', 'books/ncert/class6/vocational/fhkb106.pdf')).toBe('vocational.6');
    expect(found('Jigyasa – Chapter 4', 'books/ncert-abcDEF123456.pdf')).toBe('science.4');
    expect(found('Kaushal Bodh – Chapter 3', 'books/ncert-abcDEF123456.pdf')).toBe('vocational.3');
    expect(found('Physical Education – Chapter 2', 'books/bundled-x.pdf')).toBe('physical.2');
    // Prefaces, glossaries, other classes and chapters past the end are not chapters.
    expect(found('x', 'books/bundled-fhes1gl.pdf')).toBeUndefined();
    expect(found('Malhar – Chapter 1', 'books/ncert/class7/hindi/ghml101.pdf')).toBeUndefined();
    expect(found('Malhar – Chapter 1', 'books/ncert/class7/hindi/x.pdf')).toBeUndefined();
    expect(found('x', 'books/bundled-fhcu113.pdf')).toBeUndefined();
  });

  it('keeps chapters of every subject apart: unique lesson ids, the right topic per chapter', () => {
    const ids = ALL_CHAPTERS.flatMap(c => c.lessons.map(l => l.id));
    expect(new Set(ids).size).toBe(ids.length);
    ALL_CHAPTERS.forEach(c => expect(c.topicId).toBe(`class6.${c.subject}.${c.number}`));
    expect(chapterByNumber(4, 'science')?.title.en).toBe('Exploring Magnets');
    expect(chapterByNumber(6)?.subject).toBe('maths');
  });

  it('finds a chapter for a topic only when it has lessons', () => {
    expect(chapterForTopic('class6.maths.6')?.number).toBe(6);
    expect(chapterForTopic('class7.science.1')).toBeUndefined();
    expect(chapterForTopic('class6.science.99')).toBeUndefined();
    expect(chapterByNumber(6)?.lessons.length).toBeGreaterThan(0);
  });
});

describe('lesson progress', () => {
  const chapter = chapterByNumber(6);
  const ids = chapter?.lessons.map(l => l.id) ?? [];

  it('adds a finished lesson once, in the order finished', () => {
    expect(withLesson([], 'a')).toEqual(['a']);
    expect(withLesson(['a'], 'b')).toEqual(['a', 'b']);
    expect(withLesson(['a', 'b'], 'a')).toEqual(['a', 'b']);
  });

  it('counts finished lessons and points at the first one not finished', () => {
    if (!chapter) {
      throw new Error('chapter 6 missing');
    }
    expect(chapterProgress(chapter, [])).toMatchObject({ done: 0, total: ids.length, fraction: 0, next: ids[0] });
    const some = chapterProgress(chapter, [ids[0] as string, ids[2] as string, 'not-a-lesson']);
    expect(some.done).toBe(2);
    expect(some.next).toBe(ids[1]);
    const all = chapterProgress(chapter, ids);
    expect(all).toMatchObject({ done: ids.length, fraction: 1, next: undefined });
  });
});

describe('BookChooser', () => {
  const chapter = chapterByNumber(6);

  it('offers both choices, with progress, and calls the right one', async () => {
    const onPdf = jest.fn();
    const onLearn = jest.fn();
    await render(<BookChooser book={book('Maths – Chapter 6', 'books/bundled-fhgp106.pdf')} chapter={chapter} done={3} onPdf={onPdf} onLearn={onLearn} onClose={jest.fn()} />);
    expect(screen.getByText(/^CH:6 "/)).toBeTruthy();
    expect(screen.getByText('Show the PDF')).toBeTruthy();
    expect(screen.getByText('Learn using visuals')).toBeTruthy();
    expect(screen.getByText(`3 of ${chapter?.lessons.length} lessons done`)).toBeTruthy();
    await fireEvent.press(screen.getByTestId('book-show-pdf'));
    expect(onPdf).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByTestId('book-learn-visuals'));
    expect(onLearn).toHaveBeenCalledTimes(1);
  });

  it('switches the picture choice off, with a reason, for a book that has no lessons', async () => {
    const onLearn = jest.fn();
    await render(<BookChooser book={book('Science – Chapter 2', 'books/bundled-fhcu102.pdf')} done={0} onPdf={jest.fn()} onLearn={onLearn} onClose={jest.fn()} />);
    expect(screen.getByText('Picture lessons for this book are coming soon.')).toBeTruthy();
    expect(screen.getByTestId('book-learn-visuals').props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(screen.getByTestId('book-learn-visuals'));
    expect(onLearn).not.toHaveBeenCalled();
    // Reading the PDF is always possible.
    expect(screen.getByTestId('book-show-pdf').props.accessibilityState.disabled).toBe(false);
  });

  it('closes from the close button and backdrop button role', async () => {
    const onClose = jest.fn();
    await render(<BookChooser book={book('x', 'books/x.pdf')} done={0} onPdf={jest.fn()} onLearn={jest.fn()} onClose={onClose} />);
    expect(screen.getAllByRole('button', { name: 'Close' }).length).toBeGreaterThanOrEqual(2);
    await fireEvent.press(screen.getByTestId('book-chooser-close'));
    expect(onClose).toHaveBeenCalled();
  });
});

describe('CheckCard', () => {
  const check: Check = {
    question: { en: 'What is 6 + 4?', hi: '6 + 4 कितना होता है?' },
    options: [
      { en: '9', hi: '9' },
      { en: '10', hi: '10' },
      { en: '11', hi: '11' },
    ],
    answer: 1,
    why: { en: 'Six and four make ten.', hi: 'छह और चार मिलकर दस होते हैं।' },
  };

  it('accepts the right answer at once and says why', async () => {
    const onSolved = jest.fn();
    await render(<CheckCard check={check} language="en" onSolved={onSolved} />);
    await fireEvent.press(screen.getByTestId('concept-option-1'));
    expect(onSolved).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('concept-check-feedback').props.children.join('')).toContain('Right!');
    expect(screen.getByTestId('concept-check-feedback').props.children.join('')).toContain('Six and four make ten.');
  });

  it('marks a wrong answer, lets the learner try again, and never tells twice', async () => {
    const onSolved = jest.fn();
    await render(<CheckCard check={check} language="en" onSolved={onSolved} />);
    await fireEvent.press(screen.getByTestId('concept-option-0'));
    expect(onSolved).not.toHaveBeenCalled();
    expect(screen.getByText('Not quite. Try again.')).toBeTruthy();
    expect(screen.getByTestId('concept-option-0').props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(screen.getByTestId('concept-option-1'));
    await fireEvent.press(screen.getByTestId('concept-option-2'));
    expect(onSolved).toHaveBeenCalledTimes(1);
  });

  it('shows the right answer after two wrong tries so nobody is stuck', async () => {
    const onSolved = jest.fn();
    await render(<CheckCard check={check} language="hi" onSolved={onSolved} />);
    expect(screen.getByText('6 + 4 कितना होता है?')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('concept-option-0'));
    await fireEvent.press(screen.getByTestId('concept-option-2'));
    expect(onSolved).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('concept-option-1').props.accessibilityLabel).toContain('Right!');
  });
});
