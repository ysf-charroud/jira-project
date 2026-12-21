# Bibliothèque numérique (projet Jira / Scrum)

Application React **front-end uniquement**, utilisée pour s'exercer à Jira et à Scrum. Il n'y a pas de backend : les données sont conservées dans le navigateur (`localStorage`) afin d'avoir quelque chose à présenter en démonstration.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

## Technologies

- React 19 + Vite
- Tailwind CSS v4 + shadcn/ui (composants dans `src/components/ui/`, thème dans `src/index.css`)
- Icônes lucide-react, notifications sonner
- React Router (mode déclaratif)
- `localStorage` comme fausse base de données
- Couvertures : API publique Open Library (via l'ISBN), sinon couverture SVG générée

## Fonctionnalités

### Authentification
- Inscription, connexion, déconnexion
- La session survit au rechargement de la page
- Les pages privées redirigent vers `/login`, puis ramènent à la page demandée
- Les pages de connexion et d'inscription redirigent vers le catalogue si on est déjà connecté

### CRUD des livres
- **Lire** : catalogue avec recherche (titre, auteur) et filtre par genre, page de détail
- **Créer** : formulaire d'ajout avec validation (titre, auteur, année, ISBN)
- **Modifier** : même formulaire, pré-rempli
- **Supprimer** : avec fenêtre de confirmation et message de succès
- Cinq livres d'exemple sont ajoutés au premier lancement

## Plan du code

| Fichier | Rôle |
|---|---|
| `src/services/authService.js` | Faux backend : utilisateurs + session dans `localStorage`, mot de passe salé et haché (SHA-256) |
| `src/services/bookService.js` | Faux backend des livres : `createBook`, `listBooks`, `getBook`, `updateBook`, `deleteBook` |
| `src/context/AuthContext.jsx` | Hook `useAuth()` partagé |
| `src/components/ProtectedRoute.jsx` | Protège les routes privées |
| `src/components/BookForm.jsx` | Formulaire partagé ajout / modification |
| `src/components/LinkButton.jsx` | Lien de navigation au style d’un bouton shadcn |
| `src/components/DeleteBookButton.jsx` | Bouton « Supprimer » avec fenêtre de confirmation |
| `src/components/BookCover.jsx` | Couverture Open Library ou SVG de secours |
| `src/pages/` | Écrans : connexion, inscription, catalogue, détail, ajout, modification |

> Le hachage des mots de passe évite seulement de les stocker en clair : ce n'est pas une vraie sécurité. Remplacer `authService.js` et `bookService.js` par des appels API si un backend est ajouté.

## Convention de branches et de commits

Branches `feature/<clé-jira>-<nom-court>`, fusionnées dans `main` par pull request. Indiquer la clé Jira dans chaque commit, par exemple `LIB-3: ajout du formulaire de connexion`.
