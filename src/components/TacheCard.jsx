import { Link } from "react-router";

function TacheCard({ tache }) {

  return (

    <article className="flex h-full flex-col rounded-xl
                        border border-slate-200 bg-white
                        p-6 shadow-sm transition-all
                        hover:-translate-y-1 hover:shadow-md">

      {/* Identifiant et titre de la tâche. */}
      <div className="flex items-center gap-3">

        <div className="flex h-12 w-12 shrink-0
                        items-center justify-center
                        rounded-lg bg-blue-50
                        text-[#155EAB]">

          <svg
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="5" y="4" width="14" height="18" rx="2" />
            <rect x="9" y="2" width="6" height="4"
                  rx="1" fill="#eff6ff" />
            <path d="M9 11h6M9 15h6M9 19h4" />
          </svg>

        </div>

        <div className="min-w-0">

          <p className="text-xs font-semibold uppercase
                        tracking-wider text-slate-500">
            Tâche #{tache.id}
          </p>

          <h2 className="break-words text-lg font-bold
                         text-slate-800">
            {tache.titre}
          </h2>

        </div>

      </div>

      {/* Description de la tâche. */}
      <p className="mt-4 flex-1 break-words
                    leading-relaxed text-slate-500">
        {tache.description}
      </p>

      {/* Navigation vers les détails. */}
      <div className="mt-5 flex justify-end
                      border-t border-slate-200 pt-4">

        <Link
          to={`/taches/${tache.id}`}
          className="rounded-lg bg-[#155EAB]
                     px-4 py-2 text-sm font-semibold
                     text-white transition-colors
                     hover:bg-[#104780]"
        >
          Voir les détails →
        </Link>

      </div>

    </article>

  );
}

export default TacheCard;