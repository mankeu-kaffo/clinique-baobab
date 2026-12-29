# Catalogue des consultations

Le serveur expose le catalogue des actes disponibles via `GET /api/consultations`.
La page d'accueil servie à la racine (`/`) présente ces dix entrées. Le lien
« Consultations » ouvre `/consultations.html`, qui reprend le catalogue sur une
page dédiée.
Le bouton « Praticiens » ouvre `/praticiens.html`, une page séparée qui montre
les profils, créneaux hebdomadaires et tarifs associés à chaque spécialité.

La réponse contient `success: true` et un tableau `data`. Chaque entrée comprend
un identifiant, un nom, un service, une durée en minutes et un prix numérique.
Les prix sont repris du catalogue initial et exprimés en FCFA ; leur validité
doit être confirmée par la clinique avant tout affichage de paiement.

Pour filtrer par service, utiliser par exemple
`GET /api/consultations?service=dentaire`. Les services valides sont retournés
dans `servicesDisponibles` en cas de filtre invalide (`400`).

Cette route ne prend pas de rendez-vous et ne constitue pas un dossier médical.

`GET /api/praticiens` expose les profils fictifs, leurs créneaux hebdomadaires
de démonstration et les tarifs associés aux consultations de leur spécialité.
Ces créneaux ne sont ni datés ni réservables. Remplacer ces données par des
informations vérifiées avant toute présentation comme service réel.
