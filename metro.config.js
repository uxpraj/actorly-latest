const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const projectRoot   = __dirname;
const workspaceRoot = path.resolve(projectRoot, '..');

const config = getDefaultConfig(projectRoot);

// Watch the workspace so Metro can watch DS changes (hot reload).
// DS source is also copied to ds-src/ inside projectRoot for resolution.
config.watchFolders = [workspaceRoot];

config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  // DS components (in ds-src/) need packages that live in actor-app-ds/node_modules.
  // Singletons (react, react-native, etc.) are re-routed to actorly/node_modules
  // via the resolveRequest hook below to avoid duplicate instances.
  path.resolve(workspaceRoot, 'actor-app-ds', 'node_modules'),
];

// Prevent duplicate singleton instances when DS components (in ds-src/)
// import packages like react, react-native, nativewind etc. Re-route those
// imports to always resolve from the app's own node_modules.
const SINGLETONS = new Set([
  'react',
  'react-native',
  'react-native-css-interop',
  'nativewind',
  'react-native-reanimated',
  'react-native-gesture-handler',
  'react-native-safe-area-context',
  'react-native-svg',
]);

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const base = moduleName.startsWith('@')
    ? moduleName.split('/').slice(0, 2).join('/')
    : moduleName.split('/')[0];

  if (SINGLETONS.has(base)) {
    return context.resolveRequest(
      { ...context, originModulePath: path.join(projectRoot, 'package.json') },
      moduleName,
      platform,
    );
  }

  return context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: './global.css' });
