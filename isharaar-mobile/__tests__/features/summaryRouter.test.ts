import type { ParentSummaryFn, ParentSummaryRequest } from '@/features/online/studyHelp/parentSummaryClient';
import { geminiNanoSummary, routeStudySummary, type OnDeviceSummaryModel } from '@/features/parent/summaryRouter';
import { initI18n } from '@/i18n';

beforeAll(() => initI18n('en'));

const request: ParentSummaryRequest = { lang: 'en', masteredCount: 2, dueCount: 1, wordsSeen7d: 4, practiceMinutes7d: 3, weakTopics: [] };
const nano = ['Nano one.', 'Nano two.', 'Nano three.'];
const server = ['Online one.', 'Online two.', 'Online three.'];
const template = jest.fn(() => ['Phone one.', 'Phone two.', 'Phone three.']);

function device(available: boolean, summarise: OnDeviceSummaryModel['summarise'] = async () => nano): OnDeviceSummaryModel & { summarise: jest.Mock } {
  return { isAvailable: jest.fn(async () => available), summarise: jest.fn(summarise) };
}

const online = (fn: ParentSummaryFn) => jest.fn(fn);
const onlineOk = () => online(async () => ({ ok: true, result: { bullets: server, modelUsed: 'm' } }));

let quiet: jest.SpyInstance[] = [];
beforeEach(() => {
  template.mockClear();
  quiet = [jest.spyOn(console, 'log').mockImplementation(() => undefined), jest.spyOn(console, 'warn').mockImplementation(() => undefined)];
});
afterEach(() => quiet.forEach(spy => spy.mockRestore()));

describe('routeStudySummary (AGENT-03 Part B routing order)', () => {
  it('uses the on-device model first, and nothing else', async () => {
    const model = device(true);
    const call = onlineOk();
    expect(await routeStudySummary(request, { onDevice: model, online: call, template })).toEqual({ bullets: nano, source: 'on-device' });
    expect(model.summarise).toHaveBeenCalledWith(request);
    expect(call).not.toHaveBeenCalled();
    expect(template).not.toHaveBeenCalled();
  });

  it('goes online when the phone has no model', async () => {
    const call = onlineOk();
    expect(await routeStudySummary(request, { onDevice: device(false), online: call, template })).toEqual({ bullets: server, source: 'online' });
    expect(call).toHaveBeenCalledWith(request);
    expect(template).not.toHaveBeenCalled();
  });

  it('goes online when the on-device model throws or answers something unusable', async () => {
    const throws = device(true, async () => {
      throw new Error('AICore busy');
    });
    expect((await routeStudySummary(request, { onDevice: throws, online: onlineOk(), template })).source).toBe('online');
    const short = device(true, async () => ['Only one.']);
    expect((await routeStudySummary(request, { onDevice: short, online: onlineOk(), template })).source).toBe('online');
    const offTone = device(true, async () => ['Keep your streak!', 'Two.', 'Three.']);
    expect((await routeStudySummary(request, { onDevice: offTone, online: onlineOk(), template })).source).toBe('online');
    const unsure = { isAvailable: jest.fn(async () => Promise.reject(new Error('no AICore'))), summarise: jest.fn() };
    expect((await routeStudySummary(request, { onDevice: unsure, online: onlineOk(), template })).source).toBe('online');
  });

  it('skips the server when online study help is not available, and uses the template', async () => {
    expect(await routeStudySummary(request, { onDevice: device(false), online: null, template })).toEqual({
      bullets: ['Phone one.', 'Phone two.', 'Phone three.'],
      source: 'template',
    });
    expect(template).toHaveBeenCalledWith(request);
  });

  it('falls through to the template on any online failure', async () => {
    for (const reason of ['offline', 'busy', 'quota', 'disabled', 'not-signed-in', 'error'] as const) {
      const call = online(async () => ({ ok: false, reason }));
      expect((await routeStudySummary(request, { onDevice: device(false), online: call, template })).source).toBe('template');
    }
    const throws = online(async () => {
      throw new Error('bug');
    });
    expect((await routeStudySummary(request, { onDevice: device(false), online: throws, template })).source).toBe('template');
  });

  it('uses the real template by default, and the Gemini Nano stub always says unavailable', async () => {
    expect(await geminiNanoSummary.isAvailable()).toBe(false);
    await expect(geminiNanoSummary.summarise(request)).rejects.toThrow();
    const summary = await routeStudySummary(request, { onDevice: geminiNanoSummary, online: null });
    expect(summary.source).toBe('template');
    expect(summary.bullets).toHaveLength(3);
    expect(summary.bullets[0]).toContain('3 min');
  });
});
