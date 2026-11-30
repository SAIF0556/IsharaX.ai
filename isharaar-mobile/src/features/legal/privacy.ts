import { Linking } from 'react-native';
import { errorField, log } from '@/lib/logger';

/**
 * The public Privacy Policy page. Google Play requires the app to link to it from inside the app, and the same
 * address is entered in Play Console. If the page moves, change it here and in Play Console.
 */
export const PRIVACY_POLICY_URL = 'https://saif-in-the-showcase.lovable.app/isharaAR/privacy';

/** Opens the policy in the phone's browser. A failure (no browser) is logged and otherwise ignored. */
export function openPrivacyPolicy(): void {
  Linking.openURL(PRIVACY_POLICY_URL).catch(error => log.warn('privacy.open_failed', { error: errorField(error) }));
}
