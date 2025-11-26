const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

module.exports = mergeConfig(defaultConfig, {
  resolver: {
    sourceExts: [...defaultConfig.resolver.sourceExts, 'cjs', 'ts', 'tsx'], // Ensure TS/TSX files are handled
    extraNodeModules: {
      'react-dom': require.resolve('react-native'), // Redirect react-dom to react-native
    },
  },
});
