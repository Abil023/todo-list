import { Link } from "react-router";

function NotFound() {

  return (

    <section className="flex min-h-[65vh] flex-col
                        items-center justify-center
                        px-5 py-8 text-center">

      {/* Code de l'erreur. */}
      <span className="text-8xl font-black
                       leading-none text-[#155EAB]
                       sm:text-9xl">
        404
      </span>

      {/* Titre. */}
      <h1 className="mt-5 text-2xl font-bold
                     text-slate-800 sm:text-3xl">
        Page introuvable
      </h1>

      {/* Message explicatif. */}
      <p className="mt-4 max-w-md
                    leading-relaxed text-slate-500">
        La page que vous recherchez n'existe pas
        ou a été déplacée.
      </p>

      {/* Retour à l'accueil. */}
      <Link
        to="/"
        className="mt-8 rounded-lg bg-[#155EAB]
                   px-6 py-3 font-semibold text-white
                   transition-colors hover:bg-[#104780]"
      >
        ← Retour à l'accueil
      </Link>

      {/* Signature. */}
      <small className="mt-8 text-sm text-slate-400">
        Todo - list • Gestionnaire de tâches
      </small>

    </section>

  );
}

export default NotFound;