
import { NavLink } from "react-router";

function Header() {

  // Définir le style des liens actifs et inactifs.
  const styleLien = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-semibold
     transition-colors ${
       isActive
         ? "bg-white text-[#155EAB]"
         : "text-white hover:bg-white/20"
     }`;

  return (

    <header className="bg-[#155EAB] text-white shadow-md">

      <div className="mx-auto flex max-w-7xl flex-row
                items-center justify-between
                gap-4 px-6 py-4">

        {/* Logo et nom de l'application. */}
        <NavLink to="/" className="flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0
                          items-center justify-center
                          rounded-xl bg-white text-[#155EAB]">

            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 6l2 2 3-4M11 6h10
                   M3 12l2 2 3-4M11 12h10
                   M3 18l2 2 3-4M11 18h10"
              />
            </svg>

          </div>

          <div>

            <h1 className="text-xl font-bold sm:text-2xl">
              Todo - list
            </h1>

            <p className="text-xs text-blue-100">
              Gestionnaire de tâches
            </p>

          </div>

        </NavLink>

        {/* Menu de navigation. */}
        <nav className="flex flex-wrap items-center gap-2">

          <NavLink to="/" end className={styleLien}>
            Accueil
          </NavLink>

          <NavLink to="/ajouter" className={styleLien}>
            Ajouter une tâche
          </NavLink>

          <NavLink to="/a-propos" className={styleLien}>
            À propos
          </NavLink>

        </nav>

      </div>

    </header>

  );
}

export default Header;
