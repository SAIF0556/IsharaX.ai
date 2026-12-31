import { Platform } from 'react-native';
import { APP_VERSION } from '@/app/version';
import { settings } from '@/data/kv/settings';
import { googleAuth } from '@/features/auth';
import { createFetchApiClient } from '@/features/online/account/apiClient';
import { createAccountService, type AccountService, type DeviceInfo } from '@/features/online/account/accountService';
import { ACCOUNT_API_BASE_URL } from '@/features/online/account/config';
import { createSignInSync, SIGN_IN_TIMEOUT_MS, type SignInSync } from '@/features/online/account/signInSync';
import { randomHex } from '@/lib/secure';

export { ACCOUNT_API_CONFIGURED, SIGN_IN_SYNC_CONFIGURED } from '@/features/online/account/config';
export { AccountError, type AccountRole, type AccountService, type FailureReason } from '@/features/online/account/accountService';

function deviceId(): string {
  let id = settings.getDeviceId();
  if (!id) {
    id = randomHex(16);
    settings.setDeviceId(id);
  }
  return id;
}

function device(): DeviceInfo {
  return {
    platform: Platform.OS === 'ios' ? 'ios' : Platform.OS === 'android' ? 'android' : 'web',
    appVersion: APP_VERSION,
    osVersion: String(Platform.Version),
    locale: settings.getLanguage() === 'hi' ? 'hi-IN' : 'en-IN',
  };
}

let instance: AccountService | undefined;

/** The app-wide account service. Built on first use, so an app that never turns the server on never builds it. */
export function account(): AccountService {
  instance ??= createAccountService({
    client: createFetchApiClient(ACCOUNT_API_BASE_URL),
    idToken: () => googleAuth().idToken(),
    deviceId,
    device,
  });
  return instance;
}

let sync: SignInSync | undefined;

/** Saves an adult's agreed sign-in in the background. Only used when `SIGN_IN_SYNC_CONFIGURED` is true. */
export function signInSync(): SignInSync {
  sync ??= createSignInSync({
    client: createFetchApiClient(ACCOUNT_API_BASE_URL, SIGN_IN_TIMEOUT_MS),
    auth: googleAuth(),
    store: settings,
    deviceId,
    device,
  });
  return sync;
}
