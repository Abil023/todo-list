import { Routes, Route } from 'react-router-dom';
import Header from './composants/Header.jsx';
import ListePage from './pages/ListePage.jsx';
import DetailsPage from './pages/DetailsPage.jsx';
import AjouterPage from './pages/AjouterPage.jsx';
import AProposPage from './pages/AProposPage.jsx';

// Composant principal : affiche la barre de navigation en haut
// puis la page qui correspond à l'adresse (URL) actuelle.
function App() {
  return (
    <div>
      <Header />

      <main className="conteneur">
        <Routes>
          <Route path="/" element={<ListePage />} />
          <Route path="/taches/:id" element={<DetailsPage />} />
          <Route path="/ajouter" element={<AjouterPage />} />
          <Route path="/apropos" element={<AProposPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
