import { FIREBASE_ACTIVE, firebaseMessaging } from './utils/pushConfig';

// Doit être enregistré ici, hors de l'arbre React, avant que expo-router
// n'enregistre le composant racine — sinon les notifications reçues alors
// que l'app est tuée/en arrière-plan ne sont pas traitées côté natif.
// Seulement si Firebase est configuré (utils/pushConfig.js).
if (FIREBASE_ACTIVE) {
  const { getMessaging, setBackgroundMessageHandler } = firebaseMessaging;
  setBackgroundMessageHandler(getMessaging(), async () => {});
}

require('expo-router/entry');
