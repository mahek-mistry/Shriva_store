const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const LUCIDE_CJS_ENTRY = path.resolve(
  __dirname,
  'node_modules/lucide-react-native/dist/cjs/lucide-react-native.js',
);

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    resolveRequest(context, moduleName, platform) {
      if (moduleName === 'lucide-react-native') {
        return {
          filePath: LUCIDE_CJS_ENTRY,
          type: 'sourceFile',
        };
      }
      return context.resolveRequest(context, moduleName, platform);
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
