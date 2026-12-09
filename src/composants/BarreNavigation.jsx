import { Link } from 'react-router-dom';

function BarreNavigation() {
  return (
    <nav className="nav">
      <Link to="/" className="nav_logo">
        Gestionnaire de Tâches
      </Link>

      <ul className="nav_liens">
        <li>
          <Link to="/">Liste des tâches</Link>
        </li>
        <li>
          <Link to="/ajouter">Ajouter une tâche</Link>
        </li>
        <li>
          <Link to="/apropos">À propos</Link>
        </li>
      </ul>
    </nav>
  );
}

export default BarreNavigation;
