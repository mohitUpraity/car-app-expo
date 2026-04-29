module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // react-native-worklets/plugin is bundled inside react-native-reanimated/plugin v4
    // Do NOT list both — it causes a duplicate plugin error
    plugins: ['react-native-reanimated/plugin'],
  };
};
