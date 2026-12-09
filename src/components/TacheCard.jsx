import { Link } from "react-router";

function TacheCard({ tache }) {
  return (
    <article className="carte">

      {/* Informations de la tâche. */}
      <h2>{tache.titre}</h2>

      <p>{tache.description}</p>

      {/* Lien dynamique vers les détails. */}
      <Link
        to={`/taches/${tache.id}`}
        className="bouton-detail"
      >
        Voir les détails
      </Link>

    </article>
  );
}

export default TacheCard;