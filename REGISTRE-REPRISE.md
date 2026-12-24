# REGISTRE-REPRISE — Château de Savignac-Mona
Dernière mise à jour : 2026-12-16.

## Contexte et décision validée
Dépôt : https://github.com/didoun31770-ui/savignac-renaissance ; branche principale `main`.
Le 16 décembre 2026, l'utilisateur a ouvert et reconnu la version `renaissance-v3.html` comme **le bon site**. Elle doit devenir le site principal « Château de Savignac-Mona ». URL de prévisualisation : https://didoun31770-ui.github.io/savignac-renaissance/renaissance-v3.html
Ancien `index.html` : 3 839 874 octets, **ne pas utiliser comme référence**. `renaissance-v3.html` : 230 011 octets. L'ancien site doit être archivé et sorti du point d'entrée après vérification ; aucune suppression sans sauvegarde.
Branches relevées : `main`, `backup-parc-v2-72-1`, `apercu/visite-et-reperage-20261206`.
Le document `NON-REGRESSION.md` porte une ancienne référence V2.69 ; ne pas la confondre avec la validation V3.

## Architecture actuelle constatée
Site statique GitHub Pages ; ressources dans `images/` et `videos/chateau.mp4`, données dans `data/`. `manifest.webmanifest` pointe encore vers `renaissance-v2.html` : à corriger lors de la bascule. V3 contient une mention « test » et un `noindex` : à retirer seulement au moment de la publication officielle.
L'ancien registre touristique `data/registre-touristique.json` fait 167 522 octets. Ne pas détruire avant migration vérifiée.
Moteur partagé : https://github.com/didoun31770-ui/tourisme-mutualise ; publication https://didoun31770-ui.github.io/tourisme-mutualise/ ; territoires Ispagnac, Savignac-Mona, Jalberterie. Préserver la version Ispagnac validée.
Domaine cible : https://chateaudesavignacmona.fr/ ; livret d'accueil envisagé sous `/livret/` (adresse de travail, non publiée).

## Décisions d'architecture
- Site vitrine : sélection éditoriale « Alentours » puis accès au catalogue complet DATAtourisme.
- Livret d'accueil : même charte graphique, informations pratiques du château, équipements, consignes, bonnes adresses, activités, sorties, cartes ; intégration DATAtourisme particulièrement développée.
- Base touristique mutualisée, sans duplication massive ; séparation code, données et ressources graphiques ; chemins relatifs pour les ressources propres au site.
- Purge historique Base64 déjà réalisée selon les échanges précédents ; ne pas relancer un audit complet inutilement. Garder le contrôle automatique anti-Base64 à chaque livraison.
- Ne pas charger les médias volumineux ou les vidéos lors des audits.

## État réel des opérations
Réalisé : inventaire GitHub, identification V3 et confirmation visuelle utilisateur ; rédaction des deux registres.
Non réalisé : changement de point d'entrée, archivage ancien index, modification du manifeste, raccordement DATAtourisme, création du livret, configuration domaine et tests navigateur.
Aucune publication ni bascule effectuée à cette date.

## Contrôles et risques
Préserver les fonctionnalités du site (chambres, galerie, plans, réceptions, réservation, navigation, PWA), vérifier les chemins après renommage, tester sur ordinateur et mobile, vérifier HTTPS/DNS. Les contrôles statiques ne constituent pas une validation navigateur. Conserver un retour arrière par SHA/branche.

## Prompt de reprise
« Reprendre Château de Savignac-Mona dans `didoun31770-ui/savignac-renaissance`. Lire d'abord `REGISTRE-REPRISE.md`, `REGISTRE-A-FAIRE.md` et `NON-REGRESSION.md`, vérifier les SHA et l'état réel du dépôt. La version officielle reconnue par l'utilisateur est `renaissance-v3.html` (~230 Ko), pas l'ancien `index.html` (~3,84 Mo). Archiver l'ancien site sans perte, basculer le point d'entrée vers V3, harmoniser nom/PWA, raccorder Alentours au moteur `didoun31770-ui/tourisme-mutualise`, puis créer un livret d'accueil cohérent sous `/livret/` avec DATAtourisme enrichi. Ne pas refaire la purge historique Base64 ; maintenir contrôles automatiques. Ne pas modifier Ispagnac. Préserver rollback et actualiser les deux registres après chaque jalon. » 

## Gouvernance documentaire alignée sur Ispagnac (16/12/2026)
Index : `REGISTRES.md`. Quatre registres permanents : `REGISTRE-A-FAIRE.md` (feuille de route), `REGISTRE-IDEES.md` (propositions), `REGISTRE-REPRISE.md` (état et prompt), `REGISTRE-VALIDATIONS.md` (preuves). Consulter l'index et les deux registres principaux avant tout changement ; mettre à jour les quatre selon les événements. Distinguer idée, décision, développement, test, publication et validation utilisateur. Les registres Ispagnac ont été consultés comme modèle ; éviter de reproduire leur accumulation historique massive, préférer des synthèses maintenables et l'historique Git.

## Jalon technique du 16/12/2026 — bascule V3
- Branche de sauvegarde de l'ancien état : `backup-avant-bascule-v3-20261216`.
- `index.html` remplacé par le contenu de `renaissance-v3.html`, titre officiel et robots index/follow, bandeau de test retiré ; commit `a9dbf1bb8d3f92ca35b6f11155e7bd4a8c97f10d`.
- `manifest.webmanifest` : `start_url` vers `./index.html`, `id` vers `./` ; commit `953f6a8bded1469d33e21b4b7609118f5a62b85a`.
- Vérification statique initiale anti-Base64 sur la page source : OK. Tests navigateur, liens, publication GitHub Pages et domaine OVH : non encore validés.
- Livret `/livret/` reportable après Noël, décision utilisateur ; priorité à la publication du site et aux portails familiaux.

## Validation utilisateur après bascule
Le 16/12/2026, après ouverture de `https://didoun31770-ui.github.io/savignac-renaissance/`, l'utilisateur confirme : « Oui, c'est bien celui-ci ». Identité visuelle V3 à l'URL racine validée. Ne pas extrapoler cette validation aux liens, formulaires, PWA, mobile ou domaine personnalisé.

## Jalon Alentours du 16/12/2026
- `index.html` : texte provisoire « seront recensés » remplacé par une introduction éditoriale publique (marchés de Samatan, villages, promenades), commit `d41cc77a54ca5a49f8a2b237bf41ae1c8d2b8b02`.
- Raccordement DATAtourisme **non effectué** : le dépôt `tourisme-mutualise` existe, mais son point d'entrée public et le contrat de données Savignac n'ont pas encore été identifiés et vérifiés. Ne pas insérer de lien présumé fonctionnel.
- Contrôle statique anti-Base64 de la page modifiée : OK. Tests navigateur à faire.

## Contrôle domaine du 16/12/2026
- Fichier racine `CNAME` : absent (404 GitHub).
- Workflows `.github/workflows/deploy.yml` et `pages.yml` : absents aux chemins vérifiés ; cela n'exclut pas une publication GitHub Pages depuis une branche.
- Contrôle HTTP/DNS externe depuis l'environnement : non concluant (résolution DNS indisponible pour les deux domaines testés), **ne pas déduire une panne publique**.
- Avant d'ajouter `CNAME`, vérifier les réglages GitHub Pages (Custom domain) et la zone DNS OVH. Éviter de modifier le DNS à l'aveugle ou d'interrompre le site de prévisualisation.
- Demander la valeur affichée dans GitHub > Settings > Pages > Custom domain, puis procéder à la configuration et aux tests HTTPS.

## Décision utilisateur — 16 décembre 2026 : statut maquette et propriété
Le site est un **cadeau de Noël** destiné à la mère de l'utilisateur et à Bruno, qui en seront les propriétaires et participeront aux choix. L'utilisateur continuera à l'administrer avec eux. Le site est une **maquette prête à l'essai**, pas une mise en activité commerciale immédiate. Architecture et présentation prioritaires ; textes et photographies sont provisoires, de nombreuses révisions sont prévues après Noël. GitHub reste le référentiel versionné et GitHub Pages l'hébergement actuel ; OVH gère le domaine. Ne pas confondre connexion d'un domaine OVH avec migration vers hébergement OVH. Prévoir une branche stable publiée et une branche de travail pour éviter les publications accidentelles ; pas encore implémenté.

## Décision utilisateur prioritaire — développement direct
L'utilisateur refuse la création de branches supplémentaires : les développements doivent se faire directement sur `main`, avec commits traçables et rollback via l'historique Git. La recommandation antérieure de créer une branche de travail est annulée. Le site reste un prototype évolutif. DATAtourisme est le chantier prioritaire.
## Inspection du moteur commun
Dépôt `didoun31770-ui/tourisme-mutualise` confirmé accessible. `README.md` le décrit comme base de données touristique commune ; aucun `index.html` à la racine (404). `snapshots/active.json` indique le snapshot actif `snapshot-970f257713242b3dbed3866fb3565043a26e90de5cc5668195789b8035701296`, avec 5 450 éléments Savignac (nombre rapporté par le manifeste, pas validé par lecture des fiches). Ne pas traiter l'URL GitHub Pages du dépôt comme une interface vérifiée. Il reste à identifier les fichiers et le contrat de consommation réellement utilisés par Ispagnac. Aucune intégration applicative encore réalisée.

## Investigation Ispagnac DATAtourisme — 16/12/2026
- Source vérifiée : `didoun31770-ui/ispagnac-demo/prototype-tourisme-v92/index.html` et `app.js`, moteur Explorer V9.9.10.
- Le portail charge `prototype-tourisme-v92/?explorer=1&v=1030&source=tour` dans une iframe (`js/app.js`).
- Le moteur accepte `?zone=savignac` et adapte le titre ; coordonnées initiales approximatives 43.52,0.98 (à vérifier).
- Les données sont lues dans `https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/savignac/manifest.json`, puis dans sept segments `bands` chargés selon le rayon ; fiches détails chargées à la demande. Repli local Ispagnac `../data/tourisme-index-60/savignac/`.
- Filtres : 5/10/20/30/40/50/60 km, catégories, recherche, événements, carte Leaflet, photos externes, favoris ; fonctionnalités collaboratives liées à Firebase Ispagnac à ne pas importer telles quelles.
- Intégration Savignac : adapter une copie autonome du module de présentation dans le dépôt Savignac, tout en réutilisant la base distante unique. Éviter la dépendance visuelle et Firebase au portail familial. Aucune modification Ispagnac.

## DATAtourisme — intégration prototype réalisée sur main (16/12/2026)
- `alentours/index.html`, `alentours/explorer.css`, `alentours/explorer.js` créés : explorateur autonome, recherche, catégories, rayons 5–60 km, liste et carte Leaflet.
- `index.html` : lien « Explorer les découvertes DATAtourisme · 60 km » ajouté dans la rubrique Alentours. Commit `d39adb95652f16b63d4a0a073bca1f7ca4a592c1`.
- Source prioritaire `https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/savignac/` ; repli `https://didoun31770-ui.github.io/ispagnac-demo/data/tourisme-index-60/savignac/` si source principale absente. La lecture GitHub du manifeste du dépôt mutualisé renvoie 404 ; manifeste local Ispagnac confirmé avec 7 bandes et 5 628 fiches cumulées selon ses comptes (11+99+359+657+2101+1150+1251). La donnée active mutualisée et sa publication restent à vérifier en HTTP.
- Vérification post-écriture : quatre fichiers relus, liens internes présents, aucun marqueur Base64/Data URI détecté dans ces quatre fichiers. Pas de test navigateur ni HTTP public effectué. Ce module est une première intégration légère, pas encore l'intégralité des fonctions Explorer V9.9.10 (photos, fiches détaillées, mosaïque, filtres avancés, agenda). Ne pas prétendre à leur présence.
- À faire : test réel sur domaine/GitHub Pages, compatibilité CORS, carte, erreurs réseau, adaptation visuelle, détails/photos, sélection éditoriale ; vérification automatisée globale anti-Base64/liens/non-régression.

