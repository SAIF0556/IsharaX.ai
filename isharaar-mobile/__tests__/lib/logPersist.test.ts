import { formatLog } from '@/lib/logExport';
import { clearLog, flushLog, getLogSnapshot, log, resetLogForTests, sanitizeEntry } from '@/lib/logger';
import { LOG_KEY, MAX_AGE_MS, MAX_BYTES, setLogKvForTests, type LogKv } from '@/lib/logStore';

function fakeKv(): LogKv & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getString: k => data.get(k),
    set: (k, v) => {
      data.set(k, v);
    },
    remove: k => data.delete(k),
  };
}

let kv: ReturnType<typeof fakeKv>;
beforeEach(() => {
  kv = fakeKv();
  setLogKvForTests(kv);
  resetLogForTests();
});
afterAll(() => setLogKvForTests(undefined));

describe('saved log', () => {
  it('saves warnings and reloads them after a restart', () => {
    log.warn('download.failed', { error: 'TypeError' });
    flushLog();
    resetLogForTests();
    expect(getLogSnapshot().map(e => e.event)).toEqual(['download.failed']);
  });

  it('saves an error at once and does not save debug entries', () => {
    log.debug('noisy');
    log.error('boom', { error: 'Error' });
    const saved = JSON.parse(kv.data.get(LOG_KEY) ?? '[]') as Array<{ event: string }>;
    expect(saved.map(e => e.event)).toEqual(['boom']);
  });

  it('drops entries older than the age cap and unreadable data', () => {
    const old = { ts: Date.now() - MAX_AGE_MS - 1000, level: 'info', event: 'old' };
    const fresh = { ts: Date.now() - 1000, level: 'info', event: 'fresh' };
    kv.data.set(LOG_KEY, JSON.stringify([old, fresh, { nonsense: true }]));
    expect(getLogSnapshot().map(e => e.event)).toEqual(['fresh']);
    resetLogForTests();
    kv.data.set(LOG_KEY, '{not json');
    expect(getLogSnapshot()).toEqual([]);
  });

  it('keeps the saved string under the size cap, newest entries first to survive', () => {
    for (let i = 0; i < 500; i++) {
      log.info(`event.${i}`, { note: 'x'.repeat(100) });
    }
    flushLog();
    const raw = kv.data.get(LOG_KEY) ?? '';
    expect(raw.length).toBeLessThanOrEqual(MAX_BYTES);
    const saved = JSON.parse(raw) as Array<{ event: string }>;
    expect(saved[saved.length - 1]?.event).toBe('event.499');
  });

  it('scrubs text and drops fields that could name a person or hold a secret', () => {
    log.warn('mail to a@b.org failed', { token: 'abc', learnerName: 'Asha', error: 'saw a@b.org at /data/user/0/x/y', ms: 5 });
    const entry = getLogSnapshot()[0]!;
    expect(entry.event).toBe('mail to [email] failed');
    expect(entry.fields).toEqual({ error: 'saw [email] at [path]', ms: 5 });
    expect(JSON.stringify(sanitizeEntry({ ts: 1, level: 'info', event: 'e', fields: { pinValue: '1234' } }))).not.toContain('1234');
  });

  it('clearLog empties memory and the store', () => {
    log.error('boom');
    clearLog();
    expect(getLogSnapshot()).toEqual([]);
    expect(kv.data.has(LOG_KEY)).toBe(false);
  });

  it('keeps working in memory when there is no store', () => {
    setLogKvForTests(null);
    resetLogForTests();
    log.info('still.works');
    expect(getLogSnapshot()).toHaveLength(1);
  });

  it('formats an export with a header and one line per entry', () => {
    const text = formatLog([{ ts: 0, level: 'warn', event: 'a.b', fields: { ms: 3, error: 'x@y.com' } }], { version: '1.0', android: '14', device: 'Brand M' }, 0);
    expect(text).toContain('App version: 1.0');
    expect(text).toContain('Entries: 1');
    expect(text).toContain('1970-01-01T00:00:00.000Z warn a.b ms=3 error=[email]');
  });
});
