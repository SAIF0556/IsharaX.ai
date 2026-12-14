import { ALLOWED_TRANSACTIONS, scrubEvent, scrubText, scrubTransaction, type ReportEvent } from '@/lib/crash/scrub';
import { countryFromLocale } from '@/lib/crash/country';

describe('scrubText', () => {
  it('hides e-mail addresses, phone numbers, paths, links and long ids', () => {
    expect(scrubText('mail anita@example.com now')).toBe('mail [email] now');
    expect(scrubText('call 98765 43210 or +91 98765-43210')).toBe('call [number] or [number]');
    expect(scrubText('open /data/user/0/org.isharaar.app/files/books/Maths.pdf')).toBe('open [path]');
    expect(scrubText('open "/data/user/0/org.isharaar.app/files/books/My notes.pdf" failed')).toBe('open "[path]" failed');
    expect(scrubText('bad content://media/external/file/42 and file:///sdcard/x.pdf')).toBe('bad [uri] and [uri]');
    expect(scrubText('id 1_wJvlPtNq2A3USPVMq4bVLmifutqsolE gone')).toBe('id [id] gone');
  });

  it('leaves ordinary error text alone, and shortens a long message', () => {
    expect(scrubText('Cannot read properties of undefined (reading "map")')).toBe('Cannot read properties of undefined (reading "map")');
    expect(scrubText('word '.repeat(300))).toHaveLength(300);
  });
});

describe('scrubEvent', () => {
  const event = (): ReportEvent => ({
    event_id: 'abc',
    release: 'isharaar@0.1.0',
    user: { id: '1', ip_address: '1.2.3.4', email: 'a@b.co' },
    request: { url: 'https://x', headers: {} },
    server_name: 'Saif-Pixel',
    breadcrumbs: [{ message: 'tapped पानी' }],
    extra: { word: 'पानी' },
    tags: { handled: 'no', locale: 'hi-IN' },
    contexts: {
      app: { app_version: '0.1.0', device_app_hash: 'secret-hash', permissions: ['CAMERA'] },
      os: { name: 'Android', version: '15', kernel_version: 'x' },
      device: { model: 'Pixel 7', brand: 'Google', name: 'Saif phone', device_unique_identifier: 'zzz', timezone: 'Asia/Kolkata', locale: 'hi_IN', memory_size: 8000 },
      culture: { locale: 'hi-IN' },
    },
    exception: {
      values: [
        {
          type: 'Error',
          value: 'Failed to read /data/user/0/org.isharaar.app/files/books/My notes.pdf for a@b.co',
          mechanism: { type: 'generic', handled: false, data: { file: '/data/user/0/secret.pdf' } },
          stacktrace: { frames: [{ filename: '/data/user/0/org.isharaar.app/files/x.js', abs_path: '/data/user/0/x', function: 'open', lineno: 4, vars: { word: 'पानी' } }] },
        },
      ],
    },
    threads: {
      values: [
        {
          id: 1,
          stacktrace: { frames: [{ filename: '/data/user/0/org.isharaar.app/files/y.js', abs_path: '/data/user/0/y', function: 'run', vars: { secret: 'पानी' } }] },
        },
      ],
    },
  });

  it('removes user, request, server name, breadcrumbs, extra data and tags', () => {
    const out = scrubEvent(event());
    expect(out.user).toBeUndefined();
    expect(out.request).toBeUndefined();
    expect(out.server_name).toBeUndefined();
    expect(out.breadcrumbs).toBeUndefined();
    expect(out.extra).toBeUndefined();
    expect(out.tags).toEqual({});
  });

  it('keeps the error, the code location, the app version and the phone model and Android version', () => {
    const out = scrubEvent(event());
    expect(out.release).toBe('isharaar@0.1.0');
    expect(out.event_id).toBe('abc');
    const value = out.exception?.values?.[0];
    expect(value?.type).toBe('Error');
    expect(value?.mechanism).toEqual({ type: 'generic', handled: false });
    // The path may contain spaces, so everything after it on the line is hidden too: private beats tidy.
    expect(value?.value).toBe('Failed to read [path]');
    const frame = value?.stacktrace?.frames?.[0];
    expect(frame).toMatchObject({ function: 'open', lineno: 4, filename: '[path]' });
    expect(frame).not.toHaveProperty('vars');
    expect(frame).not.toHaveProperty('abs_path');
    const threadFrame = out.threads?.values?.[0]?.stacktrace?.frames?.[0];
    expect(threadFrame).toMatchObject({ function: 'run', filename: '[path]' });
    expect(threadFrame).not.toHaveProperty('vars');
    expect(threadFrame).not.toHaveProperty('abs_path');
    expect(out.contexts?.app).toEqual({ app_version: '0.1.0' });
    expect(out.contexts?.os).toEqual({ name: 'Android', version: '15' });
    expect(out.contexts?.device).toEqual({ model: 'Pixel 7', brand: 'Google', memory_size: 8000 });
    expect(out.contexts).not.toHaveProperty('culture');
  });

  it('contains nothing personal anywhere in the result', () => {
    const text = JSON.stringify(scrubEvent(event()));
    for (const secret of ['पानी', 'Saif', '1.2.3.4', 'a@b.co', 'My notes', 'zzz', 'Asia/Kolkata', '/data/user', 'secret-hash', 'CAMERA', 'secret.pdf']) {
      expect(text).not.toContain(secret);
    }
  });

  it('copes with a bare event', () => {
    expect(scrubEvent({})).toEqual({ tags: {} });
  });

  it('does not change the event it is given', () => {
    const original = event();
    scrubEvent(original);
    expect(original.user).toBeDefined();
  });
});

