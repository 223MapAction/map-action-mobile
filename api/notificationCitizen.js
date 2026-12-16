import { apiEndPoint } from "./apiUrl";

/**
 * Une notification est-elle lue ? Le serveur renvoie le champ `read` (et
 * `is_read`, sa copie pour les anciennes versions de l'app). Lire `is_read`
 * seul laissait la pastille de la cloche allumée pour toujours.
 */
export function estLue(notification) {
  return Boolean(notification?.read ?? notification?.is_read);
}

/** Nombre de non lues : `unread_count` du serveur (toutes les pages), sinon la page reçue. */
export function compterNonLues(data) {
  if (data && typeof data.unread_count === 'number') return data.unread_count;
  const list = Array.isArray(data) ? data : (data?.results || []);
  return list.filter((n) => !estLue(n)).length;
}

/**
 * Récupère les notifications de l'utilisateur authentifié. Le token est
 * passé explicitement (citoyen ou agent, cf. hooks/usePushNotifications.js
 * getActiveAccessToken) plutôt que lu ici — l'endpoint n'est pas garanti
 * spécifique à un rôle.
 */
export async function fetchNotifications(token) {
  try {
    if (!token) {
      throw new Error("No authentication token found");
    }

    const response = await fetch(`${apiEndPoint}/notifications/`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Notification fetch failed with status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

/**
 * Marque une notification comme lue (PATCH /notifications/<id>/, champ `read`).
 * Best-effort, ne bloque jamais l'UI (voir notificationsCitizenScrenn.js, mise
 * à jour locale optimiste indépendante du résultat de cet appel).
 */
export async function markNotificationAsRead(id, token) {
  try {
    if (!token) {
      return { ok: false, error: { message: "No authentication token found" } };
    }

    const response = await fetch(`${apiEndPoint}/notifications/${id}/`, {
      method: "PATCH",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ read: true }),
    });

    if (!response.ok) {
      return { ok: false, error: { status: response.status } };
    }

    return { ok: true, data: await response.json() };
  } catch (error) {
    return { ok: false, error };
  }
}

export default {
  fetchNotifications,
  markNotificationAsRead,
};