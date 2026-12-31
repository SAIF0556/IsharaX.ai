import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { createHarness, googleToken } from './support/harness.ts';

const h = await createHarness();
const CLI = fileURLToPath(new URL('../src/db/delete-account-cli.ts', import.meta.url));

/** Runs the command the way an operator does, with `typed` as the answer to its question. */
function run(args: string[], typed = ''): Promise<{ code: number | null; output: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [CLI, ...args], {
      env: { ...process.env, DATABASE_URL: (h.pool.options as { connectionString: string }).connectionString },
    });
    let output = '';
    child.stdout.on('data', chunk => (output += chunk));
    child.stderr.on('data', chunk => (output += chunk));
    child.on('error', reject);
    child.on('close', code => resolve({ code, output }));
    child.stdin.end(`${typed}\n`);
  });
}
const add = (sub: string, email: string) =>
  h.call('POST', '/v1/sign-ins', { body: { idToken: googleToken(sub, email), deviceId: sub, role: 'parent', noticeVersion: 'sign-in-v1' } });
const exists = async (sub: string) => (await h.pool.query('select 1 from users where google_sub = $1', [sub])).rowCount === 1;

describe('npm run delete-account', () => {
  it('deletes the account once the email is typed again', async () => {
    await add('cli-1', 'one@example.com');
    const { code, output } = await run(['ONE@example.com'], 'one@example.com');
    expect([code, output]).toEqual([0, expect.stringContaining('Deleted')]);
    expect(await exists('cli-1')).toBe(false);
  });

  it('deletes nothing when the typed email is different', async () => {
    await add('cli-2', 'two@example.com');
    const { code, output } = await run(['two@example.com'], 'yes');
    expect([code, output]).toEqual([1, expect.stringContaining('Nothing was deleted')]);
    expect(await exists('cli-2')).toBe(true);
  });

  it('stops when no account, or more than one, has that email', async () => {
    const none = await run(['nobody@example.com'], 'nobody@example.com');
    expect([none.code, none.output]).toEqual([1, expect.stringContaining('No account')]);
    await add('cli-3', 'same@example.com');
    await add('cli-4', 'same@example.com');
    const two = await run(['same@example.com'], 'same@example.com');
    expect([two.code, two.output]).toEqual([1, expect.stringContaining('More than one account')]);
    expect(await exists('cli-3')).toBe(true);
  });

  it('explains itself when no email is given', async () => {
    const { code, output } = await run([]);
    expect([code, output]).toEqual([1, expect.stringContaining('Usage:')]);
  });
});
