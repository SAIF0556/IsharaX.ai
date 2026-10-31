import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { MyBooks } from '@/features/library/MyBooks';
import { initI18n } from '@/i18n';

const SUBJECTS = [
  { id: 'class6.science', parentId: 'class6', nameEn: 'Science', nameHi: 'विज्ञान', videoCount: 489, hasChildren: true },
  { id: 'class6.maths', parentId: 'class6', nameEn: 'Mathematics', nameHi: 'गणित', videoCount: 299, hasChildren: true },
];

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));
jest.mock('@/design/components/WordImage', () => ({ WordImage: () => null }));
// The NCERT download store talks to the phone's file system, which Jest does not have.
jest.mock('@/features/books/ncertStore', () => ({ useNcertDownload: () => null }));
// The download card has its own tests (ncertCard.test.tsx); here it would need the whole database.
jest.mock('@/features/books/NcertDownloadCard', () => ({ NcertDownloadCard: () => null }));
jest.mock('@/data/repositories', () => ({
  repos: () => ({ library: { topics: async (parent: string) => (parent === 'class6' ? SUBJECTS : []) } }),
}));

beforeAll(() => initI18n('en'));

describe('MyBooks', () => {
  it('asks for a class and a medium first, and only saves once both are chosen', async () => {
    const onChange = jest.fn();
    await render(<MyBooks klass={null} medium={null} onChange={onChange} onOpenSubject={jest.fn()} />);
    expect(screen.getByTestId('study-save').props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(screen.getByTestId('study-class-6'));
    await fireEvent.press(screen.getByTestId('study-medium-hi'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(onChange).toHaveBeenCalledWith(6, 'hi');
  });

  it('shows the chosen class\'s subjects, named in the medium, and opens one', async () => {
    const onOpen = jest.fn();
    await render(<MyBooks klass={6} medium="hi" onChange={jest.fn()} onOpenSubject={onOpen} />);
    await act(async () => {});
    await fireEvent.press(await screen.findByTestId('book-class6.science'));
    expect(onOpen).toHaveBeenCalledWith('class6.science');
    expect(screen.getByLabelText('विज्ञान, 489 signs')).toBeTruthy();
  });

  it('lets the learner change class or medium', async () => {
    const onChange = jest.fn();
    await render(<MyBooks klass={6} medium="en" onChange={onChange} onOpenSubject={jest.fn()} />);
    await fireEvent.press(screen.getByTestId('study-change'));
    await fireEvent.press(screen.getByTestId('study-medium-hi'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(onChange).toHaveBeenCalledWith(6, 'hi');
  });
});
