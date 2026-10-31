module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|react-native-.*|@shopify/flash-list|expo(nent)?|@expo(nent)?/.*|expo-.*|@noble)/)',
  ],
  testPathIgnorePatterns: ['/node_modules/', '/modules/', '/_support/'],
};
