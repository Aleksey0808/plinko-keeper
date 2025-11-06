
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { getDefaultConfig: getExpoConfig } = require('@expo/metro-config');

const defaultConfig = getExpoConfig(__dirname);

module.exports = mergeConfig(getDefaultConfig(__dirname), defaultConfig);
