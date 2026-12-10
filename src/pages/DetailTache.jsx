
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";

import { chargerTache } from "../api";
import Chargement from "../components/Chargement";
import MessageErreur from "../components/MessageErreur";

export default function DetailTache() {

  // Récupérer l'identifiant depuis l'URL.
  const { id } = useParams();

  // Déclarer les états du composant.
  const [tache, setTache] = useState(null);
  const [statut, setStatut] = useState("chargement");
  const [erreur, setErreur] = useState("");
  const [tentative, setTentative] = useState(0);

  // Charger la tâche depuis l'API.
  useEffect(() => {

    let ignorer = false;

    async function charger() {

      setStatut("chargement");
      setErreur("");
      setTache(null);

      try {

        const resultat = await chargerTache(id);

        if (ignorer) return;

        if (resultat === null) {

          setStatut("introuvable");

        } else {

          setTache(resultat);
          setStatut("succes");

        }

      } catch (error) {

        if (ignorer) return;

        setErreur(error.message);
        setStatut("erreur");

      }
    }

    charger();

    return () => {
      ignorer = true;
    };

  }, [id, tentative]);

  // Relancer le chargement.
  const reessayer = () => {
    setTentative(precedente => precedente + 1);
  };

  return (

    <section className="mx-auto w-full max-w-3xl">

      {/* Retour vers l'accueil. */}
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2
             rounded-lg bg-wivetel px-4 py-2
             text-sm font-semibold text-white
             transition-colors hover:bg-wivetel-dark"
      >
         ← Retour à l'accueil
      </Link>

      {/* En-tête de la page. */}
      <div className="mb-6">

        <h1 className="text-2xl font-bold
                       text-[#155EAB] sm:text-3xl">
          Détails de la tâche
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Consultez les informations de votre tâche.
        </p>

      </div>

      {/* État de chargement. */}
      {statut === "chargement" && (
        <Chargement />
      )}

      {/* État d'erreur. */}
      {statut === "erreur" && (
        <MessageErreur
          message={erreur}
          onReessayer={reessayer}
        />
      )}

      {/* Tâche introuvable. */}
      {statut === "introuvable" && (

        <div className="rounded-xl border border-amber-200
                        bg-amber-50 p-8 text-center">

          <svg
            className="mx-auto mb-4 h-12 w-12 text-amber-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v4m0 4h.01M10.3 3.9
                 2.1 18a2 2 0 0 0 1.7 3h16.4
                 a2 2 0 0 0 1.7-3L13.7 3.9
                 a2 2 0 0 0-3.4 0Z"
            />
          </svg>

          <h2 className="text-xl font-bold text-amber-800">
            Tâche introuvable
          </h2>

          <p className="mt-3 text-amber-700">
            La tâche demandée n'existe pas.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block rounded-lg
                       bg-[#155EAB] px-5 py-3 text-sm
                       font-semibold text-white
                       hover:bg-[#104780]"
          >
            Consulter les tâches
          </Link>

        </div>
      )}

      {/* Affichage de la tâche. */}
      {statut === "succes" && tache && (

        <article className="rounded-xl border border-slate-200
                            bg-white p-5 shadow-sm sm:p-8">

          {/* Identifiant, icône et titre. */}
          <div className="flex items-center gap-4
                          border-b border-slate-200 pb-6">

            <div className="flex h-14 w-14 shrink-0
                            items-center justify-center
                            rounded-xl bg-blue-50
                            text-[#155EAB]">

              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect
                  x="5"
                  y="4"
                  width="14"
                  height="18"
                  rx="2"
                />
                <rect
                  x="9"
                  y="2"
                  width="6"
                  height="4"
                  rx="1"
                  fill="#eff6ff"
                />
                <path
                  strokeLinecap="round"
                  d="M9 11h6M9 15h6M9 19h4"
                />
              </svg>

            </div>

            <div className="min-w-0">

              <p className="text-xs font-semibold uppercase
                            tracking-wider text-slate-500">
                Tâche #{tache.id}
              </p>

              <h2 className="mt-1 break-words text-xl
                             font-bold text-slate-900
                             sm:text-2xl">
                {tache.titre}
              </h2>

            </div>

          </div>

          {/* Description. */}
          <div className="mt-6">

            <h3 className="mb-3 text-base font-semibold
                           text-slate-700">
              Description
            </h3>

            <p className="whitespace-pre-wrap break-words
                          rounded-lg bg-slate-50 p-4
                          leading-relaxed text-slate-600">
              {tache.description}
            </p>

          </div>

        </article>

      )}

    </section>

  );
}
