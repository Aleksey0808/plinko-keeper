// metro.config.js
const { getDefaultConfig } = require('@expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

config.resolver.assetExts = [
  ...config.resolver.assetExts,
  'cjs',
];

config.watchFolders = [
  path.resolve(__dirname, 'node_modules'),
];

module.exports = config;
