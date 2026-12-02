# SnapShot - React Photo Gallery (API Gratuite)

Application de galerie photo développée avec **React**, **React Router v6** et **Context API**, utilisant des **API d'images 100% gratuites** (sans Pexels).

## Sources d'images gratuites intégrées

1. **Wikimedia Commons API (actif immédiatement, 0 configuration)** :
   - Fonctionne dès le premier `npm start` **sans création de compte ni clé API**.
   - Effectue de vraies recherches en direct sur des millions de photos libres.
2. **Pixabay API (optionnel, clé gratuite)** :
   - Créez un compte gratuit sur [Pixabay API](https://pixabay.com/api/docs/) (100 requêtes/minute).
   - Copiez `.env.example` vers `.env` et ajoutez votre clé `REACT_APP_PIXABAY_API_KEY`. L'application basculera automatiquement sur Pixabay.

## Fonctionnalités

- **4 catégories par défaut** (`/mountain`, `/beach`, `/bird`, `/food`) + **recherche dynamique** (`/search/:searchInput`).
- **30 images affichées par défaut** lors de chaque recherche ou clic sur une catégorie.
- **Transitions CSS au survol** : zoom progressif (`scale(1.12)`), ombre portée et affichage des informations de la photo.
- **Bonus Pagination** : changement dynamique du nombre d'images par page (`12`, `20`, `30`, `40`) et boutons `Prev` / `Next`.

## Lancement rapide

```bash
npm install
npm start
```
