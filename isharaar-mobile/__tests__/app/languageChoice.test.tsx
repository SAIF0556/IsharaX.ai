import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { LanguageChoice } from '@/app/LanguageChoice';
import { useSession } from '@/app/session';
import { settings } from '@/data/kv/settings';
import { initI18n } from '@/i18n';

jest.mock('@/design/components/Logo', () => ({ Logo: () => null }));

beforeAll(() => initI18n('en'));

describe('LanguageChoice', () => {
  it('saves the chosen language and continues', async () => {
    const onChosen = jest.fn();
    await render(<LanguageChoice onChosen={onChosen} />);
    await fireEvent.press(screen.getByTestId('language-hi'));
    expect(useSession.getState().language).toBe('hi');
    expect(settings.getLanguage()).toBe('hi');
    expect(settings.getLanguageChosen()).toBe(true);
    expect(onChosen).toHaveBeenCalledTimes(1);
  });

  it('offers English too', async () => {
    const onChosen = jest.fn();
    await render(<LanguageChoice onChosen={onChosen} />);
    await fireEvent.press(screen.getByTestId('language-en'));
    expect(useSession.getState().language).toBe('en');
    expect(onChosen).toHaveBeenCalled();
  });
});
