/// <reference types="node" />
/**
 * Project guardrails that should fail CI loudly rather than be caught in review.
 */
import { readFileSync } from 'fs';
import { join } from 'path';
import { ESLint } from 'eslint';
import { APP_VERSION } from '@/app/version';
import en from '@/i18n/en.json';
import hi from '@/i18n/hi.json';

const root = join(__dirname, '..', '..');

function keys(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === 'object' && v !== null ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
}

describe('i18n (FE-1.4)', () => {
  it('Hindi and English have exactly the same keys', () => {
    expect(keys(hi).sort()).toEqual(keys(en).sort());
  });

  it('never uses "hearing impaired" or "deaf and mute" in user-facing text', () => {
    const all = JSON.stringify([en, hi]).toLowerCase();
    expect(all).not.toMatch(/hearing[- ]impaired|deaf[- ](and[- ])?mute|मूक[- ]बधिर/);
  });

  it('has no empty strings', () => {
    for (const bundle of [en, hi]) {
      const values = JSON.stringify(bundle).match(/"[^"]*":""/g);
      expect(values).toBeNull();
    }
  });
});

describe('network ban for offline features (Frontend Tech Doc §4)', () => {
  const eslint = new ESLint({ cwd: root });

  async function errorsFor(filePath: string, code: string): Promise<string[]> {
    const [result] = await eslint.lintText(code, { filePath: join(root, filePath) });
    return (result?.messages ?? []).filter(m => m.severity === 2).map(m => m.ruleId ?? '');
  }

  it('rejects fetch in an offline feature', async () => {
    expect(await errorsFor('src/features/scanner/leak.ts', 'export const x = fetch("https://example.com");\n')).toContain(
      'no-restricted-globals',
    );
  });

  it('rejects network client imports in an offline feature', async () => {
    const code = "import { createClient } from '@supabase/supabase-js';\nexport const c = createClient;\n";
    expect(await errorsFor('src/features/journal/leak.ts', code)).toContain('no-restricted-imports');
  });

  it('allows the network only in the pack host client outside features/online', async () => {
    const code = 'export const x = fetch("https://example.com");\n';
    expect(await errorsFor('src/data/packs/httpPackSource.ts', code)).toEqual([]);
    expect(await errorsFor('src/data/packs/installer.ts', code)).toContain('no-restricted-globals');
    expect(await errorsFor('src/features/packs/PacksScreen.tsx', code)).toContain('no-restricted-globals');
  });

  it('allows the network inside features/online', async () => {
    expect(await errorsFor('src/features/online/api.ts', 'export const x = fetch("https://example.com");\n')).toEqual([]);
  });

  it('rejects File.downloadFileAsync and Sentry/Google Sign-In outside allowlisted files', async () => {
    expect(await errorsFor('src/features/scanner/leak.ts', 'export const d = File.downloadFileAsync("https://x", f);\n')).toContain(
      'no-restricted-properties',
    );
    expect(await errorsFor('src/features/scanner/leak.ts', "export const s = require('@sentry/react-native');\n")).toContain(
      'no-restricted-syntax',
    );
    expect(
      await errorsFor('src/features/scanner/leak.ts', "import { GoogleSignin } from '@react-native-google-signin/google-signin';\nexport const g = GoogleSignin;\n"),
    ).toContain('no-restricted-imports');

    expect(await errorsFor('src/features/library/libraryCache.ts', 'export const d = File.downloadFileAsync("https://x", f);\n')).toEqual([]);
    expect(await errorsFor('src/features/books/ncertStore.ts', 'export const d = File.downloadFileAsync("https://x", f);\n')).toEqual([]);
    expect(await errorsFor('src/lib/crash/index.ts', "export const s = require('@sentry/react-native');\n")).toEqual([]);
    expect(
      await errorsFor('src/features/auth/nativeProvider.ts', "import { GoogleSignin } from '@react-native-google-signin/google-signin';\nexport const g = GoogleSignin;\n"),
    ).toEqual([]);
  });
});

describe('release config', () => {
  it('APP_VERSION matches package.json and the Android versionName', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    const gradle = readFileSync(join(root, 'android/app/build.gradle'), 'utf8');
    expect(pkg.version).toBe(APP_VERSION);
    expect(gradle).toContain(`versionName "${APP_VERSION}"`);
  });

  it('targets API 36 with minSdk 26 and NDK r28+ (Play requirements)', () => {
    const gradle = readFileSync(join(root, 'android/build.gradle'), 'utf8');
    expect(gradle).toMatch(/targetSdkVersion = 36/);
    expect(gradle).toMatch(/minSdkVersion = 26/);
    const ndkMajor = Number(/ndkVersion = "(\d+)\./.exec(gradle)?.[1]);
    expect(ndkMajor).toBeGreaterThanOrEqual(28);
  });

  it('requests INTERNET (for the Signs Library streaming) but never allows plain-HTTP traffic in release', () => {
    const manifest = readFileSync(join(root, 'android/app/src/main/AndroidManifest.xml'), 'utf8');
    const requests = manifest.match(/<uses-permission[^>]*android\.permission\.INTERNET[^>]*>/g) ?? [];
    expect(requests).toHaveLength(1);
    expect(requests[0]).not.toContain('tools:node="remove"');
    // The debug manifest may allow cleartext for Metro; the main manifest takes it from the
    // build type placeholder, so a release build is HTTPS only.
    expect(manifest).toContain('android:usesCleartextTraffic="${usesCleartextTraffic}"');
    expect(manifest).not.toMatch(/usesCleartextTraffic="true"/);
  });

  it('can tell whether there is internet, keeps the portrait lock and opts in to predictive back', () => {
    const manifest = readFileSync(join(root, 'android/app/src/main/AndroidManifest.xml'), 'utf8');
    expect(manifest).toMatch(/<uses-permission[^>]*android\.permission\.ACCESS_NETWORK_STATE[^>]*\/>/);
    // Landscape is only switched on at run time, for a full-screen sign (useLandscapeWhile).
    expect(manifest).toContain('android:screenOrientation="portrait"');
    expect(manifest).toContain('android:enableOnBackInvokedCallback="true"');
  });

  it('does not request exact alarms; reminders are inexact (FE-2.6)', () => {
    const manifest = readFileSync(join(root, 'android/app/src/main/AndroidManifest.xml'), 'utf8');
    const requests = manifest.match(/<uses-permission[^>]*SCHEDULE_EXACT_ALARM[^>]*>/g) ?? [];
    expect(requests.every(tag => tag.includes('tools:node="remove"'))).toBe(true);
  });

  it('pins every dependency exactly', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    const floating = Object.entries<string>(pkg.dependencies).filter(([, v]) => /^[\^~]/.test(v));
    expect(floating).toEqual([]);
  });

  it('keeps mobile CI workflow at the repository root targeting isharaar-mobile', () => {
    const ci = readFileSync(join(root, '..', '.github', 'workflows', 'mobile-ci.yml'), 'utf8');
    expect(ci).toContain('working-directory: isharaar-mobile');
    expect(ci).toContain('npm run test:scripts');
  });
});