## Étape suivante DATAtourisme — fiches détaillées (16/12/2026)
Ajout de l'ouverture des fiches touristiques par clic dans `alentours/explorer.js` : chargement à la demande du JSON `details/...`, affichage description, adresse, téléphone et site officiel lorsqu'ils existent. Cache mémoire de session ; aucun stockage local des photos ni copie de la base. CSS dédié ajouté. Commits `e07e85cf6ab33fb7c93c6ea5802a037be42f5998` et `5b3e1b8a5b55b9bf6cc89b3a1e3c215b16b64984`. Tests de chargement dans navigateur et HTTP encore nécessaires ; aucune validation utilisateur acquise.

## Jalon du 16/12/2026 — domaine et photographies
- Domaine GitHub Pages et HTTPS validés par `curl` HTTP 200 après correction du cache DNS IPv6 de la box ; l'utilisateur confirme voir les résultats touristiques et la carte.
- L'utilisateur signale l'absence de photos. Ajout direct sur `main` de photographies à chargement différé dans `alentours/explorer.js` et `alentours/explorer.css` ; source `normalized.mediaCandidates` des détails DATAtourisme, URL externe, crédit, repli si absence ou échec ; aucun média Base64 intégré. Commits `e76da3488be347f02c923f098777ea18ed4a4b17` et `d2d8be3d979c57410dcd4435d6c2d261690446ff`.
- **Développé, pas encore testé/validé en navigateur.** Prochain test : recharger l'explorateur (Ctrl+F5), constater les photos de certaines fiches ; si aucune photo, inspecter URLs des détails et `mediaCandidates`. Préserver le moteur Ispagnac.

## Jalon du 16/12/2026 — réutilisation du moteur complet Ispagnac
- Décision utilisateur : ne plus enrichir le moteur simplifié de Savignac, mais utiliser directement le moteur complet Ispagnac configuré `zone=savignac`.
- `alentours/index.html` remplacé par un conteneur Savignac et une iframe vers `https://ispagnac.latelierdescuriosites.fr/prototype-tourisme-v92/index.html?zone=savignac&explorer=1` ; CSS adapté. Commits `3b3ddbfaee6a143ce8e4198e9c3a3cb265fb7cde`, `ba216feeea22f4232da1ac44da5cb04436b2246d`.
- L'ancien `alentours/explorer.js` reste dans le dépôt, non chargé, pour retour arrière. Aucun changement dans le dépôt Ispagnac, aucune image embarquée.
- **Non validé en navigateur :** vérifier accès iframe, photos, filtres, comportement retour, éventuelle restriction iframe/CSP et mobile. Si iframe inaccessible, revenir à la version précédente et choisir une intégration compatible.

- **Repère géographique confirmé :** Château de Savignac-Mona, 51 rue de l'Église, 32130 Savignac-Mona ; coordonnées du château OpenStreetMap `43.48883, 1.00875`. Ancienne origine codée `43.52, 0.98` erronée. Correction de la carte dans `ispagnac-demo/prototype-tourisme-v92/app.js`, commit `59e35e4b0d6e8d78381e1741203f0d483acb9d31`. Intégration Savignac actualisée. **Attention :** les distances et bandes DATAtourisme sont pré-calculées ; vérifier/régénérer le catalogue à partir de cette nouvelle origine avant de considérer les rayons comme exacts.

- **16/12/2026 — Distances recalculées :** `ispagnac-demo/prototype-tourisme-v92/app.js`, commit `d97769f290b617618d8e7657b38d8b1708bb434e` : en zone `savignac`, chargement des sept bandes puis recalcul Haversine depuis (43.48883, 1.00875) et filtrage du rayon. Ispagnac et Jalberterie inchangés. **Limite :** les données sources ont été présélectionnées depuis l'ancien point à ~4 km ; pour garantir l'exhaustivité du cercle de 60 km autour du château, relancer la génération des bandes depuis le nouveau centre. Validation navigateur non encore obtenue.

