// Adresse de base de notre API locale.
export const URL_API = "http://localhost:3000";


// 1. Récupérer toutes les tâches (GET).
export async function chargerTaches() {
  try {
    // Envoyer une requête GET et attendre la réponse.
    const reponse = await fetch(URL_API + "/taches");

    // Vérifier si la requête a échoué.
    if (!reponse.ok) {
      throw new Error("Impossible de charger les tâches.");
    }

    // Convertir la réponse JSON en tableau JavaScript.
    const taches = await reponse.json();

    // Retourner la liste des tâches.
    return taches;

  } catch (error) {
    // Afficher l'erreur dans la console.
    console.error("Erreur de chargement :", error.message);

    // Transmettre l'erreur au composant appelant.
    throw error;
  }
}


// 2. Récupérer une tâche par son identifiant (GET).
export async function chargerTache(id) {
  try {
    // Envoyer une requête GET avec l'identifiant.
    const reponse = await fetch(URL_API + "/taches/" + id);

    // Retourner null si la tâche n'existe pas.
    if (reponse.status === 404) {
      return null;
    }

    // Vérifier les autres erreurs HTTP.
    if (!reponse.ok) {
      throw new Error("Impossible de charger la tâche.");
    }

    // Convertir la réponse JSON en objet JavaScript.
    const tache = await reponse.json();

    // Retourner la tâche récupérée.
    return tache;

  } catch (error) {
    // Afficher l'erreur dans la console.
    console.error("Erreur de récupération :", error.message);

    // Transmettre l'erreur au composant appelant.
    throw error;
  }
}


// 3. Ajouter une nouvelle tâche (POST).
export async function creerTache(tache) {
  try {
    // Envoyer les données de la tâche à l'API.
    const reponse = await fetch(URL_API + "/taches", {

      // Préciser la méthode HTTP.
      method: "POST",

      // Indiquer le format des données envoyées.
      headers: {
        "Content-Type": "application/json",
      },

      // Convertir l'objet JavaScript en chaîne JSON.
      body: JSON.stringify(tache),
    });

    // Vérifier si l'enregistrement a échoué.
    if (!reponse.ok) {
      throw new Error("Impossible d'enregistrer la tâche.");
    }

    // Récupérer la tâche enregistrée par le serveur.
    const nouvelleTache = await reponse.json();

    // Retourner la nouvelle tâche avec son identifiant.
    return nouvelleTache;

  } catch (error) {
    // Afficher l'erreur dans la console.
    console.error("Erreur d'enregistrement :", error.message);

    // Transmettre l'erreur au composant appelant.
    throw error;
  }
}