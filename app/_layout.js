import { ClerkProvider } from "@clerk/clerk-expo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from '@react-native-community/netinfo';
import * as Linking from "expo-linking";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { OfflineManager } from '../api/offlineManager';
import { OfflineManagerAgent } from '../api/OfflineManagerAgent';
import ErrorBoundary from '../Composants/ErrorBoundary';
import { registerPushToken, usePushNotificationListeners } from '../hooks/usePushNotifications';
import { CLERK_ACTIVE, CLERK_PUBLISHABLE_KEY } from "../utils/clerkConfig";

const tokenCache = {
  async getToken(key) {
    try { return await AsyncStorage.getItem(key); } catch { return null; }
  },
  async saveToken(key, value) {
    try { return await AsyncStorage.setItem(key, value); } catch { return; }
  },
};

export default function RootLayout() {
  const router = useRouter();

  usePushNotificationListeners();

  // Ré-enregistre le token FCM au démarrage si une session existe déjà
  // (citoyen ou agent, relance de l'app) — après une connexion réussie,
  // l'enregistrement se fait directement depuis l'écran de login (voir
  // CodeConfirmation.js, services/googleAuth.js et AuthAgentTerrain.js).
  useEffect(() => {
    registerPushToken();
  }, []);

  useEffect(() => {
    const handleDeepLink = (event) => {
    
    };

    const subscription = Linking.addEventListener("url", handleDeepLink);

    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url });
    });

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected && state.isInternetReachable) {
        OfflineManager.syncPendingIncidents();
        OfflineManagerAgent.syncPendingIncidents();
      }
    });
    return () => unsubscribe();
  }, []);

  const pile = (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="SignalerIncidentScreen" options={{ presentation: 'modal', gestureEnabled: true }} />
      <Stack.Screen name="(tabs)/scan" options={{ title: 'Scanner un incident' }} />
    </Stack>
  );

  // Sans clé Clerk, l'application démarre quand même : seule la connexion
  // Google est indisponible (voir utils/clerkConfig.js).
  return (
    <ErrorBoundary>
      {CLERK_ACTIVE ? (
        <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY} tokenCache={tokenCache}>
          {pile}
        </ClerkProvider>
      ) : (
        pile
      )}
    </ErrorBoundary>
  );
}
