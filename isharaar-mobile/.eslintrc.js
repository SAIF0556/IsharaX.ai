/**
 * Lint rules for isharaar-mobile.
 *
 * The network ban is our cheapest privacy control (Frontend Tech Doc §4): offline
 * features must not be able to import a network client or call fetch. Only code
 * under src/features/online/** may talk to the network.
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
        ],
        patterns: [{ group: ['@supabase/*', '@powersync/*', '@livekit/*'], message: NETWORK_BAN_MESSAGE }],
      },
    ],
    'no-restricted-globals': [
      'error',
      { name: 'fetch', message: NETWORK_BAN_MESSAGE },
      { name: 'XMLHttpRequest', message: NETWORK_BAN_MESSAGE },
      { name: 'WebSocket', message: NETWORK_BAN_MESSAGE },
    ],
  },
  overrides: [
    {
      files: ['src/features/online/**'],
      rules: { 'no-restricted-imports': 'off', 'no-restricted-globals': 'off' },
    },
    {
      // Chapter pack downloads (Phase 3): the ONE non-online file allowed to use the network.
      // It fetches signed, content-only packs; the installer verifies everything it returns.
      files: ['src/data/packs/httpPackSource.ts'],
      rules: { 'no-restricted-globals': 'off' },
    },
    {
      files: ['**/__tests__/**', '**/*.test.ts', '**/*.test.tsx', 'jest.setup.ts'],
      env: { jest: true },
    },
  ],
};
