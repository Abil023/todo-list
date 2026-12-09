// Ce fichier regroupe les fonctions qui communiquent avec notre serveur local (json-server).
// Pour que ces fonctions marchent, lancez d'abord : npm run server

const URL_API = 'http://localhost:3001/taches';

// 1. Récupérer toutes les tâches (requête GET)
export async function recupererTaches() {
  const reponse = await fetch(URL_API);

  if (!reponse.ok) {
    throw new Error('Impossible de charger les tâches.');
  }

  const donnees = await reponse.json();
  return donnees;
}

// 2. Récupérer une seule tâche grâce à son id (requête GET)
export async function recupererTacheParId(id) {
  const reponse = await fetch(`${URL_API}/${id}`);

  if (!reponse.ok) {
    throw new Error('Tâche introuvable.');
  }

  const donnees = await reponse.json();
  return donnees;
}

// 3. Ajouter une nouvelle tâche dans db.json (requête POST)
// Exemple d'objet attendu : { titre: "Mon titre", description: "Ma description", terminee: false }
export async function creerTache(nouvelleTache) {
  const reponse = await fetch(URL_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(nouvelleTache),
  });

  if (!reponse.ok) {
    throw new Error("Impossible d'enregistrer la tâche.");
  }

  const donnees = await reponse.json();
  return donnees;
}
