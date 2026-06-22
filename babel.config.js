module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
    ],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            // @ds/* subpaths first (more specific, must come before bare @ds)
            '^@ds/(.+)': './ds-src/\\1',
            // bare @ds → local copy inside project root, no cross-root issues
            '@ds': './ds-src',
            '@': '.',
          },
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
