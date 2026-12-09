import { NavLink } from "react-router";

function Header() {
  return (
    <header className="header">

      {/* Nom de l'application. */}
      <h1>Wivetel Todo</h1>

      {/* Menu de navigation. */}
      <nav>
        <NavLink to="/" end>
          Accueil
        </NavLink>

        <NavLink to="/ajouter">
          Ajouter une tâche
        </NavLink>

        <NavLink to="/a-propos">
          À propos
        </NavLink>
      </nav>

    </header>
  );
}

export default Header;