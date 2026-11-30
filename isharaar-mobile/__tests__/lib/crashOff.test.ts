import { crashReportingAvailable, initCrashReporting, reportError, resetCrashReportingForTests, setCrashReporting } from '@/lib/crash';

const mockSettings = { on: false };
const mockInit = jest.fn();

jest.mock('@/lib/crash/config.json', () => ({ dsn: '' }));
jest.mock('@/data/kv/settings', () => ({
  settings: {
    getCrashReporting: () => mockSettings.on,
    setCrashReporting: (v: boolean) => {
      mockSettings.on = v;
    },
  },
}));
jest.mock('@sentry/react-native', () => {
  mockInit();
  return { init: jest.fn(), close: jest.fn(), captureException: jest.fn() };
});

beforeEach(() => {
  mockSettings.on = false;
  mockInit.mockClear();
  resetCrashReportingForTests();
});

// Mocked above with an empty key, so this holds whatever the real config.json contains.
describe('crash reporting without a Sentry key (as shipped)', () => {
  it('is not available, so the switch stays hidden', () => {
    expect(crashReportingAvailable()).toBe(false);
    expect(crashReportingAvailable('')).toBe(false);
    expect(crashReportingAvailable('   ')).toBe(false);
    expect(crashReportingAvailable('https://k@o1.ingest.sentry.io/1')).toBe(true);
  });

  it('never loads the Sentry code, even if the setting is on', () => {
    mockSettings.on = true;
    initCrashReporting();
    setCrashReporting(true);
    reportError(new Error('x'));
    expect(mockInit).not.toHaveBeenCalled();
  });
});
