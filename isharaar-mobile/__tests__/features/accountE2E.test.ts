/**
 * Opt-in end-to-end check: the phone's account code against a REAL `isharaar-learner-api`.
 *
 *   (in isharaar-learner-api)  PORT=18090 npm run e2e-server
 *   (here)                     ACCOUNT_E2E_URL=http://127.0.0.1:18090 npx jest accountE2E
 *
 * Skipped unless ACCOUNT_E2E_URL is set. The server uses a fake Google verifier, so the "ID token" below is
 * `sub|email|verified`. It plays a parent's whole onboarding and then reads the result back as that parent.
 */
import type { SignInRecord } from '@/data/kv/settings';
import { createAccountService } from '@/features/online/account/accountService';
import { createFetchApiClient, type ApiClient } from '@/features/online/account/apiClient';
import { createSignInSync } from '@/features/online/account/signInSync';
import { syncAfterConsent } from '@/features/online/account/onboardingSync';
import { syncTeacherProfile } from '@/features/online/account/teacherSync';

interface ParentView { fullName: string; relationship: string; language: string; phone: string; city: string; state: string; acquisitionSource: string }
interface StudentView { id: string; nickname: string; ageBand: string; avatarId: string; studyClass: number | null; medium: string | null }
interface ConsentView { type: string; accepted: boolean; studentId: string | null }
interface TeacherView { fullName: string; status: string; phone: string; whatsappOptIn: boolean; classes: number[]; teachingMode: string }

const URL_ = process.env.ACCOUNT_E2E_URL;
const suite = URL_ ? describe : describe.skip;

const makeService = (sub: string) => {
  const client = createFetchApiClient(URL_ ?? '');
  const service = createAccountService({
    client,
    idToken: async () => `${sub}|${sub}@example.com|verified`,
    deviceId: () => `device-${sub}`,
    device: () => ({ platform: 'android', appVersion: '0.1.0', osVersion: '15', locale: 'hi-IN' }),
  });
  return { client, service };
};

/** Reads as the parent would later: sign in again, unlock with the PIN, ask the server. */
async function readBack(client: ApiClient, sub: string, role: 'parent' | 'teacher', pin: string) {
  const login = await client.request<{ accessToken: string }>('POST', '/v1/auth/google', { body: { idToken: `${sub}|${sub}@example.com|verified`, deviceId: 'reader' } });
  const unlock = await client.request<{ roleToken: string }>('POST', '/v1/auth/role-unlock', { accessToken: login.accessToken, body: { role, pin } });
  const as = { accessToken: login.accessToken, roleToken: unlock.roleToken };
  return { get: <T>(path: string) => client.request<T>('GET', path, as) };
}

