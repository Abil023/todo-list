import { Routes, Route } from "react-router";

// Importer le menu de navigation.
import Header from "./components/Header";

// Importer les différentes pages.
import Accueil from "./pages/Accueil";
import AjouterTache from "./pages/AjouterTache";
import DetailTache from "./pages/DetailTache";
import APropos from "./pages/APropos";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      {/* Menu commun à toutes les pages. */}
      <Header />

      <main className="conteneur">

        {/* Définir les routes de l'application. */}
        <Routes>

          <Route path="/" element={<Accueil />} />

          <Route
            path="/ajouter"
            element={<AjouterTache />}
          />

          <Route
            path="/taches/:id"
            element={<DetailTache />}
          />

          <Route
            path="/a-propos"
            element={<APropos />}
          />

          {/* Gérer les adresses inexistantes. */}
          <Route path="*" element={<NotFound />} />

        </Routes>

      </main>
    </>
  );
}

export default App;