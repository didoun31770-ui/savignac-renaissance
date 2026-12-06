# Protocole permanent de non-régression — Savignac-Mona

Référence fonctionnelle validée : V2.69, commit b0ec8e18ca86479b370f668d0b657de3ce3f23fc.
V2.70 : fa9a852f8f08f9949d192f88ff52b76c59d6bdd2.

Avant chaque livraison : comparer le diff à la référence précédente, préserver les fonctions non concernées, vérifier les scripts et ressources, exécuter les contrôles statiques et les scénarios navigateur disponibles. Ne jamais présenter un contrôle statique comme un test navigateur. Ne pas modifier les plans originaux ni intégrer de photos base64 au HTML.

Scénarios navigateur à vérifier : navigation neuf rubriques, cinq styles et trois palettes, huit dispositions galerie, visionneuse (tap, swipe, miniatures, fermeture et retour au scroll), diaporama accueil, paramètres et fermeture, PWA, plans trois niveaux et ailes, sept chambres, quatre univers événementiels, capacité 60 assis / 15 hébergés, calendrier arrivée-départ (même jour événement), transfert vers conciergerie, retour et confidentialité, réservation des suites, tarifs et mentions légales. Tester mobile portrait/paysage et ordinateur. Aucune suppression sans autorisation. En cas d'échec bloquant, corriger ou revenir au commit précédent avant validation.

Feuille de route : V2.70 exploration, V2.71 art, V2.72 parc et expériences, V2.73 projet local, V2.74 alentours, V2.75 langues et SEO.
