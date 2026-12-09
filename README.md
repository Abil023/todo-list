#  Gestionnaire de Tâches — Projet React Débutant

Bienvenue dans ce projet d'équipe pour apprendre **React** pas à pas !  
L'architecture de base, la navigation et la connexion à la base de données locale sont déjà prêtes. Chaque développeur du groupe travaille sur **sa propre page** dans `src/pages/`.

---

##  Comment lancer le projet ?

### 1. Installer les outils du projet (une seule fois)

```bash
npm install
```

### 2. Lancer la base de données locale (Terminal 1)

Ce serveur lit le fichier `db.json` et rend les tâches accessibles sur `http://localhost:3001/taches` :

```bash
npm run server
```

### 3. Lancer le site React (Terminal 2)

Dans un deuxième terminal, démarrez l'application React :

```bash
npm run dev
```

Ouvrez ensuite **http://localhost:5173/** dans votre navigateur.

---

##  Structure simple du projet

```text
gestionnaire-taches/
├── db.json                         # Nos tâches enregistrées en JSON
├── index.html                      # Page HTML unique où React s'affiche
├── package.json                    # Commandes du projet (npm run dev, npm run server)
└── src/
    ├── api/
    │   └── api.js                  # Fonctions simples pour lire/ajouter des tâches
    ├── composants/
    │   └── Header.jsx              # Menu du haut (commun à toutes les pages)
    ├── pages/                      #  C'est ici que chaque membre travaille !
    │   ├── ListePage.jsx           # Route "/"           -> Corneille
    │   ├── AjouterPage.jsx         # Route "/ajouter"    -> Lys
    │   ├── DetailsPage.jsx         # Route "/taches/:id" -> Carlos
    │   └── AProposPage.jsx         # Route "/apropos"    -> Arnold
    ├── App.jsx                     # Relie chaque adresse URL à sa page
    ├── index.css                   # Quelques classes CSS simples déjà prêtes
    └── main.jsx                    # Démarre React
```

---

##  Répartition de l'équipe (Qui fait quoi ?)

Chaque page dans `src/pages/` est attribuée à un développeur du groupe :

| Développeur | Fichier attribué | Route | Mission & notions React à pratiquer |
| :--- | :--- | :--- | :--- |
| **Corneille** | `src/pages/ListePage.jsx` | `/` | Afficher la liste des tâches (`useState`, `useEffect`, `.map()`, `Link` et appel à `recupererTaches()`) |
| **Lys** | `src/pages/AjouterPage.jsx` | `/ajouter` | Formulaire contrôlé d'ajout de tâche (`useState`, `value`, `onChange`, `onSubmit`, `useNavigate` et `creerTache()`) |
| **Carlos** | `src/pages/DetailsPage.jsx` | `/taches/:id` | Afficher les détails d'une tâche (`useParams`, `useState`, `useEffect` et `recupererTacheParId(id)`) |
| **Arnold** | `src/pages/AProposPage.jsx` | `/apropos` | Page de présentation du projet et de l'équipe en JSX (titres, paragraphes, listes `<ul>`/`<li>`, `Link`) |

---

##  Propriétés d'une tâche (`db.json`)

Chaque tâche reçue ou envoyée à l'API possède ces 4 propriétés :

- `id` : numéro unique de la tâche (ex. `1`)
- `titre` : texte court du titre
- `description` : explication de la tâche
- `terminee` : `true` si la tâche est finie, `false` si elle est en cours

---

##  Classes CSS prêtes à utiliser (`src/index.css`)

Pas besoin d'écrire du CSS complexe ! Vous pouvez utiliser ces classes avec `className="..."` :

- `className="carte"` : encadré blanc propre avec bordure
- `className="champ"` : espacement et style pour un `<label>` + `<input>` ou `<textarea>`
- `className="bouton"` : bouton bleu (fonctionne sur `<button>` et `<Link>`)
- `className="erreur"` : encadré rouge pour afficher un message d'erreur
