# MOVE — Site web

Site vitrine MOVE réalisé avec React, Vite, Tailwind CSS v4 et Lucide React.

## Installation

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse indiquée par Vite (généralement http://localhost:5173).

## Production

```bash
npm run build
npm run preview
```

## Pages incluses

- `/` : Accueil
- `/services` : MOVE CAR, MOVE MOTO et MOVE SHARE
- `/fonctionnement` : étapes d'utilisation
- `/conducteurs` : devenir conducteur partenaire
- `/a-propos` : présentation du projet
- `/contact` : formulaire de contact (ouvre le logiciel e-mail via `mailto:`)

## Personnalisation avant mise en ligne

Rechercher les mentions `contact@move.cm` et `Coordonnées à renseigner` pour remplacer par les coordonnées officielles.
La palette jaune `#FFD400` et le noir `#0A0A0A` sont centralisés dans `src/index.css`.
La police Poppins est chargée depuis Google Fonts dans `index.html`.

## Backend

Cette livraison est un front-end vitrine autonome. Le formulaire de contact utilise `mailto:` et aucune réservation réelle, authentification, géolocalisation, paiement Mobile Money ou API backend n'est encore connectée. Ces fonctions nécessitent les endpoints et contrats API du backend MOVE.

## Page de téléchargement mobile
La page publique `/telecharger` présente les options Android et iOS. Renseignez les liens réels de distribution dans un fichier `.env` à partir de `.env.example` :
- `VITE_ANDROID_APK_URL` : URL directe du fichier APK.
- `VITE_ANDROID_STORE_URL` : URL Google Play.
- `VITE_IOS_STORE_URL` : URL App Store ou TestFlight.
- `VITE_IOS_IPA_URL` : URL d'un IPA distribué selon une méthode Apple autorisée.

Les boutons restent en mode « Bientôt disponible » tant que leurs URL ne sont pas renseignées. Le site est une vitrine : les commandes de courses se font dans l'application mobile. Cette version ne contient aucun dashboard administrateur.

### Page et menu de téléchargement
Le menu principal comprend un bouton « Télécharger l'app » mis en évidence sur ordinateur et mobile. La page `/telecharger` présente les options Android et iOS, ainsi qu'un aperçu illustratif de l'expérience mobile MOVE.

Configurer les liens réels dans `.env` à partir de `.env.example` : `VITE_ANDROID_APK_URL`, `VITE_ANDROID_STORE_URL`, `VITE_IOS_STORE_URL` et `VITE_IOS_IPA_URL`. Laisser une variable vide affiche l'état « Bientôt ».
