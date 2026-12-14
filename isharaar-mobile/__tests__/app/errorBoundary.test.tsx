import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { ErrorBoundary } from '@/app/ErrorBoundary';
import { useSession } from '@/app/session';
import { ThemeProvider } from '@/design/theme';
import { highContrastPalette } from '@/design/tokens';
import { initI18n } from '@/i18n';

const mockReportError = jest.fn();
jest.mock('@/lib/crash', () => ({
  reportError: (err: unknown) => mockReportError(err),
}));

let shouldThrow = true;
function FlakyChild() {
  if (shouldThrow) {
    throw new Error('boom');
  }
  return <Text>recovered</Text>;
}

beforeAll(() => initI18n('en'));

beforeEach(() => {
  shouldThrow = true;
  mockReportError.mockReset();
  useSession.setState({ highContrast: false });
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

describe('ErrorBoundary', () => {
  it('renders the fallback with theme background (including high contrast) and recovers on retry', async () => {
    useSession.setState({ highContrast: true });
    await render(
      <ThemeProvider>
        <ErrorBoundary>
          <FlakyChild />
        </ErrorBoundary>
      </ThemeProvider>,
    );

    const fallback = screen.getByTestId('error-boundary-fallback');
    expect(StyleSheet.flatten(fallback.props.style)).toMatchObject({
      backgroundColor: highContrastPalette.background,
    });
    expect(screen.getByText('Something went wrong. Please close and open the app again.')).toBeTruthy();
    expect(mockReportError).toHaveBeenCalledTimes(1);

    shouldThrow = false;
    await fireEvent.press(screen.getByTestId('error-boundary-retry'));
    expect(screen.getByText('recovered')).toBeTruthy();
  });
});
