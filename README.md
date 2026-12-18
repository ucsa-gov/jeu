# Entre Nous — Chasse au trésor romantique

Site complet pour une chasse au trésor à vivre à **1 ou 2 personnes**, avec validation photo par l’organisateur.

## Fonctionnalités

- **Création d’équipe** (1 ou 2 membres) + code unique
- **12 énigmes** poétiques / romantiques
- Chaque énigme → **lieu à trouver** → **photo à envoyer**
- **Espace admin** (mot de passe) pour valider ou refuser les photos
- Progression sauvegardée (localStorage)
- Design élégant, responsive

## Lancer

Ouvre `index.html` dans un navigateur moderne.

> **Important :** les données (équipes, photos) sont stockées dans le navigateur.  
> Pour une vraie chasse multi-appareils, il faudrait brancher un backend (Firebase, Supabase, etc.).  
> En l’état, admin et équipes doivent utiliser **le même navigateur / même appareil** (ou un navigateur partagé), sauf si tu déploies avec un vrai serveur.

## Admin

- Lien : section **Admin** dans le menu  
- Mot de passe par défaut : `amour2026`  
- Tu peux le changer dans `js/app.js` (`ADMIN_PASS`)

## Réponses des énigmes (spoilers)

| # | Titre | Réponse |
|---|--------|---------|
| 1 | Le premier regard | `amour` |
| 2 | L’eau qui unit | `eau` |
| 3 | Le pont des promesses | `pont` |
| 4 | Café des cœurs | `cafe` |
| 5 | Sous les étoiles | `etoile` |
| 6 | La librairie | `livre` |
| 7 | Le jardin secret | `rose` |
| 8 | La rue | `rue` |
| 9 | Le monument | `temps` |
| 10 | La gare | `train` |
| 11 | Le point de vue | `vue` |
| 12 | Le trésor final | `nous` |

## Personnalisation

- Énigmes / lieux : tableau `ENIGMAS` dans `js/app.js`
- Mot de passe admin : `ADMIN_PASS`
- Nombre d’étapes : déjà limité à 12 (max 15 possible en ajoutant des entrées)

Bon chemin ♥
