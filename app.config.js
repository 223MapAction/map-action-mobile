// Configuration Expo : reprend app.json et retire Firebase quand
// EXPO_PUBLIC_FIREBASE_ENABLED=false (voir utils/pushConfig.js).
// Par défaut, Firebase reste actif : rien ne change pour les builds actuels.

const PLUGINS_FIREBASE = ['@react-native-firebase/app', '@react-native-firebase/messaging'];

const nomDuPlugin = (plugin) => (Array.isArray(plugin) ? plugin[0] : plugin);

module.exports = ({ config }) => {
  if (process.env.EXPO_PUBLIC_FIREBASE_ENABLED !== 'false') {
    return config;
  }

  const { googleServicesFile: _ios, ...ios } = config.ios || {};
  const { googleServicesFile: _android, ...android } = config.android || {};

  return {
    ...config,
    ios,
    android,
    plugins: (config.plugins || []).filter((plugin) => !PLUGINS_FIREBASE.includes(nomDuPlugin(plugin))),
  };
};
