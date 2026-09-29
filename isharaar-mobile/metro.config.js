/**
 * Metro configuration.
 *
 * Expo's Metro config is required because Expo Modules (expo-image) make debug builds load
 * the `.expo/.virtual-metro-entry` bundle URL, which only Expo's resolver can serve. It
 * extends the React Native defaults; bundling still uses our babel.config.js.
 *
 * @type {import('expo/metro-config').MetroConfig}
 */
const { getDefaultConfig } = require('expo/metro-config');

module.exports = getDefaultConfig(__dirname);
