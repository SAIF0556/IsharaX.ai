import { Platform } from 'react-native';
import { APP_VERSION } from '@/app/version';
import { settings } from '@/data/kv/settings';
import { googleAuth } from '@/features/auth';
import { createFetchApiClient } from '@/features/online/account/apiClient';
import { createAccountService, type AccountService } from '@/features/online/account/accountService';
import { ACCOUNT_API_BASE_URL } from '@/features/online/account/config';
import { randomHex } from '@/lib/secure';

export { ACCOUNT_API_CONFIGURED } from '@/features/online/account/config';
export { AccountError, type AccountRole, type AccountService, type FailureReason } from '@/features/online/account/accountService';

function deviceId(): string {
  let id = settings.getDeviceId();
  if (!id) {
    id = randomHex(16);
    settings.setDeviceId(id);
  }
  return id;
}

let instance: AccountService | undefined;

/** The app-wide account service. Built on first use, so an app that never turns the server on never builds it. */
export function account(): AccountService {
  instance ??= createAccountService({
    client: createFetchApiClient(ACCOUNT_API_BASE_URL),
    idToken: () => googleAuth().idToken(),
    deviceId,
    device: () => ({
      platform: Platform.OS === 'ios' ? 'ios' : Platform.OS === 'android' ? 'android' : 'web',
      appVersion: APP_VERSION,
      osVersion: String(Platform.Version),
      locale: settings.getLanguage() === 'hi' ? 'hi-IN' : 'en-IN',
    }),
  });
  return instance;
}
