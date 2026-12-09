# todo-list — Gestionnaire de tâches

## Présentation du projet

Bienvenue dans **todo-list**, un projet d'équipe réalisé dans le cadre du Module 8 de la formation en développement web à Kadea Academy.

L'objectif est de créer une application React permettant de consulter les tâches, d'afficher leurs détails et d'enregistrer de nouvelles tâches dans une API locale. Chaque développeur travaille sur sa propre page dans `src/pages/`.

## Technologies utilisées

- React : création des interfaces et des composants.
- Vite : création et démarrage du projet.
- React Router : navigation entre les pages sans rechargement complet.
- JSON Server : API REST locale basée sur `db.json`.
- JavaScript : logique de programmation et appels API avec `fetch`.
- CSS : mise en forme de l'application.
- Git et GitHub : gestion des versions et collaboration.

---

## Comment lancer le projet ?

### 1. Installer les dépendances (une seule fois)

À la racine du projet :

```bash
npm install
```

### 2. Lancer l'API locale (Terminal 1)

```bash
npm run api
```

Cette commande lance JSON Server, qui lit le fichier `db.json` et rend les tâches accessibles sur http://localhost:3000/taches.

Le fichier `package.json` doit contenir le script suivant dans `scripts` :

```json
"api": "json-server db.json --port 3000"
```

### 3. Lancer React (Terminal 2)

```bash
npm run dev
```

Ouvrez http://localhost:5173/ dans votre navigateur (ou l'adresse indiquée par Vite). Gardez les deux terminaux ouverts pendant l'utilisation de l'application.

---

## Structure du projet

```text
wivetel-todo/
├── db.json                         # Données des tâches
├── index.html                      # Page HTML unique
├── package.json                    # Dépendances et scripts npm
└── src/
    ├── api.js                      # Fonctions de communication avec l'API
    ├── components/
    │   ├── Header.jsx              # Barre de navigation
    │   ├── TacheCard.jsx           # Carte d'une tâche
    │   ├── Chargement.jsx          # Message de chargement
    │   └── MessageErreur.jsx       # Message d'erreur et réessai
    ├── pages/
    │   ├── Accueil.jsx             # Liste des tâches — Corneille
    │   ├── AjouterTache.jsx        # Ajout d'une tâche — Lys
    │   ├── DetailTache.jsx         # Détails d'une tâche — Carlos
    │   ├── APropos.jsx             # Présentation — Arnold
    │   └── NotFound.jsx            # Page 404
    ├── App.jsx                     # Configuration des routes
    ├── index.css                   # Styles de l'application
    └── main.jsx                    # Point d'entrée de React
```

---

## Répartition de l'équipe (Qui fait quoi ?)

| Développeur | Fichier attribué | Route | Mission et notions React à pratiquer |
| :--- | :--- | :--- | :--- |
| **Corneille** | `src/pages/Accueil.jsx` | `/` | Afficher la liste, gérer le chargement, les erreurs et la liste vide : `useState`, `useEffect`, `map()`, `Link`, `chargerTaches()`. |
| **Lys** | `src/pages/AjouterTache.jsx` | `/ajouter` | Créer un formulaire contrôlé, valider les champs et enregistrer une tâche : `useState`, `value`, `onChange`, `onSubmit`, `preventDefault()`, `useNavigate`, `creerTache()`. |
| **Carlos** | `src/pages/DetailTache.jsx` | `/taches/:id` | Afficher une tâche par son identifiant et gérer les erreurs et les tâches introuvables : `useParams`, `useState`, `useEffect`, `chargerTache(id)`. |
| **Arnold** | `src/pages/APropos.jsx` | `/a-propos` | Présenter le projet et l'équipe : JSX, titres, paragraphes, listes et `Link`. |

Les composants communs, la configuration des routes, la page 404 et l'intégration finale sont des responsabilités collectives à coordonner.

---

## Fonctionnalités attendues

- Afficher la liste des tâches enregistrées.
- Consulter les détails d'une tâche.
- Ajouter une tâche avec un titre et une description.
- Valider les champs avant l'envoi.
- Afficher un message pendant le chargement.
- Afficher un message en cas d'erreur ou de liste vide.
- Gérer les tâches et les pages introuvables.
- Conserver les nouvelles tâches dans `db.json`.
- Naviguer entre les pages sans rechargement complet.

---

## Propriétés d'une tâche (`db.json`)

Dans la version actuelle, une tâche possède trois propriétés :

- `id` : identifiant unique, généré par JSON Server lors de la création.
- `titre` : titre de la tâche.
- `description` : description de la tâche.

Exemple de contenu du fichier `db.json` :

```json
{
  "taches": [
    {
      "id": "1",
      "titre": "Réviser React",
      "description": "Comprendre les composants et les hooks."
    },
    {
      "id": "2",
      "titre": "Préparer la défense",
      "description": "Réviser les notions du module 8."
    }
  ]
}
```

---

## Communication avec l'API (`src/api.js`)

Toutes les requêtes HTTP sont centralisées dans ce fichier.

| Fonction | Méthode HTTP | Adresse | Rôle |
| :--- | :--- | :--- | :--- |
| `chargerTaches()` | GET | `/taches` | Récupérer toutes les tâches. |
| `chargerTache(id)` | GET | `/taches/:id` | Récupérer une tâche ou retourner `null` si elle est introuvable. |
| `creerTache(tache)` | POST | `/taches` | Enregistrer une nouvelle tâche. |

Les fonctions utilisent `async`, `await`, `fetch`, `try...catch` et `throw` pour gérer les requêtes et les erreurs. L'adresse de base est `http://localhost:3000`.

---

## Styles CSS (`src/index.css`)

Les styles sont centralisés dans `src/index.css`. Les membres de l'équipe doivent réutiliser les classes communes pour garder une interface cohérente. Les classes utilisées dans les composants doivent correspondre à celles définies dans ce fichier.

La couleur principale proposée est le bleu Wivetel (`#155EAB`).

---

## Collaboration avec Git et GitHub

- `main` : branche stable du projet.
- `develop` : branche d'intégration.
- `feature/*` : branches de développement des fonctionnalités.

Chaque membre crée sa branche à partir de `develop`, par exemple :

```bash
git switch develop
git pull origin develop
git switch -c feature/detail-tache
```

Après avoir terminé et testé son travail :

```bash
git add .
git commit -m "Ajouter la page de détail des tâches"
git push -u origin feature/detail-tache
```

Créer ensuite une Pull Request vers `develop` sur GitHub. Les branches `develop` et `main` doivent être configurées dans le dépôt avant d'appliquer ce workflow.

---

## Vérifications avant la défense

- [ ] L'API locale et React démarrent correctement.
- [ ] La liste des tâches s'affiche.
- [ ] La page de détail fonctionne.
- [ ] Le formulaire valide les champs obligatoires.
- [ ] Une nouvelle tâche est enregistrée dans `db.json`.
- [ ] Les messages de chargement et d'erreur fonctionnent.
- [ ] Les routes inconnues affichent une page 404.
- [ ] La navigation fonctionne sans rechargement complet.
- [ ] `npm run lint` et `npm run build` réussissent.
- [ ] Le code est publié sur GitHub.

## Équipe de développement

**Corneille — Lys — Carlos — Arnold**

Kadea Academy — Module 8 : Projets pratiques React.
