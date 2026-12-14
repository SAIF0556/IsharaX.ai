/**
 * Lint rules for isharaar-mobile.
 *
 * The network ban is our cheapest privacy control (Frontend Tech Doc §4): offline
 * features must not be able to import a network client or call fetch. Only code
 * under src/features/online/** may talk to the network, plus the explicit allowlisted
 * exceptions below:
 *   - src/data/packs/httpPackSource.ts (signed content-pack downloads)
 *   - src/features/library/libraryCache.ts (Signs Library video downloads)
 *   - src/features/books/ncertStore.ts (NCERT PDF downloads)
 *   - src/lib/crash/index.ts (opt-in Sentry crash reports)
 *   - src/features/auth/nativeProvider.ts (Google Sign-In)
 */
const NETWORK_BAN_MESSAGE =
  'Network access is only allowed in src/features/online/**. Offline features must work in airplane mode.';

module.exports = {
  root: true,
  extends: ['@react-native', 'plugin:react-native-a11y/basic'],
  plugins: ['react-native-a11y'],
  ignorePatterns: ['node_modules/', 'android/', 'modules/*/nitrogen/', 'modules/*/lib/', 'coverage/'],
  rules: {
    '@typescript-eslint/no-explicit-any': 'error',
    // Every control already has a bilingual label plus a visible icon/word. A mandatory hint
    // on every element makes TalkBack repeat itself; add hints only where the result of an
    // action is not obvious from its label.
    'react-native-a11y/has-accessibility-hint': 'off',
    'react-native/no-inline-styles': 'warn',
    'no-restricted-imports': [
      'error',
      {
        paths: [
          { name: 'axios', message: NETWORK_BAN_MESSAGE },
          { name: '@react-native-community/netinfo', message: NETWORK_BAN_MESSAGE },
          { name: '@sentry/react-native', message: NETWORK_BAN_MESSAGE },
          {
            name: 'expo-file-system/legacy',
            importNames: ['downloadAsync', 'createDownloadResumable'],
            message: NETWORK_BAN_MESSAGE,
          },
        ],
        patterns: [
          {
            group: ['@supabase/*', '@powersync/*', '@livekit/*', '@react-native-google-signin/*'],
            message: NETWORK_BAN_MESSAGE,
          },
        ],
      },
    ],
    'no-restricted-globals': [
      'error',
      { name: 'fetch', message: NETWORK_BAN_MESSAGE },
      { name: 'XMLHttpRequest', message: NETWORK_BAN_MESSAGE },
      { name: 'WebSocket', message: NETWORK_BAN_MESSAGE },
    ],
    'no-restricted-properties': [
      'error',
      { object: 'File', property: 'downloadFileAsync', message: NETWORK_BAN_MESSAGE },
      { object: 'File', property: 'createDownloadTask', message: NETWORK_BAN_MESSAGE },
    ],
    'no-restricted-syntax': [
      'error',
      {
        selector: "CallExpression[callee.name='require'][arguments.0.value=/^@sentry\\//]",
        message: NETWORK_BAN_MESSAGE,
      },
    ],
  },
  overrides: [
    {
      files: ['src/features/online/**'],
      rules: {
        'no-restricted-imports': 'off',
        'no-restricted-globals': 'off',
        'no-restricted-properties': 'off',
        'no-restricted-syntax': 'off',
      },
    },
    {
      // Chapter pack downloads (Phase 3): fetches signed, content-only packs; installer verifies all bytes.
      files: ['src/data/packs/httpPackSource.ts'],
      rules: { 'no-restricted-globals': 'off', 'no-restricted-properties': 'off' },
    },
    {
      // Signs Library offline cache / warming (Drive MP4 downloads).
      files: ['src/features/library/libraryCache.ts'],
      rules: { 'no-restricted-properties': 'off' },
    },
    {
      // NCERT textbook PDF downloads (user-initiated).
      files: ['src/features/books/ncertStore.ts'],
      rules: { 'no-restricted-properties': 'off' },
    },
    {
      // Opt-in Sentry crash reporting (never loaded unless parent enabled it and DSN is set).
      files: ['src/lib/crash/index.ts'],
      rules: { 'no-restricted-imports': 'off', 'no-restricted-syntax': 'off' },
    },
    {
      // Native Google Sign-In wrapper used only by explicit auth flows.
      files: ['src/features/auth/nativeProvider.ts'],
      rules: { 'no-restricted-imports': 'off' },
    },
    {
      files: ['**/__tests__/**', '**/*.test.ts', '**/*.test.tsx', 'jest.setup.ts'],
      env: { jest: true },
    },
  ],
};
