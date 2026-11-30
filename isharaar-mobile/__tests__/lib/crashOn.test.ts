import { BOOT_SAMPLE_RATE, crashReportingAvailable, initCrashReporting, recordBoot, reportError, resetCrashReportingForTests, setCrashReporting } from '@/lib/crash';

const mockSettings = { on: false };
const mockSpan = { end: jest.fn() };
const mockSentry = {
  init: jest.fn(),
  close: jest.fn(async () => true),
  captureException: jest.fn(),
  setMeasurement: jest.fn(),
  setTag: jest.fn(),
  startSpan: jest.fn((_options: unknown, callback: (span: typeof mockSpan) => unknown) => callback(mockSpan)),
};

jest.mock('@/lib/crash/config.json', () => ({ dsn: 'https://key@o1.ingest.sentry.io/1' }));
jest.mock('@/lib/secure', () => ({ getBuildEnv: () => 'prod' }));
jest.mock('@/data/kv/settings', () => ({
  settings: {
    getCrashReporting: () => mockSettings.on,
    setCrashReporting: (v: boolean) => {
      mockSettings.on = v;
    },
  },
}));
jest.mock('@sentry/react-native', () => mockSentry);

beforeEach(() => {
  mockSettings.on = false;
  mockSentry.init.mockClear();
  mockSentry.close.mockClear();
  mockSentry.captureException.mockClear();
  mockSentry.setMeasurement.mockClear();
  mockSentry.setTag.mockClear();
  mockSentry.startSpan.mockClear();
  mockSpan.end.mockClear();
  resetCrashReportingForTests();
});

describe('crash reporting with a Sentry key', () => {
  it('is available, but off until a parent turns it on', () => {
    expect(crashReportingAvailable()).toBe(true);
    initCrashReporting();
    reportError(new Error('x'));
    expect(mockSentry.init).not.toHaveBeenCalled();
    expect(mockSentry.captureException).not.toHaveBeenCalled();
  });

  it('starts at boot when a parent had turned it on, with every personal-data option off', () => {
    mockSettings.on = true;
    initCrashReporting();
    expect(mockSentry.init).toHaveBeenCalledTimes(1);
    const options = mockSentry.init.mock.calls[0]?.[0];
    expect(options).toMatchObject({
      dsn: 'https://key@o1.ingest.sentry.io/1',
      release: 'isharaar@0.1.0',
      environment: 'prod',
      sendDefaultPii: false,
      enableAutoSessionTracking: false,
      attachScreenshot: false,
      attachViewHierarchy: false,
      maxBreadcrumbs: 0,
      enableCaptureFailedRequests: false,
    });
    expect(options.beforeBreadcrumb({ message: 'tap' })).toBeNull();
    // Every report is scrubbed before it goes.
    const sent = options.beforeSend({ user: { id: 1 }, server_name: 'phone', exception: { values: [{ value: 'a@b.co' }] } });
    expect(sent.user).toBeUndefined();
    expect(sent.server_name).toBeUndefined();
    expect(sent.exception.values[0].value).toBe('[email]');
  });

  it('times only the cold start: every other kind of timing gets a sample rate of 0', () => {
    mockSettings.on = true;
    initCrashReporting();
    const options = mockSentry.init.mock.calls[0]?.[0];
    expect(options.tracesSampleRate).toBeUndefined();
    expect(options.tracesSampler({ name: 'app.boot' })).toBe(BOOT_SAMPLE_RATE);
    expect(BOOT_SAMPLE_RATE).toBeLessThanOrEqual(0.25);
    for (const name of ['HomeScreen', 'BookReader', 'ui.action.click', 'GET https://drive.google.com/x', undefined]) {
      expect(options.tracesSampler({ name })).toBe(0);
    }
    expect(options).toMatchObject({ enableUserInteractionTracing: false, enableAppStartTracking: false, enableStallTracking: false, enableNativeFramesTracking: true });
  });

  it('cleans each timing, and drops any that is not the cold start', () => {
    mockSettings.on = true;
    initCrashReporting();
    const options = mockSentry.init.mock.calls[0]?.[0];
    expect(options.beforeSendTransaction({ transaction: 'BookReader', spans: [] })).toBeNull();
    const kept = options.beforeSendTransaction({ transaction: 'app.boot', user: { id: 1 }, tags: { screen: 'Home' }, spans: [{ op: 'x', description: 'open पानी.pdf', data: { word: 'पानी' } }] });
    expect(kept.user).toBeUndefined();
    expect(kept.tags).toEqual({});
    expect(JSON.stringify(kept)).not.toContain('पानी');
  });

  it('records the cold start as one timing with its duration and the phone\'s speed class, only while reporting is on', () => {
    recordBoot(1000, 1800, 'B');
    expect(mockSentry.startSpan).not.toHaveBeenCalled();
    setCrashReporting(true);
    recordBoot(1000, 1800, 'C');
    expect(mockSentry.startSpan).toHaveBeenCalledTimes(1);
    expect(mockSentry.startSpan.mock.calls[0]?.[0]).toEqual({
      name: 'app.boot',
      op: 'app.start',
      forceTransaction: true,
      startTime: 1,
      attributes: { 'device.tier': 'C' },
    });
    expect(mockSentry.setMeasurement).toHaveBeenCalledWith('boot_ms', 800, 'millisecond');
    expect(mockSpan.end).toHaveBeenCalledWith(1.8);
    setCrashReporting(false);
    recordBoot(1000, 1800, 'C');
    expect(mockSentry.startSpan).toHaveBeenCalledTimes(1);
  });

  it('survives the timing failing', () => {
    setCrashReporting(true);
    mockSentry.startSpan.mockImplementationOnce(() => {
      throw new Error('tracing off');
    });
    expect(() => recordBoot(1, 2, 'A')).not.toThrow();
  });

  it('turning it on starts reporting and remembers the choice; reporting an error then sends it', () => {
    setCrashReporting(true);
    expect(mockSettings.on).toBe(true);
    expect(mockSentry.init).toHaveBeenCalledTimes(1);
    const error = new Error('boom');
    reportError(error);
    expect(mockSentry.captureException).toHaveBeenCalledWith(error);
    setCrashReporting(true);
    expect(mockSentry.init).toHaveBeenCalledTimes(1); // not started twice
  });

  it('turning it off stops reporting at once', () => {
    setCrashReporting(true);
    setCrashReporting(false);
    expect(mockSettings.on).toBe(false);
    expect(mockSentry.close).toHaveBeenCalledTimes(1);
    reportError(new Error('after'));
    expect(mockSentry.captureException).not.toHaveBeenCalled();
  });

  it('survives the Sentry code failing to start', () => {
    mockSentry.init.mockImplementationOnce(() => {
      throw new Error('native missing');
    });
    expect(() => setCrashReporting(true)).not.toThrow();
    reportError(new Error('x'));
    expect(mockSentry.captureException).not.toHaveBeenCalled();
  });
});

describe('country tag on start', () => {
  it('sets only a two-letter country tag from the device locale', () => {
    mockSettings.on = true;
    initCrashReporting();
    const calls = mockSentry.setTag.mock.calls as unknown as [string, string][];
    for (const [key, value] of calls) {
      expect(key).toBe('country');
      expect(value).toMatch(/^[A-Z]{2}$/);
    }
  });
});