suite('the phone against the real account server', () => {
  it('plays a parent’s onboarding and the server holds exactly what was entered', async () => {
    const { client, service } = makeService('e2e-parent');
    const settings = {
      ids: new Map<string, string>(),
      getServerStudentId(id: string) { return this.ids.get(id); },
      setServerStudentId(id: string, server: string) { this.ids.set(id, server); },
      removeServerStudentId(id: string) { this.ids.delete(id); },
      getStudyClass: () => null as number | null,
      getStudyMedium: () => null as 'hi' | 'en' | null,
    };

    // SignInScreen -> PinScreen (create) -> ParentDetailsScreen
    expect(await service.begin('parent')).toEqual({ hasPin: false });
    await service.completePin({ role: 'parent', pin: '123456', create: true });
    await service.saveParentDetails({ fullName: 'Asha Rao', relationship: 'mother', language: 'hi', phone: '9876543210', city: 'Pune', state: 'Maharashtra', acquisitionSource: 'school' });
    await service.recordConsent('parent', { type: 'marketing_contact', version: 'contact-v1', accepted: true });

    // ConsentParentScreen -> useFinishProfile
    expect(await syncAfterConsent({ account: service, settings }, { role: 'parent', profile: { id: 'local-1', ageBand: 'u18', avatar: 'sun' } })).toBe('synced');

    // PersonaliseScreen
    const serverId = settings.getServerStudentId('local-1')!;
    await service.updateStudent(serverId, { studyClass: 6, medium: 'hi', nickname: 'Mira' });
    service.forgetPin();

    const reader = await readBack(client, 'e2e-parent', 'parent', '123456');
    expect(await reader.get<ParentView>('/v1/parents/me')).toMatchObject({ fullName: 'Asha Rao', relationship: 'mother', language: 'hi', phone: '9876543210', city: 'Pune', state: 'Maharashtra', acquisitionSource: 'school' });
    const students = (await reader.get<{ students: StudentView[] }>('/v1/students')).students;
    expect(students).toHaveLength(1);
    expect(students[0]).toMatchObject({ id: serverId, nickname: 'Mira', ageBand: 'under_18', avatarId: 'sun', studyClass: 6, medium: 'hi' });
    const consents = (await reader.get<{ consents: ConsentView[] }>('/v1/consents')).consents;
    expect(consents.map(c => c.type).sort()).toEqual(['child_data', 'marketing_contact', 'terms']);
    expect(consents.find(c => c.type === 'child_data')).toMatchObject({ accepted: true, studentId: serverId });
  });

  it('lets a returning parent in with the PIN, rejects a wrong one, and a second device sees the same account', async () => {
    const first = makeService('e2e-returning');
    await first.service.begin('parent');
    await first.service.completePin({ role: 'parent', pin: '246810', create: true });

    const second = makeService('e2e-returning');
    expect(await second.service.begin('parent')).toEqual({ hasPin: true });
    await expect(second.service.completePin({ role: 'parent', pin: '000000', create: false })).rejects.toMatchObject({ reason: 'wrong-pin' });
    await second.service.completePin({ role: 'parent', pin: '246810', create: false });
    await expect(second.service.saveParentDetails({ fullName: 'Same Person', relationship: 'father', language: 'en' })).resolves.toBeDefined();
  });

  it('replaces a forgotten PIN through Google, and only then does the new one work', async () => {
    const { service } = makeService('e2e-forgot');
    await service.begin('parent');
    await service.completePin({ role: 'parent', pin: '111111', create: true });
    const again = makeService('e2e-forgot');
    await again.service.begin('parent');
    await expect(again.service.completePin({ role: 'parent', pin: '222222', create: true })).rejects.toMatchObject({ reason: 'rejected' });
    await again.service.completePin({ role: 'parent', pin: '222222', create: true, viaGoogle: true });
    const third = makeService('e2e-forgot');
    await third.service.begin('parent');
    await expect(third.service.completePin({ role: 'parent', pin: '111111', create: false })).rejects.toMatchObject({ reason: 'wrong-pin' });
    await third.service.completePin({ role: 'parent', pin: '222222', create: false });
  });

  it('locks the PIN after five wrong tries', async () => {
    const { service } = makeService('e2e-lock');
    await service.begin('parent');
    await service.completePin({ role: 'parent', pin: '333333', create: true });
    const other = makeService('e2e-lock');
    await other.service.begin('parent');
    for (let i = 0; i < 5; i++) {
      await expect(other.service.completePin({ role: 'parent', pin: '000000', create: false })).rejects.toMatchObject({ reason: 'wrong-pin' });
    }
    await expect(other.service.completePin({ role: 'parent', pin: '333333', create: false })).rejects.toMatchObject({ reason: 'pin-locked' });
  });

  it('saves and submits a teacher’s profile, and keeps a parent’s data out of reach of the teacher role', async () => {
    const { client, service } = makeService('e2e-teacher');
    await service.begin('teacher');
    await service.completePin({ role: 'teacher', pin: '444444', create: true });
    const draft = { displayName: 'Ravi Kumar', bio: 'ISL teacher', subjects: ['ISL'], classes: [6, 7], mode: 'both' as const, city: 'Delhi', monthlyFeeInr: 2000, experienceYears: 4, availability: [], accepting: true, contactMethod: 'whatsapp' as const, contactValue: '98765 43210' };
    expect(await syncTeacherProfile(service, draft, { submit: true })).toBe(true);
    const reader = await readBack(client, 'e2e-teacher', 'teacher', '444444');
    expect(await reader.get<TeacherView>('/v1/teachers/me')).toMatchObject({ fullName: 'Ravi Kumar', status: 'pending', phone: '9876543210', whatsappOptIn: true, classes: [6, 7], teachingMode: 'both' });
    await expect(reader.get('/v1/students')).rejects.toMatchObject({ status: 403, code: 'forbidden' });
  });

  it('saves an agreed sign-in with no PIN, once, and erases it when asked', async () => {
    const client = createFetchApiClient(URL_ ?? '');
    const google = { id: 'e2e-signin', email: 'e2e-signin@example.com' };
    const idToken = `${google.id}|${google.email}|verified`;
    let record: SignInRecord | undefined;
    const sync = createSignInSync({
      client,
      auth: { current: () => google, idToken: async () => idToken, subscribe: () => () => undefined },
      store: { getSignInRecord: () => record, setSignInRecord: r => { record = r; }, clearSignInRecord: () => { record = undefined; } },
      deviceId: () => 'install-e2e',
      device: () => ({ platform: 'android', appVersion: '0.3.0', osVersion: '36', locale: 'en-IN' }),
      wait: async () => undefined,
    });
    const signIn = () =>
      client.request<{ user: { id: string; email: string; roles: string[]; hasPin: boolean } }>('POST', '/v1/auth/google', { body: { idToken, deviceId: 'reader' } });

    sync.agree('teacher');
    await sync.flush();
    expect(sync.status()).toBe('sent');
    const saved = (await signIn()).user;
    expect(saved).toMatchObject({ email: google.email, roles: ['teacher'], hasPin: false });

    expect(await sync.deleteOnline()).toBe(true);
    expect(sync.status()).toBe('declined');
    const after = (await signIn()).user;
    expect(after.id).not.toBe(saved.id);
    expect(after.roles).toEqual([]);
  });

  it('answers “offline” when the server is not there', async () => {
    const client = createFetchApiClient('http://127.0.0.1:1', 500);
    const service = createAccountService({ client, idToken: async () => 'x|x@example.com|verified', deviceId: () => 'd', device: () => ({ platform: 'android', appVersion: '0', osVersion: '0', locale: 'en-IN' }) });
    await expect(service.begin('parent')).rejects.toMatchObject({ reason: 'offline' });
  });
});
