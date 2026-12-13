// Les notifications push passent par Firebase Cloud Messaging (FCM). Firebase
// est facultatif : avec EXPO_PUBLIC_FIREBASE_ENABLED=false, l'application est
// construite sans Firebase (voir app.config.js) et fonctionne normalement.
// Les notifications restent alors consultables dans l'écran « Notifications »,
// qui lit l'API Map Action ; seuls les push sur le téléphone sont absents.
//
// Par défaut (variable absente), Firebase est actif : comportement inchangé.
export const FIREBASE_ACTIVE = process.env.EXPO_PUBLIC_FIREBASE_ENABLED !== 'false';

// Module Firebase Messaging, chargé seulement si Firebase est actif : sans le
// module natif, l'appeler lèverait une erreur.
export const firebaseMessaging = FIREBASE_ACTIVE
  ? require('@react-native-firebase/messaging')
  : null;
