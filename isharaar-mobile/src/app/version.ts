import { getBuildNumber } from '@/lib/secure';

/** Must match package.json "version" and android versionName (checked by a unit test). */
export const APP_VERSION = '0.1.0';

/**
 * Decides when starter.db is copied again from the app's assets. It includes the Android
 * versionCode, which goes up with every Play upload, so new starter content reaches phones
 * even when versionName stays the same.
 */
export function contentInstallKey(): string {
  return `${APP_VERSION}+${getBuildNumber()}`;
}
