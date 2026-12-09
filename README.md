# Todo-List — Gestionnaire de tâches

## Présentation du projet

Bienvenue dans **Todo-List**, un projet d'équipe réalisé dans le cadre du **Module 8** de la formation en développement web à **Kadea Academy**.

L'objectif est de créer une application React permettant de consulter les tâches, d'afficher leurs détails et d'enregistrer de nouvelles tâches dans une API locale. Chaque développeur travaille sur sa propre page dans `src/pages/`.

## Technologies utilisées

- **React** : création des interfaces et des composants.
- **Vite** : création et démarrage du projet.
- **React Router** : navigation entre les pages sans rechargement complet.
- **JSON Server** : API REST locale basée sur `db.json`.
- **JavaScript** : logique de programmation et appels API avec `fetch`.
- **CSS** : mise en forme de l'application.
- **Git et GitHub** : gestion des versions et collaboration.

---

## Comment lancer le projet ?

### 1. Installer les dépendances (une seule fois)

À la racine du projet :

```bash
npm install
```

### 2. Lancer l'API locale (Terminal 1)

```bash
npm run server
```

Cette commande lance JSON Server, qui lit le fichier `db.json` et rend les tâches accessibles sur http://localhost:3001/taches.

Le fichier `package.json` contient le script suivant dans `scripts` :

```json
"server": "json-server --watch db.json --port 3001"
```

### 3. Lancer React (Terminal 2)

```bash
npm run dev
```

Ouvrez http://localhost:5173/ dans votre navigateur (ou l'adresse indiquée par Vite). Gardez les deux terminaux ouverts pendant l'utilisation de l'application.

---

## Structure du projet

```text
todo-list/
├── db.json                         # Données des tâches
├── index.html                      # Page HTML unique
├── package.json                    # Dépendances et scripts npm
├── vite.config.js                  # Configuration de Vite
└── src/
    ├── api/
    │   └── api.js                  # Fonctions de communication avec l'API
    ├── composants/
    │   └── Header.jsx              # Barre de navigation
    ├── pages/
    │   ├── ListePage.jsx           # Liste des tâches — Corneille
    │   ├── AjouterPage.jsx         # Ajout d'une tâche — Lys
    │   ├── DetailsPage.jsx         # Détails d'une tâche — Carlos
    │   └── AProposPage.jsx         # Présentation — Arnold
    ├── App.jsx                     # Configuration des routes
    ├── index.css                   # Styles de l'application
    └── main.jsx                    # Point d'entrée de React
```

---

## Répartition de l'équipe (Qui fait quoi ?)

| Développeur | Fichier attribué | Route | Mission et notions React à pratiquer |
| :--- | :--- | :--- | :--- |
| **Corneille** | `src/pages/ListePage.jsx` | `/` | Afficher la liste, gérer le chargement, les erreurs et la liste vide : `useState`, `useEffect`, `map()`, `Link`, `recupererTaches()`. |
| **Lys** | `src/pages/AjouterPage.jsx` | `/ajouter` | Créer un formulaire contrôlé, valider les champs et enregistrer une tâche : `useState`, `value`, `onChange`, `onSubmit`, `preventDefault()`, `useNavigate`, `creerTache()`. |
| **Carlos** | `src/pages/DetailsPage.jsx` | `/taches/:id` | Afficher une tâche par son identifiant et gérer les erreurs et les tâches introuvables : `useParams`, `useState`, `useEffect`, `recupererTacheParId(id)`. |
| **Arnold** | `src/pages/AProposPage.jsx` | `/apropos` | Présenter le projet et l'équipe : JSX, titres, paragraphes, listes et `Link`. |

Les composants communs, la configuration des routes et l'intégration finale sont des responsabilités collectives à coordonner.

---

## Fonctionnalités attendues

- Afficher la liste des tâches enregistrées.
- Consulter les détails d'une tâche.
- Ajouter une tâche avec un titre et une description.
- Valider les champs avant l'envoi.
- Afficher un message pendant le chargement.
- Afficher un message en cas d'erreur ou de liste vide.
- Gérer les tâches introuvables.
- Conserver les nouvelles tâches dans `db.json`.
- Naviguer entre les pages sans rechargement complet.

---

## Propriétés d'une tâche (`db.json`)

Chaque tâche enregistrée dans `db.json` possède quatre propriétés :

- `id` : identifiant unique, généré par JSON Server lors de la création.
- `titre` : titre de la tâche.
- `description` : description de la tâche.
- `terminee` : statut de la tâche (`true` si terminée, `false` si en cours).

Exemple de contenu du fichier `db.json` :

```json
{
  "taches": [
    {
      "id": 1,
      "titre": "Découvrir les composants React",
      "description": "Comprendre comment créer une fonction qui retourne du JSX.",
      "terminee": true
    },
    {
      "id": 2,
      "titre": "Utiliser useState et useEffect",
      "description": "Récupérer les tâches depuis l'API locale et les afficher à l'écran.",
      "terminee": false
    }
  ]
}
```

---

## Communication avec l'API (`src/api/api.js`)

Toutes les requêtes HTTP sont centralisées dans ce fichier.

| Fonction | Méthode HTTP | Adresse | Rôle |
| :--- | :--- | :--- | :--- |
| `recupererTaches()` | GET | `/taches` | Récupérer toutes les tâches. |
| `recupererTacheParId(id)` | GET | `/taches/:id` | Récupérer une tâche par son identifiant ou lever une erreur si elle est introuvable. |
| `creerTache(nouvelleTache)` | POST | `/taches` | Enregistrer une nouvelle tâche. |

Les fonctions utilisent `async`, `await`, `fetch` et `throw` pour gérer les requêtes et les erreurs. L'adresse de base est `http://localhost:3001/taches`.

---

## Styles CSS (`src/index.css`)

Les styles sont centralisés dans `src/index.css`. Les membres de l'équipe doivent réutiliser les classes communes pour garder une interface cohérente :

- `.conteneur` : conteneur principal centré.
- `.nav`, `.nav_logo`, `.nav_liens` : barre de navigation supérieure.
- `.carte` : encadré blanc pour afficher une tâche ou une section.
- `.champ` : mise en forme d'un champ de formulaire (`label` + `input` ou `textarea`).
- `.bouton` : bouton d'action principal (bleu `#0284c7`).
- `.erreur` : encadré rouge pour les messages d'erreur.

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

- [ ] L'API locale (`npm run server`) et React (`npm run dev`) démarrent correctement.
- [ ] La liste des tâches s'affiche.
- [ ] La page de détail fonctionne.
- [ ] Le formulaire valide les champs obligatoires.
- [ ] Une nouvelle tâche est enregistrée dans `db.json`.
- [ ] Les messages de chargement et d'erreur fonctionnent.
- [ ] La navigation fonctionne sans rechargement complet.
- [ ] `npm run build` réussit sans erreur.
- [ ] Le code est publié sur GitHub.

## Équipe de développement

**Corneille — Lys — Carlos — Arnold**

Kadea Academy — Module 8 : Projets pratiques React.
