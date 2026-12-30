/// <reference types="node" />
/* Global Jest setup: deterministic stand-ins for native modules. */

jest.mock('@/native/NativeIsharaSecure', () => {
  const crypto = require('crypto');
  return {
    __esModule: true,
    default: {
      getDbKey: jest.fn(async () => `x'${'ab'.repeat(32)}'`),
      resetDbKey: jest.fn(async () => {}),
      hashPin: jest.fn(async (pin: string, saltHex: string, iterations: number) =>
        crypto.pbkdf2Sync(pin, Buffer.from(saltHex, 'hex'), iterations, 32, 'sha256').toString('hex'),
      ),
      randomHex: jest.fn((bytes: number) => crypto.randomBytes(bytes).toString('hex')),
      getDeviceProfile: jest.fn(() => ({
        totalRamBytes: 3 * 1024 ** 3,
        isLowRamDevice: false,
        sdkInt: 34,
        maxHardwareDecoders: 4,
      })),
      getThermalStatus: jest.fn(() => 0),
      getBuildEnv: jest.fn(() => 'dev'),
      getBuildNumber: jest.fn(() => 1),
      isOnline: jest.fn(() => true),
      setLandscapeAllowed: jest.fn(),
    },
  };
});

jest.mock('@/native/NativeIsharaFocus', () => ({
  __esModule: true,
  default: {
    startPinning: jest.fn(),
    stopPinning: jest.fn(),
    getPinState: jest.fn(() => 'pinned'),
    isDeviceSecure: jest.fn(() => true),
    isScreenOn: jest.fn(() => true),
    isInCall: jest.fn(() => false),
    confirmDeviceCredential: jest.fn(async () => true),
    delay: jest.fn((ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))),
  },
}));

// Google sign-in is native-only; screens and the auth module import it, so tests get an inert stand-in.
jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: { configure: jest.fn(), signIn: jest.fn(), signInSilently: jest.fn(), signOut: jest.fn() },
  isErrorWithCode: (error: unknown) => typeof error === 'object' && error !== null && 'code' in error,
  statusCodes: { SIGN_IN_CANCELLED: 'SIGN_IN_CANCELLED', SIGN_IN_REQUIRED: 'SIGN_IN_REQUIRED', IN_PROGRESS: 'IN_PROGRESS', PLAY_SERVICES_NOT_AVAILABLE: 'PLAY_SERVICES_NOT_AVAILABLE' },
}));

jest.mock('expo-keep-awake', () => ({ useKeepAwake: jest.fn() }));

jest.mock('react-native-haptic-feedback', () => ({
  __esModule: true,
  default: { triggerPattern: jest.fn(), trigger: jest.fn() },
}));

jest.mock('react-native-worklets', () => require('react-native-worklets/lib/module/mock'));
jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

// Nitro HybridObjects are native-only. MMKV v4 mocks itself under Jest but still imports
// Nitro at module load, so a minimal stub is enough.
jest.mock('react-native-nitro-modules', () => ({
  NitroModules: {
    createHybridObject: jest.fn(() => {
      throw new Error('Nitro HybridObjects are not available in Jest');
    }),
    box: (value: unknown) => ({ unbox: () => value }),
    isHybridObject: () => false,
  },
  callback: (fn: unknown) => fn,
}));
