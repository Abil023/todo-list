
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";

import { chargerTache } from "../api";
import Chargement from "../components/Chargement";
import MessageErreur from "../components/MessageErreur";

export default function DetailTache() {

  // Récupérer l'identifiant de la tâche depuis l'URL.
  const { id } = useParams();

  // Stocker la tâche récupérée depuis l'API.
  const [tache, setTache] = useState(null);

  // Gérer les différents états du chargement.
  const [statut, setStatut] = useState("chargement");

  // Stocker le message d'erreur.
  const [erreur, setErreur] = useState("");

  // Permettre de relancer le chargement.
  const [tentative, setTentative] = useState(0);

  // Charger la tâche depuis l'API.
  useEffect(() => {

    let ignorer = false;

    async function charger() {

      // Initialiser le chargement.
      setStatut("chargement");
      setErreur("");
      setTache(null);

      try {

        // Récupérer la tâche correspondant à l'identifiant.
        const resultat = await chargerTache(id);

        // Ignorer une réponse devenue obsolète.
        if (ignorer) return;

        // Vérifier si la tâche existe.
        if (resultat === null) {

          setStatut("introuvable");

        } else {

          // Enregistrer la tâche dans l'état.
          setTache(resultat);
          setStatut("succes");

        }

      } catch (error) {

        if (ignorer) return;

        // Enregistrer le message d'erreur.
        setErreur(error.message);
        setStatut("erreur");

      }
    }

    // Exécuter la fonction de chargement.
    charger();

    // Nettoyer l'effet.
    return () => {
      ignorer = true;
    };

  }, [id, tentative]);

  // Relancer le chargement en cas d'erreur.
  const reessayer = () => {
    setTentative(precedente => precedente + 1);
  };

  return (
    <section className="detail-tache">

      <h1 className="text-3xl font-bold text-[#155EAB]">
        Détails de la tâche
      </h1>

      {/* Affichage pendant le chargement. */}
      {statut === "chargement" && (
        <Chargement />
      )}

      {/* Affichage en cas d'erreur. */}
      {statut === "erreur" && (
        <MessageErreur
          message={erreur}
          onReessayer={reessayer}
        />
      )}

      {/* Affichage si la tâche n'existe pas. */}
      {statut === "introuvable" && (
        <div className="tache-introuvable">
          <h2>Tâche introuvable</h2>
          <p>
            La tâche demandée n'existe pas.
          </p>
        </div>
      )}

      {/* Affichage des informations de la tâche. */}
      {statut === "succes" && tache && (
        <article className="detail-carte">

          <p className="detail-identifiant">
            Identifiant : {tache.id}
          </p>

          <h2>{tache.titre}</h2>

          <h3>Description</h3>

          <p>{tache.description}</p>

        </article>
      )}

      {/* Retour vers la page d'accueil. */}
      <Link to="/" className="bouton-retour">
        ← Retour à l'accueil
      </Link>

    </section>
  );
}
