module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['module-resolver', { root: ['.'], alias: { '@': './src' } }],
    // Must stay last: compiles 'worklet' functions for Reanimated and the camera frame thread.
    'react-native-worklets/plugin',
  ],
};
