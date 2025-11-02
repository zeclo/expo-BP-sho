module.exports = function (api) {
  api.cache(true);
  return {
    // Use Expo preset and add NativeWind as a preset
    presets: ['babel-preset-expo', 'nativewind/babel'],
    // Keep Reanimated plugin last when used
    plugins: ['react-native-reanimated/plugin'],
  };
};

