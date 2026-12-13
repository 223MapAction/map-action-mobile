import { useAuth } from "@clerk/clerk-expo";

// Clerk ne sert qu'à la connexion avec un compte Google. La connexion par
// téléphone (code à usage unique), le mode sans compte et l'espace agent
// passent par l'API Map Action et n'en dépendent pas.
//
// Sans EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY, l'application démarre donc quand
// même : elle n'installe pas de ClerkProvider et masque le bouton Google.
export const CLERK_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
export const CLERK_ACTIVE = Boolean(CLERK_PUBLISHABLE_KEY);

// Les hooks Clerk lèvent une erreur hors d'un ClerkProvider. CLERK_ACTIVE est
// fixé à la construction de l'application et ne change jamais pendant son
// exécution : choisir le hook une fois pour toutes garde un ordre d'appel des
// hooks stable d'un rendu à l'autre.
const useSignOutAvecClerk = () => useAuth().signOut;
const useSignOutSansClerk = () => null;

/** Fonction de déconnexion Clerk, ou null si Clerk n'est pas configuré. */
export const useClerkSignOut = CLERK_ACTIVE ? useSignOutAvecClerk : useSignOutSansClerk;
