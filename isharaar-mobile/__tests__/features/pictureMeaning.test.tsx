import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { PictureMeaning } from '@/features/sentence/PictureMeaning';
import { initI18n } from '@/i18n';

beforeAll(() => initI18n('en'));

describe('PictureMeaning', () => {
  it('does not start a requestAnimationFrame loop when the sentence has no scene', async () => {
    const rafSpy = jest.spyOn(global, 'requestAnimationFrame');
    try {
      await render(<PictureMeaning text="no scene here" />);
      expect(screen.toJSON()).toBeNull();
      expect(rafSpy).not.toHaveBeenCalled();
    } finally {
      rafSpy.mockRestore();
    }
  });
});