## 17/12/2026 — SAV-003/SAV-004 : sélection éditoriale et catalogue commun
Site vitrine centré sur le château et l'envie de réserver à terme ; quelques découvertes choisies, catalogue détaillé prioritairement dans le livret. L'ancien fichier `data/registre-touristique.json` a été retrouvé (148 fiches, 12 marquées visibles sur site, 148 pour livret, 12 géocodées, aucune photo renseignée). Préserver cette sélection, rapprocher les fiches par UUID DATAtourisme seulement après contrôle des correspondances. Réutiliser les URL distantes et crédits des médias DATAtourisme, sans copie massive ni Base64 ; respecter restrictions et périodes éventuelles. Le catalogue actif de Savignac compte 5450 fiches, collecte planifiée et publication réussies le 17/12 ; le nouveau catalogue centré sur le château reste en staging. Workflow [50031121569](https://github.com/didoun31770-ui/tourisme-mutualise/actions/runs/50031121569) lancé automatiquement, résultats et validation navigateur en attente. Aucun changement de site ou de catalogue publié à ce jalon. Priorité : consulter [registre de reprise mutualisé](https://github.com/didoun31770-ui/tourisme-mutualise/blob/main/REGISTRE-REPRISE.md), vérifier le résultat de staging, choisir les cartes à afficher sur la vitrine et préparer ensuite le livret. 

## 17/12/2026 — SAV-003/SAV-013 : catalogue validé et premières cartes illustrées
- Collecte staging [50031121569](https://github.com/didoun31770-ui/tourisme-mutualise/actions/runs/50031121569) réussie : 5575 fiches à 60 km, 205 nouvelles par rapport à l'actif, 80 absentes, 2553 fiches avec médias, 2543 avec au moins une référence candidate selon filtres locaux. 30 sondages HEAD de médias actuels renvoient un contenu image ; 10 anciennes URL sondées renvoient HTTP 404. Aucune photo copiée. Promotion [50042300728](https://github.com/didoun31770-ui/tourisme-mutualise/actions/runs/50042300728) vérifiée : actif `e2b3066ba9c42764230d57bb02d50a8f30adf62a8f67f7837d963f92892a69fc`, ancienne génération conservée ; Ispagnac et Jalberterie vérifiés identiques. Publication [50042417909](https://github.com/didoun31770-ui/tourisme-mutualise/actions/runs/50042417909) et contrôle public [50042624390](https://github.com/didoun31770-ui/tourisme-mutualise/actions/runs/50042624390) réussis. Centre Savignac corrigé aussi dans le workflow quotidien (surépaisseur ciblée au pin existant, laissant intacts les centres des autres territoires).
- `data/selection-alentours.json` : 7 rapprochements documentaires sur les 12 fiches vitrine, 5 non associés ; le Capitole n'est pas l'hôtel du même nom. Seul Caumont des 7 associés possède des médias actuels. Aucune suppression du registre éditorial de 148 fiches.
- Choix éditorial provisoire de l'assistant, à valider par Sylvain : quatre cartes visibles dans Alentours (Caumont, lac de la Bure, Chèvre'rit Plagnolaise, Ferme du Paradis), toutes dans les 13 km à vol d'oiseau, et liens pour localiser. Elles correspondent aux UUID DATAtourisme ; les anciennes suggestions organisées par univers et le lien explorateur sont maintenus. `alentours/selection.js` et `alentours/selection.css` séparés, chargés dans index.html et renaissance-v3.html. Les photos proviennent seulement du détail DATA actuel (crédits visibles, contrôle période, HTTPS, chargement différé et repli texte si lien cassé). Aucun fichier photo, Base64 ni Data URI.
- Tests locaux : syntaxe JS, scan anti-encodage, liens relatifs nouveaux vérifiés et `node tests/selection-alentours.cjs` réussi (dom simulé, quatre cartes, crédit, URL erronée, droit expiré, détail indisponible, navigation et cache). Le binaire Chromium local est indisponible : vérification navigateur réel et recette utilisateur à faire ; contrôle visuel des images réel non attesté. Rester sélectif sur la vitrine, réserver l'enrichissement exhaustif au livret. Prochaine étape : vérifier la publication de la vitrine et les photos réellement chargées ; compléter les anciennes fiches sans média par une recherche ciblée de références autorisées.

### Recette réelle — 17/12/2026
Commit vitrine `1dc463043c72bc6c1cc5d08ef06b2d6df20321c0` déployé via Pages [50043213672](https://github.com/didoun31770-ui/savignac-renaissance/actions/runs/50043213672), tous les jobs réussis. Vérification navigateur cloud en production sur https://chateaudesavignacmona.fr/ → Alentours : 4 cartes, 4 images réellement décodées (largeurs naturelles 1025/1500/2160/960), 4 crédits visibles, 4 liens Localiser et 2 liens Site du lieu présents ; contrôle visuel desktop de la grille et des crédits, navigation Accueil → Alentours réussie. Les univers historiques restent accessibles. Pas de recette mobile réelle ni de validation utilisateur finale de la sélection ; pas de contrôle juridique individuel supplémentaire. Ne pas re-développer cette étape. 


## SAV-014 — 17/12/2026 — Rétablissement de la sélection historique
12 cartes dans l'ordre éditorial, 7 UUID documentés, 5 fiches conservées sans UUID. Distances recalculées depuis 43.48883, 1.00875 ; sources éditoriales accessibles. Commits `6e03277fd9c5591c034fb981ee963e2105a2e535` et `6ca753ca1aaf0127c0153cfca4df98b8d063b141`. Anciennes quatre cartes conservées dans previousProvisionalCards. Contrôle ciblé anti-Base64 effectué. **À faire (haute priorité)** : adapter le test historique prévu pour quatre cartes, vérifier déploiement et navigateur, enrichir les médias manquants et rechercher les cinq correspondances restantes. Aucun test navigateur ni nouvel import de détails attesté à ce stade.


## SAV-015 — 17/12/2026 — Alignement des cartes hospitalité
Priorité normale. Titres avec prénom/nom suivi de deux-points et retour à la ligne ; CSS Grid subgrid pour synchroniser les rangées image/titre/paragraphe/bouton, repli flex pour les navigateurs anciens. Textes, images et actions conservés. Commit `a577ba3005d7b6d4ce891d80ad3972fb39b2fdbd`. Contrôle statique ciblé des titres et absence Base64 dans index.html réussi. Statut : développé, recette navigateur desktop/mobile, publication Pages et validation utilisateur à confirmer. Reprise : lire les deux registres et vérifier main/Pages avant toute nouvelle modification ; contrôler l'alignement des trois cartes et la navigation.


## SAV-016 — 17/12/2026 — Déduplication éditoriale
Section art271 désormais limitée à Le château ; Séjourner conserve ses contenus propres. Commit 273f542fae75dfbf9007bc1afb8877bede8456ed. Relecture main et contrôle anti-Base64 ciblé effectués ; recette navigateur et Pages à confirmer. À faire : supprimer le doublon hospitalité de Le château et déplacer la visite interactive en fin de page (orientation proposée, réorganisation à confirmer) ; identifier une photographie authentique du deuxième étage pour remplacer Klein dans les deux usages. Priorité normale, ouvert pour ces suites.


## SAV-017 — 17/12/2026 — Doublon mosaïque parc
Remplacement de sm-int-20 par 1000053240 (photo existante du parc, également utilisée en bandeau). Huit emplacements conservés, aucune ressource ajoutée. Commit 3654e607f93437fc996fb7e6a2b7ebe4ab4f63fe. Contrôle statique de référence et anti-Base64 réussi ; vérifier visuellement que la nouvelle image est distincte des sept autres, publication et recette à confirmer. Priorité normale.


## SAV-018 — 17/12/2026 — Parcours éditorial validé
Menu Accueil / Le château / Le parc / Séjourner / Événements, icônes réassociées, menu inférieur inchangé. Hospitalité réservée à Accueil (Histoire conserve heritagePanel). Identité artistique avant transition et déplacement du plan interactif existant en fin de page, raccourci conservé. Commit e274af94ffad4e116164ee9779c1a42aa1a9f307. Contrôle statique anti-Base64 et relecture main réussie. Recette navigateur desktop/mobile, liens et non-régression fonctionnelle à effectuer. Photo authentique du deuxième étage toujours à identifier ; SAV-017 remplacement mosaïque à vérifier visuellement. Reprise : lire les deux registres, vérifier main et Pages, tester navigation, plans et galerie avant nouvelle modification.


## SAV-019 — 17/12/2026 — Alignement des suites
CSS ciblé sur stayDiscovery au-dessus de 720px : sept rangées subgrid (étage, titre, diagramme, privatisation, explication facultative, réservation, galerie), repli flex. Mobile inchangé. Commit 589b4cc8b015bbbd0bb6ffe85d263d2052d331e9. Relecture main et contrôle statique anti-Base64 ; aucune modification du JS, des liens ni des ressources. Priorité normale ; développé, recette visuelle desktop/mobile et clics de réservation à vérifier après publication. Reprise : consulter les deux registres et vérifier main/Pages avant modification.


## SAV-020 — 17/12/2026 — Texte de privatisation
Priorité normale. Titre « Une suite, rien qu’à vous » et deux paragraphes validés par Sylvain. SAV-019 alignement des suites confirmé présent sur main. Commit 69ede84836d67889905ef6a482a8a2e4d52a79ea. Contrôle statique anti-Base64 et relecture main réussie. Simulateur et ressources inchangés. Statut développé ; recette visuelle desktop/mobile, réservation et simulateur à vérifier après publication.


## SAV-021 — 17/12/2026 — Affectations photographiques des suites
Priorité haute, ouvert. Sylvain confirme que les trois vignettes de Séjourner (1000076371, 1000056992, 1000052554) représentent toutes des chambres de l’aile Est ; la dernière représente Klein. Ne pas utiliser 1000076371 pour le Comte ni 1000052554 pour R+2. Identifier des photos authentiques du Comte et de Cristalli/Picabia/Sol LeWitt, puis corriger les onglets des plans de Séjourner et Le château. La vignette du premier étage dans Le château peut illustrer l’aile Est. Le catalogue d’affectations V3 ne contient aucune photo de chambre identifiée ; aucune substitution arbitraire effectuée. Vérifier également les autres usages des trois images. Reprise : consulter les registres et la photothèque avant modification.


## SAV-022 — 17/12/2026 — Libellé carte Bruno
Priorité normale. « Découvrir l’histoire du château » remplace « Explorer son histoire ». Destination Histoire, CSS et ressources inchangés. Commit 1b26bf89f64ed4dab8b4e3a0c1f336cf2946e436. Contrôle anti-Base64 ciblé et relecture main réussie. Développé ; publication, clic et alignement desktop/mobile à vérifier.


## SAV-023 — 17/12/2026 — Refonte accueil éditorial
Priorité haute. Prévisualisation https://chateaudesavignacmona.fr/?accueil=editorial ; accueil standard inchangé sans paramètre. CSS et JS séparés, huit références photo existantes vérifiées dans le dépôt, aucune image ajoutée. Six séquences : ouverture, identité, trois invitations, respiration, hospitalité collective, conclusion. Diaporama et navigation existants conservés. Commit intégration 51fa0c083f74bb5d92adf20af0f0d3e96e6cd268. Syntaxe JS, références et anti-Base64 ciblés contrôlés ; recette navigateur desktop/mobile, langues (nouveaux textes FR), liens, publication et validation utilisateur restent à faire avant bascule par défaut. Reprise : consulter les deux registres, vérifier main et Pages, comparer les deux accueils puis corriger et basculer seulement après validation.


## SAV-024 — 17/12/2026 — Prévisualisation éditoriale château
Priorité haute ; développé. https://chateaudesavignacmona.fr/?chateau=editorial ouvre la variante ; version standard inchangée. Histoire et sources conservées en détails, architecture et art, plan existant déplacé sans recréation, vignette R+2 erronée masquée dans la variante en attendant SAV-021, conclusion vers parc. CSS/JS séparés, quatre ressources existantes vérifiées, syntaxe et anti-Base64 ciblés réussis. Commit 71998cd1fdbc5c0cd443084984ccaab730ea3073. Recette navigateur, publication, langues, liens et validation utilisateur restent à effectuer. Reprise : lire registres, vérifier main/Pages, comparer variantes avant bascule.


## SAV-025 — 17/12/2026 — Prévisualisation éditoriale parc
Priorité haute ; développé. https://chateaudesavignacmona.fr/?parc=editorial ouvre la variante ; version standard inchangée. Promenade, piscine, détente, saisons, hommage à Monsieur Pagès et transition vers Séjourner. Six ressources existantes vérifiées, galerie agrandissable via showPhoto, CSS/JS séparés, syntaxe et anti-Base64 ciblés réussis. Commit 36b017230928e643c15edc5a8c90abafe9e30ab3. Recette navigateur, publication, langues, liens et validation utilisateur restent à effectuer. Reprise : lire registres, vérifier main/Pages, comparer variantes avant bascule.


## SAV-026 — 17/12/2026 — Prévisualisation éditoriale événements
Priorité haute ; développé. https://chateaudesavignacmona.fr/?evenements=editorial ; version standard inchangée. Réorganisation des quatre univers existants en deux ensembles, conservation des éléments DOM et gestionnaires des fiches, photos, plans et capacités, CTA vers Informations. Sept ressources existantes vérifiées, CSS/JS séparés, syntaxe et anti-Base64 ciblés réussis. Commit 374c6f30c5c96dd33d1850438e55226031232737. Recette navigateur, publication, langues, parcours détaillés et validation utilisateur restent à effectuer. Reprise : lire registres, vérifier main/Pages, comparer variantes avant bascule.


## SAV-027 — 17/12/2026 — Prévisualisation éditoriale Séjourner
Priorité haute ; développé. https://chateaudesavignacmona.fr/?sejourner=editorial ; version standard inchangée. Suite et simulateur existants, galerie et plan déplacés avec leurs gestionnaires, vignettes non fiables des trois suites masquées dans la variante (SAV-021), photo piscine existante vérifiée, CTA réservation. CSS/JS séparés, syntaxe et anti-Base64 ciblés réussis. Commit e07cc308f3f4cdad72c8c3716bd6a2a5ef10930d. Recette navigateur, publication, langues, réservation et validation utilisateur restent à effectuer. Reprise : lire registres, vérifier main/Pages, comparer variantes avant bascule.


## SAV-028 — 17/12/2026 — Comparaison globale A/B
Développé, priorité haute. A : https://chateaudesavignacmona.fr/ ; B : https://chateaudesavignacmona.fr/?version=B . Les cinq variantes SAV-023 à SAV-027 sont activées ensemble en B, sans redirections initiales forcées ; navigation interne conserve le paramètre. Les autres rubriques et ressources restent mutualisées, les liens de prévisualisation individuels restent disponibles. Dernier commit code 880f5031202df7fc06c7e4b65f7f79196dd2aef0. Relecture des cinq fichiers, syntaxe JS et anti-Base64 ciblé réussis. Publication Pages, navigation réelle, rendu mobile, interactions et validation utilisateur restent à vérifier. Reprise : lire les deux registres, vérifier main et Pages, tester A/B et consigner les choix avant toute bascule.


## SAV-029 — Anomalie A/B signalée par utilisateur
Priorité haute, correction candidate : cache-busting des cinq scripts éditoriaux v=028b. Activation B présente dans les cinq scripts sur main. Cause cache ou publication non confirmée ; test navigateur et Pages indispensable. A préservée. Statut : à valider.


## SAV-030 — A/B toujours identiques selon utilisateur
Priorité haute. Entrée distincte version-b.html créée, active B avant chargement des scripts avec révision 030. Ressources mutualisées, index original inchangé. Copie HTML à synchroniser si modifications ultérieures. Relecture exacte et anti-Base64 ciblé réussis. Aucun run push retourné pour les commits SAV-029 vérifiés ; publication et rendu non confirmés. Statut : correction candidate, vérifier Pages et navigateur avant validation.


## SAV-031 — Comparaison A/B : retour utilisateur du 17/12/2026
Décision : conserver les deux versions sans bascule définitive. Retour utilisateur : version B appréciée, particulièrement adaptée au PC ; photos convaincantes sur smartphone mais textes trop diffus et défilement important. Validation esthétique partielle, pas de validation fonctionnelle globale. À étudier : densité éditoriale mobile, accès rapides et parcours client ; aucune modification visuelle autorisée à ce stade. Priorité moyenne, statut à étudier.


## SAV-032 — Version C adaptative, 17/12/2026
Prototype indépendant https://chateaudesavignacmona.fr/version-c.html ; A et B non modifiées. Base B mutualisée, CSS mobile compact <=700px, grandes photos conservées, détails éditoriaux repliables sur mobile, ouverts sur PC, navigation chapitre précédent/suivant selon les cinq pages, accès rapide séjour mobile. Entrée HTML distincte à synchroniser avec B si évolution. Syntaxe JS, relecture et anti-Base64 ciblé réussis ; publication, rendu et non-régression navigateur non vérifiés. À valider avec utilisateur. Reprise : lire registres, comparer A/B/C sur PC et smartphone, vérifier parcours et déploiement avant adoption.


## SAV-033 — Navigation narrative C
Suppression des chapitres numérotés et du raccourci séjour en haut des pages C. Accueil : ajout lien château en fin ; château/parc : transitions existantes conservées ; séjour : réservation conservée et ajout transition événements ; événements inchangé. Frise des périodes verticale mobile, horizontale PC, données historiques conservées. A/B non modifiées. Syntaxe JS et anti-Base64 ciblé réussis ; rendu et publication à vérifier. Menu supérieur découverte, inférieur services : principe validé par utilisateur.


## SAV-034 — Transitions narratives validées
Utilisateur apprécie C et valide les cinq textes proposés. Intégration dans C uniquement, CTA château/parc/suites/événements/projet, réservation et contact accueil conservés, réservation séjour et visite événements conservées. Intentions event/visit conservées. Cache révision 034, syntaxe et relecture exacte, anti-Base64 ciblé OK. A/B inchangées. Publication et tests navigateur à confirmer.


## SAV-035 — Propositions d'allègement C et visite immersive (à valider)
Retour utilisateur : accueil trop générique, supprimer les deux CTA du bandeau en conservant chevron, titre « Laissez-vous raconter Savignac-Mona », réduire sections redondantes ; château et séjour : ouvrir les pièces dans une fenêtre/diaporama avec navigation entre pièces, photos, descriptions et liens, sans défilement vers fiche distante ; parc et événements à compacter. Priorité haute pour explorateur commun et accueil, moyenne pour parc/événements. Proposition seulement, aucune modification du site. Préserver A/B, transitions SAV-034 et données/plans existants ; vérifier affectations photos SAV-021 avant affichage.


### SAV-035 — Première implémentation C validée pour développement
Révision 035 : accueil épuré (CTA haut masqués, chevron existant conservé, titre, suppression invitations/citation), parc fusionné en trois sections avec photos conservées, événements cartes compactes et textes repliables, plans château/séjour/événements : dialogue natif avec navigation pièces visibles, flèches clavier et swipe, retour focus. Les chambres conservent le lien vers leur fiche existante ; photos directes dans le dialogue et identification SAV-021 restent à faire, détails événements en fenêtre restent à faire. A/B inchangées. Syntaxe JS, anti-Base64 ciblé et relecture exacte OK. Publication, chevron, plans, dialogue, photos et non-régression navigateur à tester. Statut : prototype partiel à valider.


## SAV-036 — Corrections C et alentours
Chevron recalculé selon nav sticky/fixed ; accueil texte hôtes ouvert et CTA château seul ; chronologie regroupée en quatre périodes avec dates existantes ; art titre simplifié et noms chambres cliquables (biographies/origines exactes à documenter) ; plan titre unique ; dialogue chambres enrichi avec roomRecords et photo Klein identifiée, autres photos/équipements à confirmer SAV-021 ; alignement événements CSS ; alentours C : sélection 12 fiches JSON groupées par escapades, distances vol d’oiseau, itinéraires adresse corrigée, ancien explorateur replié. Photos touristiques avec crédits à intégrer ultérieurement, galerie conservée après lecture du code (filtres et visionneuse), audit visuel à faire. Réservation/informations chantier suivant. A/B non modifiées. Syntaxe JS et anti-Base64 ciblé OK, publication et non-régression navigateur non vérifiées.


## SAV-037 — Galerie artistique intégrée et alentours épurés
C uniquement : sélection noms remplace les deux emplacements photo sans ouvrir de fiche ; Klein 1000052554 et Saadio sm-int-7 identifiés, autres affectations et deuxième photo à compléter SAV-021, textes artistiques à documenter. Explorateur cartographique masqué ; sélection 12 cartes enrichie par détail DATAtourisme mutualisé, contrôle crédits/périodes et URL, pas de photo inventée. À faire priorité haute : recherche des photos autorisées pour chaque destination, illustrations thématiques générées et explicitement légendées si nécessaire, vérification des références artistiques et tests navigateur. A/B intactes. Syntaxe JS, anti-Base64 ciblé et relecture exacte OK ; publication non vérifiée.


## SAV-038 — Ergonomie C
Accueil titre sur deux lignes ; château nouvelle accroche ; paragraphes gauche château art/parc/séjour/événements ; onglets plans sans photos ; miniature du plan réel avec repère de pièce actualisé au défilement, barre basse sticky précédent/retour au plan/suivant, croix conservée ; retrait CTA parc dans séjour ; alentours trois catégories exclusives Patrimoine, Terroir et marchés, Sorties et nature (aucune ouverte initialement, pas de restaurants inventés). A/B intactes. Syntaxe JS, relecture exacte, anti-Base64 ciblé OK. Tests navigateur, position du repère, barre sticky et publication à confirmer. Photos et données artistiques SAV-037 restent ouvertes.

## 20/12/2026 — SAV-039 : trois portails Savignac
L'utilisateur a transmis `Portail-Visiteurs-Savignac-Mona-V1.5 (1).html`, `Portail-Proprietaires-Savignac-Mona-V1.html` et `portail-maitre-v5.html`. Le dernier est un portail maître personnel distinct du portail développeur du château. Portail visiteur V1.5 converti localement en `portail-visiteur/index.html` et `assets/images/{logo.webp,favicon.png}` sans Data URI, lien site historique corrigé vers `/version-c.html`. ZIP local `Portail-Visiteur-Savignac-Mona-Pret-Publication.zip` préparé. **Non publié** : GitHub connector ne permet ici que les écritures UTF-8 et non les deux images binaires. Déploiement GitHub Pages à réaliser depuis le ZIP, puis tests mobile. Portail propriétaire V1 : fichier ~86,8 Mo avec ressources encodées, à découper et protéger avant publication. Portail développeur : retrouver le ZIP d'origine. Ne jamais confondre portail maître personnel et portail développeur. Les portails privés nécessitent authentification côté serveur, pas un simple écran de connexion sur GitHub Pages. Prompt reprise : « Reprendre SAV-039, publier le ZIP visiteur sous `/portail-visiteur/` sans écraser Renaissance, tester liens et mobile, puis sécuriser propriétaire/développeur avant publication. »

## SAV-039 — Livraison portail visiteur (20/12/2026)
- URL : https://chateaudesavignacmona.fr/portail-visiteur/ ; dépôt `main`, sous-répertoire `portail-visiteur/` créé (commit `93bc809d05db93b2d1f0bec14ac65e5690647e6b`).
- L'utilisateur a téléversé le contenu de `dist/` dans `portail-visiteur/` puis confirmé l'affichage du portail en production (« C'est bon, ça fonctionne »).
- Contrôlé via GitHub : `portail-visiteur/index.html`, `manifest.webmanifest`, `sw.js` présents ; icônes et logo référencés, lecture binaire non disponible via connecteur. `dist/` encore présent, à supprimer après recette.
- **Statuts distincts** : publication et affichage validés par utilisateur ; installation PWA mobile, fonctionnement des liens, intégrité de toutes les ressources et contrôle anti-Base64 global non encore validés.
- **Prochaine action** : contrôler PWA et liens, nettoyer `dist/` seulement ensuite, puis traiter portails privés propriétaire/développeur sans exposition publique.
- **Prompt de reprise complémentaire** : « Reprendre SAV-039 : portail visiteur en ligne et affichage confirmé ; tester installation PWA et liens, vérifier ressources et supprimer `dist/` après contrôle. Préserver Renaissance. Préparer séparément propriétaire/développeur avec authentification réelle. »

### Validation utilisateur PWA — 20/12/2026
L'utilisateur confirme « C'est bon, tout fonctionne, le PWA fonctionne bien. C'est parfait ». Le portail visiteur V1.5 PWA est publié sur https://chateaudesavignacmona.fr/portail-visiteur/ ; affichage et installation PWA validés par utilisateur sur son appareil. **Version fonctionnelle à préserver**. Ne pas modifier le portail sans besoin. Ancien `dist/` à nettoyer ultérieurement après vérification ; tests automatiques exhaustifs non attestés. Prochaine étape éventuelle : nettoyage ciblé puis portails propriétaire/développeur sécurisés.

### Nettoyage de l'ancien répertoire — 20/12/2026
Après accord explicite utilisateur, suppression GitHub des 9 fichiers `dist/` (destinations.js, index.html, manifest.webmanifest, sw.js, logo-visiteurs.webp et 4 icônes PNG). Chaque équivalent sous `portail-visiteur/` avait été confirmé présent avant suppression. Aucun changement de code du site Renaissance ni du portail visiteur. Git conserve l'historique pour restauration ; contrôle de production après nettoyage à effectuer si besoin.

## SAV-040 — Prévisualisation B du portail visiteur (20/12/2026)
- Dossier séparé : `portail-visiteur-b/index.html` + `version-b.css`, URL https://chateaudesavignacmona.fr/portail-visiteur-b/.
- Reprise exacte du HTML fonctionnel de V1.5 ; liens vers `../portail-visiteur/destinations.js`, `../portail-visiteur/logo-visiteurs.webp` et icônes existantes. Aucune image Base64 ; PWA V1.5 originale préservée. Aucun SW enregistré par la prévisualisation.
- Ajustements : réduction du logo et des espacements, boutons compacts, réseaux sociaux côte à côte, pied de page contacts en une ligne, retrait du texte long.
- **Statut** : développé et commité, pas encore validé par utilisateur en navigateur. Ne pas remplacer `/portail-visiteur/` avant confirmation explicite.
- **Prompt de reprise** : « Comparer sur smartphone `/portail-visiteur-b/` et `/portail-visiteur/`, corriger si nécessaire, puis promouvoir B seulement sur validation ; préserver la PWA et l'historique Git. »

## SAV-041 — Version C (20/12/2026)
Retour utilisateur sur B : trop épurée, contenu tassé en haut, grand vide avant pied de page. Nouvelle prévisualisation séparée `portail-visiteur-c/index.html` + `version-c.css`, URL https://chateaudesavignacmona.fr/portail-visiteur-c/. Réutilise les ressources et `destinations.js` du portail officiel par chemins relatifs, sans Data URI/Base64 ; pas d'enregistrement de service worker. Rééquilibrage par flex vertical, logo agrandi, espacement boutons et contact compact. Version officielle V1.5 et version B non modifiées. **En attente de recette smartphone et validation utilisateur.** Prompt de reprise : « Vérifier SAV-041 sur smartphone, comparer C à B et V1.5 ; ajuster C sans modifier PWA officielle avant validation explicite. »

### SAV-041 — Itération après capture (20/12/2026)
L'utilisateur demande : réduire l'espace entre Bienvenue et premier lien, aérer le bas, bouton « Contactez-nous », titre « Portail visiteurs », supprimer le badge de version. Changements commités uniquement dans `portail-visiteur-c/index.html` et `version-c.css`. Les libellés vus dans les captures (« Visiteurs portail », « Appelant ») ne correspondent pas au HTML source (« PORTAIL VISITEURS », « Appeler »), ce qui suggère une traduction automatique du navigateur à confirmer. Attendre validation sur smartphone ; PWA V1.5 inchangée.

### SAV-041 — Promotion officielle de C (20/12/2026)
L'utilisateur autorise explicitement l'officialisation de C. Commit `702b4058783d324752082f46d3f494fa683bd331` ajoute `portail-visiteur/version-c.css`, commit `8a450852f57120ec706c83404ba84a8be3f57c9e` remplace `portail-visiteur/index.html` par le rendu C, avec chemins locaux corrigés, manifeste et service worker réactivés. URL officielle inchangée : https://chateaudesavignacmona.fr/portail-visiteur/ ; prévisualisation `/portail-visiteur-c/` conservée. Contrôle statique OK ; déploiement CDN et fonctionnement sur smartphone non encore attestés. Retour arrière possible via historique Git. Prochaine étape : vérification navigateur/PWA utilisateur, puis portail propriétaire sécurisé.

## SAV-042 — Préparation portail propriétaire (20/12/2026)
Source locale retrouvée : `Portail-Proprietaires-Savignac-Mona-V1.html` (~83 Mo). Audit : 37 images Base64 en Data URI et 37 scripts `application/octet-stream` intégrant des ressources encodées (PDF, images, SVG, etc.). Les scripts métier utilisent `document.getElementById(id).textContent` et `atob()` pour lire ces ressources. Une extraction brute casse ces fonctions ; adapter la logique de chargement à des chemins relatifs et effectuer une recette. Aucune publication GitHub publique effectuée. Prévoir accès réellement privé, puis définir utilisateurs autorisés. Prompt de reprise : « Reprendre SAV-042 : refactoriser les blobs Base64 (images et documents) en assets externes avec adaptation du code de chargement, tests de non-régression, hébergement privé/authentification réelle ; ne jamais publier le contenu brut sur GitHub Pages public. »

## SAV-042 — Passage au nouveau fil : décisions finales (20/12/2026)
- Utilisateurs **exclusifs** : Maggy, Bruno et Sylvain ; authentification individuelle et contrôle effectif d'autorisation.
- Stockage des documents : **premier Drive personnel de Sylvain**, différent de l'espace ATC Documents. Créer un dossier privé `Savignac-Mona — Portail propriétaire` avec sous-dossiers adaptés, sans partage public, accès nominatif limité aux trois personnes. Vérifier compte et droits du connecteur avant toute création.
- Source : portail propriétaire V1 HTML autonome d'environ 81-83 Mo avec PDF/images/autres fichiers encodés en Base64, dont scripts métier utilisant des blobs embarqués. Refactoriser les documents en ressources Drive et les autres médias en fichiers externes ; adapter les accès JS ; ne jamais publier PDF privés ni contenu sensible sur GitHub public.
- Déploiement envisagé : `https://chateaudesavignacmona.fr/portail-proprietaire/` sous réserve d'une architecture assurant une vraie confidentialité ; GitHub Pages public seul ne protège pas des fichiers privés.
- Préserver site Renaissance et portail visiteur officiel version C PWA à `/portail-visiteur/`. Version propriétaire non publiée. Pas de branches, préserver retour arrière et tests.
- **Prompt de reprise** : « Reprendre SAV-042 Portail propriétaire Savignac-Mona. Lire en priorité REGISTRE-A-FAIRE.md et REGISTRE-REPRISE.md dans didoun31770-ui/savignac-renaissance, vérifier le dépôt et les connecteurs. Source Portail-Proprietaires-Savignac-Mona-V1.html (~81 Mo) : retrouver fichier dans conversation/Library, extraire PDF et médias Base64, migrer documents privés vers un dossier du premier Google Drive personnel (pas ATC Documents), permissions exclusives Maggy, Bruno, Sylvain. Concevoir authentification réelle avant publication privée, préserver le site Renaissance et le portail visiteur PWA version C, éviter Base64 et régressions. Travailler directement sur main seulement pour fichiers non sensibles, actualiser registres. »


## SAV-042 — Reprise vérifiée du 20/12/2026
- **Sources lues** : `REGISTRE-REPRISE.md`, `REGISTRE-A-FAIRE.md`, entrée SAV-042 ; GitHub accessible en administration, dépôt PUBLIC `main`. Dernier état initial identifié : commit `05ab72ee4b5362d5bebe110eb5a813afdd23e351` (avant mises à jour de la présente reprise).
- **Prototype de référence localisé dans bibliothèque ChatGPT** : `Portail-Proprietaires-Savignac-Mona-V1.html` (86 794 921 octets, SHA-256 `e488ac54646284090625d174965485a1bf75a6fae4a008497a92b4c1c014ffdf`). Source préservée, jamais publiée sur GitHub.
- **Audit réel** : 39 scripts dont 37 blocs de ressources, 2 scripts métier ; 4 PDF, 31 autres ressources logos, 36 balises images Base64 et 26 images uniques ; deux sources HTML intégrées (`visitor-source`, `logo-atelier`) exclues de l'archive extraite car elles requièrent un nettoyage interne. Fonctions critiques existantes : réglages, mémos/tâches, navigation, aperçu visiteurs, galerie logos, sélection multiple, copie, partage, téléchargement ZIP, générateur de logos.
- **Extraction locale réalisée** : archive `SAV-042-extraction-privee.zip` (53 027 220 octets), aucun fichier Base64 dans les sources du paquet, empreintes détaillées dans `inventaire-SAV-042.json`, ZIP testé OK, PDF testés lisibles. Ces fichiers restent locaux à la conversation, ni transférés sur Drive ni déployés.
- **Drive personnel** : connexion explicitement sélectionnée et vérifiée pour le compte personnel ; dossier `Savignac-Mona — Portail propriétaire` créé dans le dossier `CHATEAU SAVIGNAC-MONA`, avec quatre sous-dossiers thématiques. Permissions vérifiées : propriétaire seulement, `shared=false`. Aucun droit Maggy/Bruno créé car adresses non encore établies.
- **Sécurité** : GitHub Pages public reste inadapté au contenu confidentiel. Ne pas modifier le site Renaissance, le portail visiteur C/PWA ou les autres applications. Étudier Cloudflare Worker côté serveur + Firebase Auth (vérification JWT, UID autorisés) et Drive nominatif ; route `/portail-proprietaire/` à valider selon DNS/routage, préférer un hôte privé dédié si nécessaire.
- **Reprise immédiate** : retrouver l'original dans la bibliothèque, consulter l'inventaire d'extraction locale si disponible, préparer téléchargement sécurisé/versement Drive des PDF/graphismes, refactoriser les scripts sans Base64, tester les fonctions galerie/ZIP et auth, publier seulement après tests anonymes/directs et recette. Toute opération non exécutée reste à faire.


## SAV-042 — Résultat actualisé du 20/12/2026 (Drive + refactorisation)
- **Les deux sources HTML du portail propriétaire sont binaires identiques** : `Portail-Proprietaires-Savignac-Mona-V1.html` et `Portail-Proprietaires-Savignac-Mona-V1(1).html` ; 86 794 921 octets ; SHA-256 `e488ac54646284090625d174965485a1bf75a6fae4a008497a92b4c1c014ffdf`.
- **MIGRATION DOCUMENTAIRE EXÉCUTÉE** : Drive personnel référencé dans les échanges, compte vérifié. Transfert des 4 PDF, 31 logos et 27 images différentes ; inventaire JSON ; fichier `SAV-042-code-seul-PRIVE.zip` et rapport `etat-SAV-042.md`. Répertoires et effectifs contrôlés par relecture Google Drive ; pas de partage public. Aucune donnée transférée sur le Drive Atelier, ni sur GitHub.
- **Prototype de travail multifichier, uniquement local dans la conversation** : `SAV-042-prototype-multifichier-PRIVE.zip` (environ 53 Mo d'assets, index HTML 17 378 octets, CSS et scripts séparés). Scan de tout code source et SVG sans Data URI / images Base64 et chemins référencés existants. La galerie conserve 35 cartes, et `selectedZip` a été exécuté/testé avec deux fichiers byte-identiques aux originaux. `node --check` réussi sur les deux JS.
- **Fonctions explicitement non validées** : copie/partage natif et autres interactions en navigateur ; test Chromium local empêché par une politique d'environnement. Le générateur de logos est momentanément remplacé par un état d'indisponibilité explicite, sa migration reste obligatoire. La consultation du portail visiteur utilise le site public officiel au lieu de sa copie historique incluse.
- **Sécurité non implémentée** : ni Firebase Auth ni Worker de publication privé en place pour ce portail. Ne jamais déposer le paquet sur GitHub Pages public. Le routage sur `/portail-proprietaire/` n'est pas résolu sans changement de routage de l'apex ; hébergement privé sur origine dédiée recommandé pour préserver Renaissance, sous réserve d'étude du DNS. Rien publié ni validé par utilisateur.
- **Prochaine action** : achever adaptation du générateur et de la liaison Drive pour UI, établir les UID Firebase des seuls Maggy/Bruno/Sylvain et leurs accès nominatifs, développer Worker contrôlant toutes les routes/ressources, puis recette réelle et publication. Tous les autres projets restent inchangés.


### SAV-042 — Correctif de format des ressources, 20/12/2026
Le fichier historique nommé `original_intact.png` contient en réalité des octets JPEG ; extraction conservatrice en `original_intact.jpg`, référence et MIME corrigés dans le code local. Archive privée `SAV-042-code-seul-PRIVE-v0.2.zip` transférée dans les archives du Drive personnel, V0.1 conservée pour traçabilité et **dépassée**. Vérifications `node --check`, chemins et ZIP multisélection réussies après correction. Navigateur réel et sécurité serveur toujours non validés.


### SAV-042 — Stockage opérationnel ATC : intégrité du transfert validée le 20/12/2026
- Décision actualisée : l'utilisateur a transféré lui-même l'extraction dans le Drive Atelier des Curiosités, désormais répertoire de référence pour le portail propriétaire. La copie du Drive personnel est conservée ; ne pas la supprimer. Cette décision remplace le choix initial du Drive personnel comme stockage opérationnel.
- Contrôle effectif via connecteur ATC : 4 PDF, 31 logos, 27 ressources d'interface (62/62 fichiers, 58 856 675 octets) présents dans leurs dossiers attendus, sans écart de chemin ni de taille avec l'inventaire SHA-256 transféré ; 62/62 empreintes SHA-256 Google Drive concordantes. Les 62 fichiers sont non partagés, propriétaire ATC seul ; dossier racine non partagé. Aucun identifiant Drive privé ni document publié dans ce dépôt public.
- Reste à faire : définir et configurer les accès individuels des trois personnes autorisées, liaison applicative et contrôle serveur, migration du générateur de logos, tests de sécurité/fonctionnels et recette avant publication. Aucun droit modifié ni portail publié à ce jalon. Ne pas modifier les autres applications ou leurs infrastructures OAuth.


### SAV-042 — Identités et contrôle serveur, 20/12/2026
- Adresses individuelles confirmées par Sylvain ; identité administrateur existante retrouvée dans Firebase ATC Portails. Les deux autres comptes ne figurent pas dans la liste actuelle du projet ; UID à obtenir après inscription et vérification email. Les coordonnées restent privées.
- Module local indépendant dérivé du contrôle Papa, avec exactement trois UID et emails vérifiés, refus si configuration incomplète. Tests unitaires simulés 13/13 réussis (anonyme, autre compte, UID divergent, compte non vérifié/désactivé, jeton expiré/révoqué, erreur fournisseur, etc.), contrôle syntaxe et ZIP réussis. Aucun compte créé, aucune permission Drive modifiée, aucun Worker déployé. Ce module n'est pas encore intégré aux routes ni testé avec Firebase réel.
- À faire : onboarding individuel et validation UID, session et liaison aux routes privées et Drive, déploiement isolé et recette. Ne pas modifier Papa/Ispagnac ni publier les fichiers privés.


## SAV-039 — Photothèque authentique (23/12/2026)
- Dépôt manuel utilisateur vérifié : 79 WebP + 79 miniatures, paires complètes, Aude exclue, Comte 8 chambre + 3 SDB. Catalogue dédié version C, chemins relatifs. Versions A/B non modifiées.
- Intégration : galeries chambres, suites, galerie générale et sélection artistique ; salle de bains privative distincte. Contrôle statique des chemins du catalogue et absence de Data URI dans le nouveau catalogue. Recette navigateur, vérification crédits et affectation des espaces communs aux plans restent à faire ; publication à confirmer.
- Reprise : vérifier le dernier commit et GitHub Pages, tester version-c.html sur PC/mobile, contrôler les galeries et compléter les espaces communs et crédits sans toucher A/B.


### SAV-039 — Sélection éditoriale (23/12/2026)
- Planches contact examinées : sélection des vues complémentaires, priorité aux luminaires allumés ; conservation de toutes les ressources originales dans GitHub. Catalogue public C réduit de 79 à 43 vues. Aucun fichier image supprimé. Versions A/B intactes.
- Contrôle statique : chaque entrée sélectionnée provient du catalogue précédent ; miniatures conservées. Recette navigateur et validation utilisateur à faire. Crédits et plans des espaces communs restent à vérifier.


## SAV-043 — 23/12/2026 — Version C officielle
- Validation utilisateur : publier C à la racine du domaine officiel https://chateaudesavignacmona.fr/.
- Réalisé sur main : index.html identique à version-c.html, commit `e7eb42b40bf932ccb864f506ef085a961ea8381f`, blob `eedb36724b2020363c55d3cdc31e0351108774a2`. Ancien index récupérable dans Git (blob `58e78a08dd6f326dfee6af019a277e299bb710fb`). A/B, C directe et portails non modifiés.
- Contrôles réussis : relecture du blob, existence et scan anti-Base64 des 15 dépendances CSS/JS/manifeste directes et du HTML. Recette navigateur, médias, liens exhaustifs et déploiement public non vérifiés.
- Priorité haute : confirmer GitHub Pages et tester PC/mobile, galeries, réservation et navigation. Reprise : lire les deux registres, vérifier main et le domaine, conserver C comme référence officielle sans réécrire les versions A/B.


### SAV-043 — Correctif accueil officiel, 23/12/2026
Utilisateur confirme la présentation PC à `/?utm_source=chatgpt.com&version=B` (« L’art de vivre au château »). Le paramètre B active les modules éditoriaux partagés par C, ce n'est pas une branche. Commit `4b7512f1640b2cb4c63fdc408c764b3ed9e65175` : index officiel conserve cette activation, harmonise les deux titres de repli et renouvelle les références des scripts éditoriaux et CSS/JS C (v043). A/B/C directes et portails inchangés. Relecture et scan anti-Base64 HTML réussis ; dépendances identiques au contrôle précédent. À faire : vérifier déploiement public, démarrage APK (URL réelle ou contenu embarqué), recette mobile et PC ; ne pas déclarer APK corrigée sans essai utilisateur.


## SAV-044 — Refonte fiches chambres (23/12/2026)
- Réalisé : index officiel, galerie immersive, miniatures, navigation tactile, cartes chambres associées, disposition responsive, accès depuis plans par libellé. Commits d2c3992989992bd024cc5d4350fbbabd958c0afc et 1a988f3b392a21cf9937f1c51e56448eac19d5a4. A/B/C historiques et ressources inchangées.
- Contrôle anti-Base64 image réussi avant écriture. Recette navigateur et syntaxe complète non réalisées ; utilisateur assure la recette PC/mobile/APK. Priorité haute : vérifier les sept chambres, plans, galerie, fermeture et salle de bains Comte. Retour arrière : index précédent blob 06f06c17a77f4d91e4371cfac02de748e70ead50.
- Reprise : lire les registres, vérifier main et le déploiement, corriger les anomalies signalées sans refaire la conception.


## SAV-045 — Plans et salles de bains
- Réalisé sur main : commit 8b2932ea9c2cb7f0a471fa00e156858aeef44ab1. Plan ciblé par suite et chambre, défilement après rendu avec compensation bandeau ; bouton salle de bains dans les sept fiches et trois cartes suites. Catalogue authentique : Comte 3, Est 2, deuxième étage 4 vues. Aucun média ajouté.
- Contrôles : relecture et anti-Base64 image. Recette utilisateur à faire (plan exact, galerie, retour, PC/mobile), déploiement non vérifié. Retour arrière blob c096582a2de791da598c3a0a30f29be27b17d8f1. Reprise : lire registres, vérifier main, corriger selon recette.


## SAV-046 — Miniatures salles de bains dans la visite interactive
- Réalisé : version-c.js associe les trois salles de bains aux cibles sdb-comte, sdb-r1, sdb-r-2 et réutilise v3MountStrip. Cache index v046. Commits ff705a946b7e0245e2521698f7f7242bc72bff37 et 0d4d34276572ccc69a28d028153579207ebf5e24.
- Contrôle anti-Base64 image effectué. Recette utilisateur : ouvrir les trois salles de bains depuis les plans, tester miniatures et navigation précédente/suivante. Déploiement et navigateur non vérifiés. Reprise : lire registres et vérifier main avant correction.


## SAV-047 — Navigation sans empilement
- Réalisé : index officiel ferme la fiche chambre avant ouverture de la salle de bains, retour explicite chambre et plan, galerie à gauche et texte à droite sur PC, hauteur photo limitée. Commit 3d90aa16a8cea72ec635b829f78d481a6c951c8f. Deux dialogues distincts mais non superposés ; onglets permanents non implémentés.
- Contrôle anti-Base64 image réussi. Recette PC/mobile et propagation à vérifier. Retour arrière : index blob 6e85078dd94fa2b016505754b046608cadee51fa. Reprise : lire registres, vérifier main et retours utilisateur.


## SAV-048 — Explorateur unique des suites
- Maquette interactive validée par Sylvain. Réalisé : index officiel, dialogue unique, onglets chambres/salle de bains/plan réel avec repères, galerie tactile, accès cartes et plans. Commit f0136af3a5242ae0940894257e0f5146dca057bb. Agrandissement intégré par changement de cadrage, pas de fenêtre supplémentaire. Ancien code conservé pour compatibilité, version historique inchangée.
- Contrôle anti-Base64 image et relecture GitHub réussis. Recette navigateur, syntaxe exhaustive et propagation non vérifiées. Retour arrière blob b0670dd3362c2c6f08496a3f90f85374ce2aea44. Reprise : lire registres, vérifier main, tester les trois suites et corriger les anomalies signalées.


## SAV-049 — Cartes suites compactes
- Maquette validée. Index officiel : trois vues maximum par suite, une grande et deux petites dont salle de bains si disponible ; diaporama complet à la demande avec dédoublonnage des cibles suite/chambres/SDB ; accès explorateur. Schémas existants conservés. Commit c8a574543f3b93e2f823762bfa00730e16730e2f.
- Contrôle anti-Base64 image et relecture GitHub. Recette à effectuer : alignement trois cartes, photos et boutons PC/mobile, propagation. Aucun nouveau média. Retour arrière blob 68d2480d2152af3ff9cfec5996d785f72013a89b. Reprise : lire registres et vérifier main.


## SAV-050 — Clic cartes événements
- Index officiel : clic couverture ou zone non interactive de carte déclenche le bouton détail existant ; galerie interne, liens et détails conservés. Contrôle anti-Base64 image réussi. Recette des quatre cartes et propagation à vérifier. Retour arrière blob b80a575cfe6206cd7fde768ee0b35ddc1b9760b2.


## SAV-051 — Refonte éditoriale Séjourner et Événements
- Proposition globale validée. Index officiel : titres éditoriaux, cartes suites allégées, suppression simulateur et répétitions de privatisation, plans via explorateur, quatre univers événementiels alternés, capacités regroupées, contact conservé. Photographies existantes réutilisées. Commit 9828d2beecb448c67f509f8bae47b068c18a40ce.
- Contrôle anti-Base64 image et relecture GitHub. Recette PC/mobile, syntaxe exhaustive, accès explorateur et quatre fiches, propagation à vérifier. Les fiches événementielles détaillées restent à auditer pour répétitions. Retour arrière SAV-050 blob 64bbc935d893ad5eaf6a42b32cc5fd98090f1e53. Reprise : lire registres, vérifier main, corriger selon recette.


## SAV-052 — Chevron et PWA
- PWA : utilisateur confirme le bon site après désinstallation/réinstallation Chrome le 24/12. Régression chevron signalée sur mobile : titre et photo masqués par mast sticky. Correction index officiel : interception commune avant version-c.js, hauteur complète mast + marge 16 px, repli handler local corrigé. Commit 9c4b905d521b06620606ab1d76b0276f6003a0ff. Relecture et anti-Base64 OK. Recette PC/mobile toutes rubriques et propagation à vérifier (P1). Retour arrière blob e568954b40b7a126faed35503eb6033fcbcf916b. Reprise : lire registres, vérifier main et recette chevron.


## SAV-053 — Version visible temporairement
- Badge SAV-053 discret sous langue/paramètres, commun à toutes les pages du site officiel. Commit 8223f270102e760e0154a516c83bd60b4c38f9b3. Relecture et anti-Base64 OK. À chaque livraison incrémenter le badge ; retirer après validation finale utilisateur (P2). Recette visuelle PC/mobile et propagation à vérifier. Retour arrière blob 09d9b278fd2bb1e92ec581fb73d0a194a62c988e. Reprise : lire registres, vérifier main et badge.


## SAV-054 — Photo introduction accueil
- Choix utilisateur : vue aérienne sm-int-1.webp (identité visuelle vérifiée sur fichier original GitHub), remplace uniquement sm-int-2 dans eh-story. Couverture et autres photos inchangées. Script partagé accueil éditorial B/C ; index officiel badge SAV-054 et cache script v054. Commits 08fe0d907ab0653e55f43737f0d98084f2b088fc et 1ec050da32b7eb81ae2a26cf57b40698c30e8f45. Relecture et anti-Base64 OK ; recette visuelle et propagation à vérifier. Autres photos à examiner progressivement avec utilisateur. Reprise : lire registres, vérifier main, poursuivre choix photo par photo.


## SAV-055 — Doublon jardins
- Utilisateur demande retirer photo 8 carrée, garder 26 portrait. Identification visuelle originale 1000053524.webp confirmée. Filtre galerie officiel exclut cet ID, fichier conservé pour illustrations existantes et retour arrière. Autres images inchangées. Badge SAV-055. Commit 0672dd78e226e83022025696169ee904336b9388. Relecture anti-Base64 OK. Recette galerie 118 attendues, présence portrait et propagation à vérifier. Reprise : lire registres, vérifier main, poursuivre dédoublonnage sur validation utilisateur.


## SAV-056 — Doublon vue aérienne
- SAV-055 propagation PWA validée par utilisateur. Galerie Toutes reconstruite : 118 entrées, n°2 1000051409, n°45 sm-int-1, doublon confirmé visuellement. Exclusion du premier de la galerie uniquement, second et accueil préservés. 117 attendues. Badge SAV-056, anti-Base64 et relecture OK. Commit ae16935206681904f88a09a05f5a283e2de80351. Recette publique à confirmer. Reprise : lire registres, vérifier main, poursuivre sur numérotation actualisée.


## SAV-057 — Doublon petit déjeuner
- Numérotation SAV-055 confirmée : 59 sm-int-16 paysage et 60 sm-int-17 portrait, comparées visuellement. Exclusion galerie uniquement de sm-int-16 ; conservation des fichiers et autres illustrations. Corrections SAV-056 préservées, 116 photos attendues. Badge SAV-057, relecture et anti-Base64 OK. Commit 18cf3d8fa9b60d4e15ce4e94c3d01c743bfeeca7. Recette publique à confirmer. Reprise : lire registres, vérifier main, poursuivre sur numérotation actualisée.


## SAV-058 — Galerie et accroche château
- SAV-055 n°21 1000076372 conservée, n°64 sm-int-21 exclue galerie, comparaison visuelle OK. 115 photos attendues. Accroche ce-lead retour après virgule, script v058, badge SAV-058. Relecture et anti-Base64 OK. Recette publique à confirmer.
- P1 EN ATTENTE : couples SAV-055 25/53 et 56/60 ne correspondent pas visuellement dans la reconstruction (jardin/chambre et fenêtre/table). Ne rien supprimer sans captures ou identification fiable. Reprise : lire registres, vérifier main, identifier les doublons restants et vérifier rendu accroche.


## SAV-059 — Phocéa
- Information confirmée par utilisateur : nom de chambre en référence à Marseille où les propriétaires ont vécu, non à un artiste. Retrait du paragraphe et des boutons de la seule rubrique artistique du château. Autres fiches et plans préservés. Badge SAV-059, script v059, relecture et anti-Base64 OK. Commit 7c8de17329794872a1dddf1cfcc4c169ba15dab0. Recette publique à confirmer. Reprise : lire registres, vérifier main et rendu, doublons SAV-058 toujours en attente.


## SAV-060 — Visite patrimoniale
- Validation utilisateur : préserver narration château → parc → séjourner ; aucun CTA supplémentaire. Plans authentiques conservés, zones stay exclues uniquement du plan Le château (chambres et SDB), RDC interactif conservé, répertoire vide et détails initiaux masqués, sous-onglets ailes et version locale retirés du parcours patrimonial. Zoom/plein écran conservés pour lisibilité. Autres plans et CTA parc inchangés. Badge SAV-060, relecture et anti-Base64 OK. Commit 664c27524e22e9fbee7237f49faf2d8187a6ac23. Recette navigateur et propagation à confirmer. Reprise : lire registres, vérifier main, tester étages et parcours.


## SAV-061 — Recentrage des plans
- Sélection étage/suite et bouton Explorer : alignement des onglets principaux sous le bandeau mesuré dynamiquement (8 px), après rendu, sans déplacement en plein écran ; respect réduction animations. Applicable au module partagé, pas aux clics ouvrant des fiches. Badge SAV-061. Relecture et anti-Base64 OK. Commit 897dbf86e5e5ee97692394e67e11ecb85b3cae82. Recette réelle PC/PWA et propagation à vérifier. Reprise : lire registres, vérifier main, tester alignement des étages.


## SAV-062 — Transition parc vers séjourner
- Titre validé : « Le charme d’une nuit au château. » dans parc-editorial.js et version-c.js ; texte secondaire et bouton inchangés. Nuitées sans accès aux salons et cuisines privés, éviter toute promesse d’appropriation du château. Badge et scripts v062. Relecture et anti-Base64 OK ; propagation et recette visuelle à confirmer. Reprise : lire registres, vérifier main et poursuivre recette.


## SAV-063 — Refonte Séjourner
- Validation utilisateur : organigramme Comte, Aile Est (Klein, Saadio, Phocéa), second étage (Cristalli, Picabia, Sol LeWitt), salle de bain exclusive par suite ; aucun total de sept chambres dans le titre. Simulateur existant restauré avant les cartes, défaut 2 personnes, choix 2/4/6 ; mention limite cinq chambres occupées et 15 personnes simultanément. Cartes mobiles panorama tactile de trois aperçus, caractéristiques et boutons compacts ; mosaïque PC conservée. Suppression rappel redondant. Badge SAV-063. Commits 90c73f43cf16ca6b74c0c59794dd2a4c5613cfdb et 534c929c2acc275d54e5cc5cbe854a21f4c8b400. Relecture et anti-Base64 OK, aucune nouvelle ressource graphique. P1 À TESTER : affichage PC/PWA, simulateur, navigation tactile, explorateur et propagation. P1 À FAIRE : vérifier application effective des plafonds dans centrale de réservation et conformité assurance/réglementation ; pas de changement moteur de réservation dans cette livraison. Reprise : lire registres, vérifier main, recette SAV-063 et doublons en attente SAV-058.


## SAV-064 — Repères patrimoniaux des suites
- Correction de SAV-060 : repères nominatifs statiques sur les plans du premier et second étage, positions reprises des coordonnées existantes. Comte, Aile Est, second étage ; aucun bouton ni data-room sur ces repères. RDC inchangé. Fiches accessibles uniquement dans le parcours prévu. Badge SAV-064. Commit ec50f1e05f8ac00f101cebb37d337f32d5b2599a. Relecture et anti-Base64 OK. P1 À TESTER : visibilité, zoom, plein écran, absence d'ouverture de fiche, propagation PC/PWA. Reprise : lire registres, vérifier main, poursuivre recette SAV-063/064.


## SAV-065 — Organigramme Séjourner
- Intitulés Chambre du Comte, Chambre Klein, Chambre Saadio, Chambre Phocéa, Chambre Cristalli, Chambre Picabia, Chambre Sol LeWitt. Deux lignes centrées sur mobile. Structure et simulateur inchangés. Commit 63d2b3cacad9e169293f4baee028986d90e71206. Relecture et anti-Base64 OK. À vérifier : rendu mobile/PC et propagation PWA.


## SAV-066 — Fiches chambres
- Suppression de « sans cloison intermédiaire » dans Klein. Commit 7c14f97d6e270f6d82fd7a9f42cdcd8b8aa7d477. Relecture et anti-Base64 OK ; propagation à vérifier. À FAIRE : enrichir les sept fiches, confirmer literie et équipements chambre par chambre, valider textes avant publication.


## SAV-067 — Chambre Klein
- Descriptif enrichi, lit king size demandé, salon et bureau, 45 m². Commit 4b3495f8620589934d65eebe8a2b8137bbc8ddfe. Relecture et anti-Base64 OK. Recette visuelle et confirmation dimensions literie à faire. Autres chambres à traiter individuellement.


## SAV-068 — Référentiel chambres validé par Sylvain
- Source officielle : https://maggyjulia.wixsite.com/savignacmona/nos-suites ; prime sur estimations mémoire. Comte 20 m² queen 160×200 ; Klein 46 m² queen 160×200, salon bureau, ne pas afficher télévision ; Saadio 27 m² queen 160×200 ; Phocéa 20 m² double 140×200 ; Cristalli 39 m² queen 160×200 ; Picabia 24 m² king 180×200 séparable 2×90×200 (page générale retenue malgré contradiction fiche) ; Sol LeWitt 34 m² queen 160×200. Surfaces salles de bains non modifiées en attente arbitrage. Descriptifs éditoriaux à poursuivre. Commit 8c42e79f17d24f8c5aba30e1a3c410ed8543754f. Relecture et anti-Base64 OK ; recette et propagation à vérifier.


## SAV-069 — Suite Aile Est
- Textes Saadio et Phocéa validés par Sylvain et intégrés, caractéristiques cheminée et Wi-Fi ajoutées au bandeau existant. Klein conservée (référence SAV-068, sans télévision). Phocéa : hommage à Marseille, pas un artiste. Photos et navigation inchangées. Commit a84ec5e3cc40a116b2e27a6ab021c4ae2031090a. Relecture et absence de data:image vérifiées. Recette PC/PWA et propagation à vérifier ; poursuivre salle de bains Aile Est, second étage et Comte. Reprise : lire les deux registres et vérifier main avant modification.


## SAV-070 — Salle de bains Aile Est
- Validation Sylvain : 8 m² (Wix), douche vitrée, sèche-serviettes, lavabo, WC suspendu, usage exclusif. Descriptif intégré au dialogue de suite, bandeau existant conservé. Autres salles de bains et photos inchangées. Commit 73df8c3c7ba18a02001eb1cff886c8e0def7c867. Relecture et anti-data:image OK ; recette navigateur et propagation à vérifier. Poursuivre Cristalli, Picabia, Sol LeWitt et salle de bains second étage, puis Comte. Reprise : lire registres et vérifier main.


## SAV-071 — Suite deuxième étage
- Descriptifs validés Cristalli, Picabia, Sol LeWitt et salle de bains intégrés. Surfaces référentiel Wix 39, 24, 34 et 10 m² ; literies conservées. Équipements ajoutés au bandeau existant. Photos et navigation inchangées. Commit cec746f93f689fa4e52c9e7479daea9c8d4deffe. Relecture et anti-data:image OK ; recette PC/PWA et propagation à vérifier. Reste Comte et salle de bains. Reprise : lire registres et vérifier main.


## SAV-072 — Volumes historiques et Comte
- Plans Cadot septembre 2016, pages 3–4 : ordres de grandeur validés par Sylvain, premier étage près de 4,50 m (certaines cotes supérieures), deuxième étage environ 4 m. Descriptif Comte octogonal, bandeaux chambres, cartes suites et présentation architecture enrichis. Commit f9d3a31ea7c214485436895e965f078af0953fd0. Relecture et anti-data:image OK. Recette navigateur et propagation à vérifier ; salle de bains Comte reste à traiter. Reprise : lire les deux registres et vérifier main.


## SAV-073 — Salle de bains du Comte
- Descriptif et équipements validés par Sylvain : environ 9 m², grande douche vitrée, lavabo sur colonne, WC, usage privatif ; aucune mention du sèche-serviettes. Enrichissement éditorial des trois suites terminé. Commit ce0b1d2b60bc6714638dd8381bae1d236c4749f7. Relecture distante et anti-data:image OK ; photos et navigation non modifiées. Recette PC/PWA et propagation à vérifier. Reprise : lire les deux registres et vérifier main avant toute modification.


## SAV-074 — Simulateur interactif
- Chambres 1/2/3 sélectionnables au clic, tactile et clavier, synchronisées avec 2/4/6 personnes via le rendu existant. Salle de bains et style conservés. Commit 8e233b92228522084b11dbacc297431297ca7335. Relecture distante et anti-data:image OK ; recette PC/PWA et propagation à vérifier. Reprise : lire les deux registres et vérifier main.


## SAV-075 — Navigation des suites sur smartphone
- Maquette approuvée par Sylvain. Onglets Comte/Aile Est/2e étage, Comte par défaut, navigation précédente/suivante et geste horizontal hors galerie, accès depuis titres organigramme. Cartes existantes conservées ; PC conserve trois cartes. Commit 09ecab1705e33949b399faa260912c76ac7f195a. Relecture distante et anti-data:image OK ; tests navigateur, tactile, sticky et propagation PWA à effectuer. Reprise : lire les deux registres et vérifier main.


## SAV-076 — Allègement de Séjourner
- Suppression du bloc se-pause (photo parc/piscine et texte), conservation de l’encart final et des suites. Commit a91d56b5e9bb2c50236a4da7b9e5a557199549c0. Relecture distante et anti-data:image OK ; recette visuelle et propagation à vérifier. Reprise : lire les deux registres et vérifier main.


## SAV-077 — Couloirs et transfert des ressources (24/12/2026)
- P1 EN ATTENTE : cinq originaux Drive identifiés et téléchargés (2 R+1, 3 R+2). Transfert manuel des WebP par Sylvain prévu aujourd’hui ; vérifier les ressources réellement présentes avant intégration des onglets Couloir, tests et publication. SAV-076 conservée.
- P1 REPORTÉ — ATC-TRANSFERT : étudier une passerelle mutualisée Drive → optimisation WebP et miniatures → GitHub, authentifiée, avec contrôle d’intégrité, suppression des métadonnées sensibles et journalisation. Décision Sylvain : après livraison de Noël. Aucun développement de passerelle validé à ce stade.
- Prompt de reprise : lire les deux registres et vérifier main, inventorier les ressources couloirs réellement transférées, intégrer les onglets Aile Est et deuxième étage avant Plan, contrôler les liens et l’absence de data:image, publier SAV-077 puis effectuer la recette.

- SAV-077 — 24/12 : transfert manuel réalisé par Sylvain ; 10 WebP présents, onglets Couloir intégrés aux deux suites modulables, commit 8625ecd0c6416fa3dd3009e7f041298a25d2575a. Contrôle statique et absence de data:image OK ; recette navigateur et déploiement public à confirmer. Passerelle ATC toujours reportée.

- SAV-078 : remplacement des usages éditoriaux de 1000076420 par sm-int-28 (photo 68, tables dressées), exclusion de l’ancienne image de la galerie via filtre, original conservé. Commit c115cacf20fab3dabc5a715b36cafaae6142fdd2 ; contrôles statiques OK, recette publique à confirmer.

- SAV-079 : mosaïque événements 2×2 sous 701 px, images 4:3, descriptions masquées uniquement sur les vignettes mobiles, liens courts et fiches conservées, quinconce PC conservé. Commit 66b4a02930fedfc5a4a490cde4715bed71c61ab9. Contrôle statique et anti-data:image OK ; recette mobile/PC et propagation à confirmer.

- SAV-080 : réservation mobile compacte, suites et options dépliables, compteurs adultes/enfants reliés aux sélecteurs existants, récapitulatif sticky, palette dérivée des variables du thème actif sur PC/mobile. Moteur existant conservé. Commit 5060d82af2973d36f8cfdd57c72f5a2d9e791911. Contrôle statique et anti-data:image OK ; recette fonctionnelle et propagation à confirmer. Doublon parc signalé sur SAV-075 : identification à confirmer.

- SAV-081 : suppression du rappel « Votre suite, exclusivement à vous » sur Réserver PC/mobile et de son initialisation JS ; mentions par suite et page Séjourner conservées. Commit d8aa3ddac5a033412799e417bc915af6882015d5. Contrôles statiques OK, recette navigateur à confirmer.

- SAV-082 : accords dynamiques Adulte/Enfant selon 0, 1 ou 2, accord des compteurs de chambres et voyageurs dans les suites. Commit 3a7699fc56ae7d8e84126d12df8e853c080bacc8. Contrôle statique et anti-Base64 OK ; recette navigateur à confirmer.

- SAV-083 : parcours guidé dates (calendrier unique existant), adultes/enfants à répartir, sélection des chambres existante, bouton masqué tant que configuration invalide, récapitulatif avant formulaire existant. Maximum 14 couchages ordinaires, supplément éventuel dans la limite de 15. Commits 14cff799a8caa5b2fa0cddfd057b867f1405eea2 et 76a06d3cb5da3ec4a269d1e799def0f7f548776e. Recette navigateur et transmission non testées ; vérifier fermeture/reprise du guide, calendrier, options et récapitulatif. Contrôle anti-Base64 effectué.

- SAV-084 : photo et chevron conservés, menu tarifs/conditions/composer, guide déclenché volontairement, étape options/remarques, récapitulatif puis coordonnées. Transmission mailto existante : confirmation déclarative uniquement, aucun accusé technique. À FAIRE prioritaire : étudier endpoint sécurisé d’envoi avec confirmation serveur ; recette complète PC/mobile et préremplissage depuis Séjourner. Commits 8b48f5dc1fd170fc1ec44e1182e870a7eea3c488 et c7f5f02256f0d302286b5deceeb3509945df5997. Syntaxe JS et anti-Base64 vérifiées, déploiement public non vérifié.

- SAV-085 : prototype Worker dans services/savignac-mail, SMTP TLS 465, Turnstile, limitation, destinataire fixe. Syntaxe contrôlée ; aucun déploiement ni test SMTP. À faire : configurer secrets Cloudflare, vérifier compatibilité SMTP et réception, idempotence durable, intégrer formulaire puis recette. Site SAV-084 inchangé. Reprise : lire services/savignac-mail/README.md et les deux registres, vérifier le dépôt, déployer et tester avant intégration.

- SAV-085 : Worker créé par Sylvain sur atc-savignac-mail.wispy-dust-cc1c.workers.dev ; diagnostic éditeur TS2345 corrigé dans GitHub par allowHalfOpen:false. Déploiement corrigé et test SMTP encore à confirmer.

- SAV-085 : déploiement Worker confirmé par réponse racine ; secrets SMTP_PASSWORD et TURNSTILE_SECRET et liaison MAIL_LIMIT 8501 visibles en production (capture utilisateur). Page temporaire diagnostic-mail-sav085.html créée, clé publique Turnstile intégrée. Test SMTP/réception et propagation à confirmer. Retirer la page après recette ; finaliser idempotence avant intégration publique.

- SAV-085 — 24/12/2026 : recette réelle réussie : HTTP 200 smtp_accepted, réception du message technique confirmée par Sylvain. SMTP OVH, Turnstile et Worker opérationnels pour ce test. Restent : idempotence durable, intégration formulaire, recette et retrait diagnostic.

- SAV-087 : maquette parcours intégral en fenêtres validée par Sylvain ; dates, voyageurs, chambres, options et récapitulatif dans guide, coordonnées dans dialogue suivant sans retour volontaire à la page. Photo et menu conservés. Commits b77ae61836f09a1834d0416b442024e6ebb633e3 et b40548899a20bb336f52e1ebba3cefbb35404e83. Syntaxe et anti-Base64 vérifiés ; recette navigateur et déploiement public non vérifiés. SMTP SAV-085 testé mais intégration et idempotence encore à faire.

- SAV-088 : validation utilisateur de la refonte progressive. Commit 42054fc2d2cc32fad71f844c1162fc1bc2019ff3 : assistant plein écran (dialog natif conservé comme conteneur), progression, pied fixe, calendrier compact doré, compteurs voyageurs, retour et sortie avec confirmation native ; choix conservés en mémoire de page uniquement. Étapes 3–6 conservées, à revoir successivement. Syntaxe et anti-Base64 contrôlés ; recette réelle PC/mobile et propagation à confirmer. Retour arrière SAV-087 commit b40548899a20bb336f52e1ebba3cefbb35404e83. Reprise : vérifier les deux premières étapes avec Sylvain, puis revoir répartition SAV-089 ; SMTP et idempotence SAV-085 restent à intégrer.

- SAV-088.1 : assistant indépendant reservation/index.html, reservation/reservation.css, reservation/reservation.js ; réutilisation logique SAV-088, conteneurs section non modaux, lien depuis Composer mon séjour. CSS repris du site (nettoyage ultérieur), sortie avec confirmation et perte du brouillon explicitée ; persistance et historique étape par étape à faire. Syntaxe JS et anti-Base64 vérifiés, recette navigateur et liens publics à confirmer. Retour arrière SAV-088 commit 42054fc2d2cc32fad71f844c1162fc1bc2019ff3. SMTP direct toujours en attente. Reprise : tester dates, voyageurs, retour et préremplissage, puis SAV-089.

- SAV-088.2 : bandeaux et logos originaux repris sur assistant indépendant, navigation avec confirmation, réglage thème simplifié, calendrier compact 32 px, encadrés arrivée/départ, nuits et boutons empilés. Commits 591b293, c38b0e2, 192d4f1, ce159bf. Syntaxe JS et anti-image Base64 vérifiés sur fichiers assistant ; recette visuelle, navigation et propagation à confirmer. Retour arrière SAV-088.1 via historique. Reprise : valider étapes 1–2 puis répartition SAV-089. SMTP et persistance toujours à faire.

- SAV-088.3 : correction graphique validée pour étape 2, carte arrondie, croix alignée sur progression, espaces réduits, compteurs compacts, rappel dates discret et pluriel nuits. Bandeaux et logique conservés. Syntaxe et anti-image Base64 contrôlés ; recette smartphone et propagation à confirmer. Reprise : valider étapes 1–2 puis SAV-089. SMTP et persistance en attente.

- SAV-088.4 : structure fixe en flex, progression et navigation Retour/Quitter/Suivant, zone centrale seule défilante, étape 6 intégrée au même conteneur, correction pluriel nuits et ciblage bouton validation répartition. Commits c5e2b3a, 1acab28, c07dc8c, 862ef31 et correctif classes suivant. Syntaxe JS et anti-image Base64 vérifiés ; recette navigateur, clavier mobile et propagation à confirmer. Retour arrière SAV-088.3 via historique. Reprise : tester les six étapes et sortie, puis SAV-089. SMTP direct et persistance en attente.

- SAV-088.5 : correction CSS ciblée des trois commandes fixes (centrage horizontal et vertical, hauteur identique 42 px, marges symétriques, boutons arrondis). Logique JS inchangée. Captures SAV-088.4 : navigation inférieure du site absente, point restant à vérifier et corriger séparément. Recette visuelle SAV-088.5 à confirmer.

- SAV-089 : étapes 4–6 compactées, récapitulatif par suite, dates françaises, bandeau inférieur rétabli par CSS, défilement remis à zéro, Turnstile et SMTP direct raccordés au Worker testé SAV-085. Commits ece155b, 2594fe6, c42f430, 3177d2b. Syntaxe JS et anti-image Base64 vérifiés ; recette complète smartphone et réception réelle depuis formulaire à valider avant livraison. Audit global et changement de processus reportés après Noël sur décision utilisateur. Retour arrière SAV-088.5 via historique. Reprise : tester parcours complet et réception, corriger uniquement blocages de livraison.

- SAV-089.1 : utilisateur confirme réception SMTP réelle et parcours complet SAV-089. Trois anomalies corrigées : Turnstile interaction-only et response-field false, liste blanche des champs mail, dialogue de sortie personnalisé et suppression après succès. Commits 5610053, 9ac2579, fac3bb6, 528352a. Syntaxe et contrôles statiques réussis ; nouveau test utilisateur nécessaire. Audit global toujours reporté.

- SAV-089.2 : brouillon sessionStorage sur choix explicite, dates/voyageurs/chambres/options/remarques/étape, sans coordonnées ; bouton Réserver devient Reprendre doré, suppression après abandon ou SMTP accepté. Commits 1315a19, ec0bad1, a454ac3, 9f34532. Syntaxe et anti-image Base64 vérifiés ; recette navigation/reprise et fermeture onglet à confirmer. Audit reporté.

- SAV-089.3 : utilisateur valide reprise étapes 1–5 ; coordonnées étape 6 absentes par conception initiale. Correction : sauvegarde et restauration des dix champs autorisés dans sessionStorage uniquement, exclusion jeton Turnstile, suppression sur abandon/succès inchangée. Syntaxe et contrôle anti-image Base64 vérifiés ; recette étape 6 à confirmer.

- 24/12/2026 — SAV-089.3 : validation utilisateur de la restauration des coordonnées après reprise du brouillon. Parcours de réservation et réception SMTP précédemment validés. Version de référence pour livraison ; audit global reporté après Noël. Aucun changement applicatif.

- SAV-089.4 : passerelle événementielle conditionnelle étape 4, huit types, participants distincts des hébergés, précisions, rappel privatisation intégrale et devis. Intégration récapitulatif, SMTP et brouillon de session. Commits f33ca19, 5f74221, e24ebcb, 30f3a48. Contrôles statiques réussis ; recette smartphone avec/sans événement, reprise et réception à confirmer. SAV-089.3 conservée dans historique.

- SAV-089.5 : suppression demandée du paragraphe informatif en bas de l’étape 6. Aucun changement de traitement, SMTP ou brouillon. Syntaxe vérifiée ; affichage smartphone à confirmer.

- SAV-089.6 : confirmation après SMTP accepté personnalisée et signée Maggy & Bruno, titre coordonnées et progression masqués, retour accueil explicite. Aucun changement SMTP ou brouillon. Contrôle statique ; rendu smartphone à confirmer.

- SAV-090 : refonte Informations, accès Réserver/Événements, formulaires courts visite/question avec Turnstile et SMTP existant, téléphone, adresse visiteurs, itinéraire, panneaux pratiques et légaux conservés. Assistant événementiel embarqué conservé. Commit 51548fa. Syntaxe des scripts et absence data:image vérifiées, relecture GitHub conforme. Recette mobile/PC, liens et réception des formulaires à valider. Objet SMTP existant reste Demande de séjour au château ; nature réelle en première ligne du corps. Audit global différé.

- SAV-090.1 : sortie assistant par location.replace après abandon (suppression session et fermeture dialogue), sauvegarde brouillon ou succès. Entrée historique de l’assistant remplacée, reprise explicite conservée. Commits 0e59fee, 2663603. Syntaxe et relecture JS OK, recette navigateur Retour après abandon et reprise brouillon à confirmer.