describe('scrubTransaction', () => {
  const timing = () => ({
    type: 'transaction',
    transaction: 'app.boot',
    release: 'isharaar@0.1.0',
    user: { id: '1' },
    server_name: 'Saif-Pixel',
    tags: { route: 'BookReader' },
    measurements: { boot_ms: { value: 800, unit: 'millisecond' }, frames_slow: { value: 3, unit: 'none' } },
    contexts: {
      trace: { trace_id: 't', span_id: 's', op: 'app.start', status: 'ok', data: { 'sentry.op': 'app.start', 'device.tier': 'B', 'screen.name': 'Home', url: 'https://drive.google.com/x' } },
      device: { model: 'Pixel 7', name: 'Saif phone' },
      os: { name: 'Android', version: '15' },
    },
    spans: [{ span_id: 'a', trace_id: 't', parent_span_id: 's', op: 'ui.load', description: 'Open Maths – Chapter 1', data: { path: '/data/x' }, start_timestamp: 1, timestamp: 2 }],
  });

  it('only lets the cold-start timing through', () => {
    expect(ALLOWED_TRANSACTIONS).toEqual(['app.boot']);
    expect(scrubTransaction(timing())).not.toBeNull();
    expect(scrubTransaction({ ...timing(), transaction: 'BookReader' })).toBeNull();
    expect(scrubTransaction({ ...timing(), transaction: 'GET https://x' })).toBeNull();
    expect(scrubTransaction({ spans: [] })).toBeNull();
  });

  it('keeps the duration, frame counts, speed class, phone model and Android version', () => {
    const out = scrubTransaction(timing());
    expect(out?.measurements).toEqual(timing().measurements);
    expect(out?.contexts?.trace?.data).toEqual({ 'sentry.op': 'app.start', 'device.tier': 'B' });
    expect(out?.contexts?.device).toEqual({ model: 'Pixel 7' });
    expect(out?.contexts?.os).toEqual({ name: 'Android', version: '15' });
    expect(out?.spans?.[0]).toEqual({ span_id: 'a', trace_id: 't', parent_span_id: 's', op: 'ui.load', start_timestamp: 1, timestamp: 2 });
  });

  it('removes user, server name, tags, screen names, descriptions and urls', () => {
    const text = JSON.stringify(scrubTransaction(timing()));
    for (const secret of ['Saif', 'BookReader', 'Home', 'Maths', 'drive.google.com', '/data/x', '"user"']) {
      expect(text).not.toContain(secret);
    }
  });
});

describe('country tag', () => {
  it('keeps only a two-letter country tag and drops every other tag', () => {
    expect(scrubEvent({ tags: { country: 'IN', locale: 'hi-IN', route: 'X' } }).tags).toEqual({ country: 'IN' });
  });

  it('drops a country tag that is not a two-letter code', () => {
    expect(scrubEvent({ tags: { country: 'Mumbai, India' } }).tags).toEqual({});
  });
});

describe('countryFromLocale', () => {
  it.each([
    ['hi-IN', 'IN'],
    ['en_US', 'US'],
    ['en-IN', 'IN'],
    ['zh-Hans-CN', 'CN'],
    ['hi', null],
    ['', null],
  ])('%s -> %s', (locale, expected) => {
    expect(countryFromLocale(locale)).toBe(expected);
  });
});
