import { apiEndPoint } from "./apiUrl";
import { FIREBASE_ACTIVE, firebaseMessaging } from "../utils/pushConfig";

/**
 * Enregistre le token FCM de l'appareil auprès du backend, pour recevoir
 * les notifications push (incident pris en compte / résolu). JWT requis
 * (citoyen ou agent de terrain, l'endpoint n'est pas spécifique à un rôle
 * — d'où le token passé explicitement plutôt que lu ici). POST et PUT
 * font strictement la même chose côté backend.
 */
export async function registerFcmToken(fcmToken, token) {
  try {
    if (!token) {
      return { ok: false, error: { message: "Session expirée. Veuillez vous reconnecter." } };
    }

    const response = await fetch(`${apiEndPoint}/users/fcm-token/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ fcm_token: fcmToken }),
    });

    const resultData = await response.json();

    if (response.ok) {
      return { ok: true, data: resultData };
    } else {
      return { ok: false, error: resultData };
    }
  } catch (error) {
    return { ok: false, error: { message: "Impossible de contacter le serveur. Vérifiez votre connexion." } };
  }
}

/**
 * À la déconnexion : demande au serveur de ne plus envoyer les alertes de ce
 * compte sur ce téléphone (sinon un téléphone prêté ou partagé continuerait
 * de les recevoir). Le jeton du téléphone est joint quand il est connu, pour
 * ne pas couper les alertes d'un autre téléphone où le compte est connecté.
 * Ne bloque jamais la déconnexion : toute erreur est ignorée.
 */
export async function unregisterFcmToken(token) {
  if (!token) return;
  try {
    let fcmToken = null;
    if (FIREBASE_ACTIVE) {
      const { getMessaging, getToken } = firebaseMessaging;
      fcmToken = await getToken(getMessaging()).catch(() => null);
    }
    await fetch(`${apiEndPoint}/users/fcm-token/`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(fcmToken ? { fcm_token: fcmToken } : {}),
    });
  } catch (_error) {
    // Hors connexion : tant pis, le prochain compte connecté reprendra le téléphone.
  }
}
