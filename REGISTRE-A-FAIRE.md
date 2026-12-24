# REGISTRE-A-FAIRE — Château de Savignac-Mona
Mise à jour : 2026-12-16. Statuts distincts : décidé, à faire, en cours, testé, validé par utilisateur.

| ID | Priorité | Statut | Tâche |
|---|---|---|---|
| SAV-001 | Critique | Bascule réalisée ; tests navigateur en attente | Définir Renaissance V3 (`renaissance-v3.html`) comme site officiel ; préserver et archiver sans perte l'ancien `index.html` de 3,84 Mo ; vérifier les liens avant bascule. |
| SAV-002 | Haute | Partiellement réalisé : titre, manifest ; autres chemins à vérifier | Harmoniser titre, nom, manifest PWA, start_url, service worker et chemins avec « Château de Savignac-Mona ». |
| SAV-003 | Haute | En cours : texte éditorial publié ; raccordement données non réalisé | Adapter « Alentours » au moteur mutualisé DATAtourisme, sans modifier la version Ispagnac validée ; sélection éditoriale puis catalogue. |
| SAV-004 | Basse (après Noël) | Reporté, décision utilisateur 16/12/2026 | Créer le livret d'accueil numérique sous `/livret/` avec la même charte, contenu pratique et moteur DATAtourisme complet. |
| SAV-005 | Haute | En cours : absence CNAME constatée, DNS/HTTPS non vérifiés | Préparer et vérifier la publication sur `chateaudesavignacmona.fr`, DNS, hébergement, HTTPS et liens. |
| SAV-006 | Haute | À faire | Contrôles automatisés : aucune image Base64/Data URI, intégrité des ressources, liens, tests statiques et non-régression. Ne pas refaire l'audit historique de purge sans anomalie nouvelle. |
| SAV-007 | Haute | À faire | Confirmer la version V3 de référence par SHA Git et documenter la validation utilisateur ; ne pas confondre avec l'ancien index. |
| SAV-008 | Moyenne | À faire | Compléter le second cerveau sur le statut et les références Savignac-Mona, sans doublons. |

| SAV-009 | Haute | Réalisé : documentation | Maintenir les quatre registres (tâches, idées, reprise, validations) et l'index REGISTRES.md à chaque jalon, suivant la méthode Ispagnac. |

Décision utilisateur du 16 décembre 2026 : `renaissance-v3.html` reconnu visuellement comme le bon site. L'ancien index ne doit plus servir de référence ; ne pas le supprimer avant sauvegarde et vérification de la bascule. La purge Base64 a déjà été réalisée historiquement.

## Arbitrage Noël 2026 — 16 décembre

- **Priorité immédiate :** livrer le site public du Château de Savignac-Mona avant Noël, sans conditionner la publication à la réalisation du livret d'accueil.
- **Livret d'accueil (`SAV-004`) :** non commencé ; livraison facultative pour Noël, report explicitement autorisé après les fêtes si nécessaire.
- **Portails familiaux (père, frère, oncle, tante, etc.) :** livraisons à prioriser également avant Noël ; suivre leurs tâches dans leurs dépôts respectifs, sans présumer de leur état de validation.
- **POST-001 | Priorité basse | Reporté après les fêtes :** réaliser un inventaire rétrospectif des conversations ChatGPT par projet, identifier les fils archivables, sauvegarder les décisions manquantes dans les registres et ne rien supprimer. Tâche transversale à reporter aussi dans le second cerveau dès que son registre central est identifié.

## Décision de gouvernance — cadeau Noël 2026
- **SAV-010 | Haute | Décidé, à mettre en œuvre** — Séparer une version de démonstration stable (branche publiée) des révisions de travail ; validation de la mère et de Bruno avant promotion des changements.
- **SAV-011 | Haute | Décidé** — Site présenté à Noël comme maquette évolutive, sans ouverture commerciale immédiate ; contenus, textes et photos provisoires jusqu'à arbitrage familial.
- **SAV-012 | Moyenne | À clarifier avec les intéressés** — Définir les droits d'accès GitHub et la gouvernance éditoriale entre la mère, Bruno et l'administrateur technique, sans partager d'identifiants.

## Décision utilisateur — développement direct, 16/12/2026
- **SAV-010 : révisé** — Aucune nouvelle branche de développement ; travailler directement sur `main` avec commits ciblés et historique Git pour retour arrière. Ne pas imposer de séparation stable/travail.
- **SAV-003 : priorité immédiate** — Raccorder le moteur DATAtourisme à partir de son vrai contrat de données ; `tourisme-mutualise` est un dépôt de snapshots et non une application web (`index.html` absent). Vérifier comment Ispagnac consomme les données avant toute intégration.

- **SAV-003 — Investigation réalisée** : moteur `prototype-tourisme-v92/` identifié dans Ispagnac, `?zone=savignac` pris en charge, données mutualisées par manifeste et 7 segments. Prochaine action : adapter module autonome dans Savignac sans dépendances Firebase familiales ; tests HTTP, interface, non-régression et anti-Base64 encore à effectuer.

- **SAV-003 — Prototype développé, tests navigateur en attente** : page `alentours/` créée et reliée à `index.html` ; filtres catégorie/rayon/recherche, carte/liste, données distantes avec repli Ispagnac. Compléter photos, fiches, mosaïque et filtres avancés après validation. Vérifier accès HTTP et CORS, état réel du dépôt mutualisé.

- **SAV-003 — Fiches détaillées développées, non testées en navigateur** : détails JSON à la demande, description, adresse, téléphone, liens officiels ; vérifier fonctionnement et présentation, ajouter photos/mosaïque ensuite.

## SAV-010 — Photos DATAtourisme (16/12/2026)
- **Statut : développé, non encore validé dans Chrome par l'utilisateur.** Chargement différé des images depuis `normalized.mediaCandidates` des fiches touristiques, crédits, repli si image absente, sans copie locale ni Base64.
- **À vérifier :** affichage réel des photos dans les cartes, couverture photographique des fiches, mobile, filtres, erreurs réseau et non-régression.

## SAV-011 — Moteur DATAtourisme réellement partagé (16/12/2026)
- **Développé, validation navigateur en attente :** `alentours/index.html` utilise maintenant une iframe du moteur complet Ispagnac (`https://ispagnac.latelierdescuriosites.fr/prototype-tourisme-v92/index.html?zone=savignac&explorer=1`), avec conteneur visuel Savignac. Le moteur simplifié `alentours/explorer.js` est conservé comme possibilité de retour en arrière mais n'est plus chargé.
- **Tests à faire :** accessibilité de l'URL de l'iframe, chargement des données, cartes, mosaïque, liste, photos et galeries, ergonomie mobile, bouton de retour interne qui pourrait pointer vers Ispagnac, compatibilité iframe/CSP, absence de régression.

- **SAV-012 — Géolocalisation :** adresse confirmée 51 rue de l'Église, 32130 Savignac-Mona. Repère de carte du moteur commun corrigé sur le château (`43.48883, 1.00875`), commit Ispagnac `59e35e4`. **À faire impérativement :** auditer et régénérer les données touristiques pré-calculées (bandes, distances, 60 km) autour du château, car la modification du repère cartographique ne recalcule pas les distances existantes. Validation navigateur en attente.

- **SAV-013 — Rayons Savignac :** correction développée dans le moteur commun, commit `d97769f290b617618d8e7657b38d8b1708bb434e`. Pour la zone Savignac, les 7 bandes existantes sont chargées, chaque distance est recalculée par Haversine depuis le château (43.48883, 1.00875), puis filtrée selon le rayon. Les autres territoires ne sont pas modifiés. **Reste à faire :** reconstruire les données source pour garantir l'exhaustivité de l'anneau externe des 60 km (les données actuelles ont été sélectionnées depuis l'ancienne origine), vérifier le résultat navigateur et la performance.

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


## SAV-020 — 17/12/2026 — Texte de privatisation
Priorité normale. Titre « Une suite, rien qu’à vous » et deux paragraphes validés par Sylvain. SAV-019 alignement des suites confirmé présent sur main. Commit 69ede84836d67889905ef6a482a8a2e4d52a79ea. Contrôle statique anti-Base64 et relecture main réussie. Simulateur et ressources inchangés. Statut développé ; recette visuelle desktop/mobile, réservation et simulateur à vérifier après publication.


## SAV-021 — 17/12/2026 — Affectations photographiques des suites
Priorité haute, ouvert. Sylvain confirme que les trois vignettes de Séjourner (1000076371, 1000056992, 1000052554) représentent toutes des chambres de l’aile Est ; la dernière représente Klein. Ne pas utiliser 1000076371 pour le Comte ni 1000052554 pour R+2. Identifier des photos authentiques du Comte et de Cristalli/Picabia/Sol LeWitt, puis corriger les onglets des plans de Séjourner et Le château. La vignette du premier étage dans Le château peut illustrer l’aile Est. Le catalogue d’affectations V3 ne contient aucune photo de chambre identifiée ; aucune substitution arbitraire effectuée. Vérifier également les autres usages des trois images. Reprise : consulter les registres et la photothèque avant modification.


## SAV-022 — 17/12/2026 — Libellé carte Bruno
Priorité normale. « Découvrir l’histoire du château » remplace « Explorer son histoire ». Destination Histoire, CSS et ressources inchangés. Commit 1b26bf89f64ed4dab8b4e3a0c1f336cf2946e436. Contrôle anti-Base64 ciblé et relecture main réussie. Développé ; publication, clic et alignement desktop/mobile à vérifier.


## SAV-023 — 17/12/2026 — Refonte accueil éditorial
Priorité haute. Prévisualisation https://chateaudesavignacmona.fr/?accueil=editorial ; accueil standard inchangé sans paramètre. CSS et JS séparés, huit références photo existantes vérifiées dans le dépôt, aucune image ajoutée. Six séquences : ouverture, identité, trois invitations, respiration, hospitalité collective, conclusion. Diaporama et navigation existants conservés. Commit intégration 51fa0c083f74bb5d92adf20af0f0d3e96e6cd268. Syntaxe JS, références et anti-Base64 ciblés contrôlés ; recette navigateur desktop/mobile, langues (nouveaux textes FR), liens, publication et validation utilisateur restent à faire avant bascule par défaut. Reprise : consulter les deux registres, vérifier main et Pages, comparer les deux accueils puis corriger et basculer seulement après validation.


## SAV-024 — Prévisualisation château — priorité haute
Développé : commit 71998cd1fdbc5c0cd443084984ccaab730ea3073. Variante ?chateau=editorial ; ancienne version conservée. Contrôles syntaxe, ressources et anti-Base64 réussis. Recette navigateur, publication, langues et validation utilisateur en attente. SAV-021 reste ouvert.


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

## SAV-039 — Publication des trois portails (20/12/2026)
- **Visiteur — préparé, non publié (P1)** : prototype V1.5 reçu ; favicon PNG et logo WebP extraits des Data URI, chemins relatifs, HTML nettoyé, lien site redirigé vers version C. ZIP prêt pour intégration dans `portail-visiteur/`. Vérifier liens (livret non publié, WhatsApp inactif), rendu mobile et publication GitHub Pages.
- **Propriétaire — source reçue, non publiée (P1)** : V1 HTML très volumineuse (~86,8 Mo), nombreuses images encodées. Extraire ressources en fichiers et mettre en place authentification effective avant toute publication, sans exposer l'HTML en accès public.
- **Développeur — source non reçue (P1)** : le fichier `portail-maitre-v5.html` reçu est le portail maître personnel, pas le portail développeur Savignac. Retrouver ZIP prototype développeur et prévoir contrôle d'accès serveur avant mise en ligne.
- **Sécurité** : GitHub Pages seul ne rend pas privées des pages placées dans un dépôt public ; ne pas publier les deux portails privés sans contrôle d'accès réel.

## SAV-039 — Point de livraison du 20/12/2026
- **Portail visiteur — publié, affichage confirmé par utilisateur** : `/portail-visiteur/` contient index, manifeste et service worker ; utilisateur confirme « C'est bon, ça fonctionne ». Tests d'installation PWA Android/iOS, liens internes, ressources visuelles et anti-Base64 exhaustif encore à effectuer. Ne pas confondre affichage réussi et recette complète.
- **Nettoyage (P2, à faire)** : dossier historique `dist/` encore présent ; ne supprimer qu'après contrôle des fichiers transférés et validation PWA. Conserver site Renaissance racine.

### Validation utilisateur complémentaire — 20/12/2026
- **SAV-039 — Portail visiteur V1.5 PWA : VALIDÉ PAR UTILISATEUR.** L'utilisateur confirme : « C'est bon, tout fonctionne, le PWA fonctionne bien. C'est parfait ». Publication, affichage et installation PWA validés sur son appareil. Préserver la version actuelle ; aucun changement fonctionnel demandé.
- **Entretien restant (P3)** : ancien répertoire `dist/` encore présent ; suppression à faire uniquement après accord ou contrôle de sécurité, sans toucher à `portail-visiteur/` ni au site Renaissance. Tests automatisés exhaustifs et vérification de tous les liens non attestés.

### Nettoyage `dist/` — 20/12/2026
- **SAV-039 — Réalisé** : après autorisation explicite, les 9 fichiers de l'ancien `dist/` ont été supprimés du dépôt GitHub. Les 9 chemins équivalents avaient été vérifiés présents dans `portail-visiteur/` avant suppression. Les fichiers de Renaissance et du portail visiteur n'ont pas été modifiés. Vérification navigateur post-nettoyage non encore attestée.

## SAV-040 — Portail visiteur B compact (20/12/2026)
- **Développé et publié dans le dépôt, recette utilisateur en attente** : prévisualisation séparée `/portail-visiteur-b/`, HTML + CSS distinct, ressources réutilisées par chemins relatifs depuis `/portail-visiteur/`. Logo réduit, accueil resserré, réseaux sociaux sur deux colonnes, pied de page contact compact. Version V1.5 PWA originale non modifiée.
- **À vérifier (P1)** : rendu réel sur téléphone de l'utilisateur, absence de scroll, lisibilité, liens, présence du logo, déploiement Pages ; valider ou ajuster avant toute promotion. Aucun service worker B enregistré.

## SAV-041 — Version C équilibrée (20/12/2026)
- **Développée sur main, validation utilisateur en attente** : `/portail-visiteur-c/`, CSS dédié, PWA officielle inchangée. Réponse au retour « B trop épurée » : logo agrandi, espace vertical distribué, boutons plus généreux, réseaux sociaux côte à côte, contacts compacts, libellés PORTAIL VISITEURS et Appeler.
- **À vérifier (P1)** : rendu réel sur smartphone, absence de grand vide et de scroll excessif, fonctionnalité des liens et disponibilité des médias ; aucun service worker C enregistré. Ne promouvoir qu'après validation.

- **SAV-041 — Ajustements demandés après capture smartphone (20/12/2026), développés, validation en attente** : réduction du vide entre Bienvenue et premier bouton, partie basse aérée, bouton « Contactez-nous », titre « Portail visiteurs » sans badge de version. Les captures montrent des libellés traduits (« Visiteurs portail », « Appelant ») différents du HTML source (« Portail visiteurs », « Appeler ») : traduction navigateur probable, à vérifier. PWA officielle non modifiée.

- **SAV-041 — VERSION C OFFICIALISÉE (20/12/2026)** : après autorisation utilisateur, design C copié dans `/portail-visiteur/index.html`, feuille `version-c.css` ajoutée. Manifeste, icônes, liens et service worker PWA conservés. Version expérimentale C reste disponible. Contrôle statique GitHub réussi ; propagation GitHub Pages et test PWA sur téléphone à confirmer après mise en ligne. Conserver historique Git pour retour arrière.

## SAV-042 — Portail propriétaire (20/12/2026)
- **Audit commencé, non publié (P1)** : source locale `Portail-Proprietaires-Savignac-Mona-V1.html` (~83 Mo) : 37 images Data URI, 37 scripts `application/octet-stream` contenant des fichiers encodés en Base64 (PDF, PNG, SVG, WebP, etc.), 2 scripts fonctionnels. Une simple extraction HTML ne suffit pas : le JavaScript lit les blobs par identifiant et les décode ; refactoriser les chargements vers fichiers externes et tester les interactions. Aucun fichier propriétaire envoyé dans GitHub public.
- **Sécurité (P1)** : définir comptes autorisés et hébergement avec authentification réelle avant publication à `/portail-proprietaire/`. Ne pas se contenter de `noindex` ou d'une connexion JavaScript sur GitHub Pages.

## SAV-042 — Décisions confirmées et transfert de conversation (20/12/2026)
- **VALIDÉ UTILISATEUR** : portail propriétaire exclusivement accessible à Maggy, Bruno et Sylvain (comptes individuels).
- **VALIDÉ UTILISATEUR** : documents PDF et autres fichiers confidentiels dans le **premier Google Drive personnel** de Sylvain, distinct du compte ATC Documents ; dossier dédié privé, accès nominatif à ces trois personnes seulement. Ne pas publier ces documents dans GitHub.
- **À FAIRE P1** : vérifier le compte Google Drive réellement connecté avant création ; créer dossier dédié et configurer permissions, sans lien public ; inventorier et extraire PDF et autres ressources du HTML V1 (~81-83 Mo), refactoriser les chargements, sécuriser l'accès au portail lui-même (pas de simple barrière JS sur GitHub Pages public), tester non-régression et Base64, publier après contrôle. Ne pas exposer les données privées au dépôt public.
- **À FAIRE P1** : reprendre dans un nouveau fil après lecture de ces registres et vérification de l'état réel du dépôt ; préserver Renaissance et portail visiteur C/PWA validé.


## SAV-042 — Reprise effective du 20/12/2026 (inventaire / Drive)
- **Réalisé et vérifié** : connexion GitHub administrateur sur le dépôt public `main` ; deux registres SAV-042 lus ; fichier source de la bibliothèque ChatGPT retrouvé (86 794 921 octets, SHA-256 `e488ac54646284090625d174965485a1bf75a6fae4a008497a92b4c1c014ffdf`). Aucun fichier privé publié.
- **Réalisé** : accès au premier Google Drive personnel vérifié ; dossier privé « Savignac-Mona — Portail propriétaire » créé sous le dossier Château, avec quatre sous-dossiers (PDF, logos, archives, inventaires). Contrôle des permissions racine : uniquement le propriétaire, aucun partage public.
- **Réalisé localement / non transféré sur Drive** : extraction ZIP multifichier privé 53 027 220 octets, avec 4 PDF, 31 déclinaisons de logos et 26 images d'interface dédupliquées, inventaire SHA-256. Validation d'intégrité ZIP réussie ; quatre PDF lisibles, une page chacun ; scan anti-Data URI du paquet réussi.
- **Point important** : deux HTML embarqués (portail visiteurs et atelier logos) contiennent encore leurs propres ressources encodées. Ne pas les intégrer tels quels dans le nouveau code. Conserver les fonctions de copie/partage/téléchargement multisélection après adaptation du JS à des ressources accessibles sous authentification.
- **À faire P1** : transfert sécurisé vers le Drive personnel ; identifier les emails des deux autres utilisateurs sans deviner ; partage nominatif uniquement, sans lien public ; choisir une architecture privée serveur (le dépôt GitHub Pages public ne protège pas le contenu) ; adapter le prototype en application multifichier ; authentification Firebase et contrôles d'accès réels ; tests anonymes/d'accès direct, régression, navigateur et mobile ; publication après recette. L'archive locale n'est ni publiée ni validée par l'utilisateur.
- **Contrainte de publication** : éviter de changer le DNS/domaine du site Renaissance opérationnel. L'adresse préférée `/portail-proprietaire/` impose une analyse du routage : envisager d'abord un hôte privé dédié, sans contenu sensible dans GitHub Pages.


## SAV-042 — Jalon migration vérifié (20/12/2026, après l'extraction)
- **Réalisé** : les deux fichiers sources V1 et V1(1) ont la même taille et le même SHA-256, aucune divergence.
- **Réalisé sur le premier Drive personnel** : transfert effectif des 4 PDF, 31 déclinaisons de logos, 27 images d'interface et de l'inventaire SHA-256 dans les sous-dossiers privés ; vérification par relecture des quatre répertoires, effectifs 4/31/27/1. Les accès restent non publics et le propriétaire personnel a été vérifié sur un PDF et sur le dossier racine. Un ZIP de code seul et un rapport technique SAV-042 ont aussi été déposés dans les archives privées.
- **Développé localement, pas encore publié** : prototype multifichier avec HTML ~17 Ko, CSS/JS séparés, images et logos externes, URL du portail visiteur officiel. Fonctions de galerie/multisélection/copie/partage/téléchargements adaptées au chargement asynchrone ; **générateur de logos restant à migrer** (HTML interne encodé), jamais le déclarer fonctionnel.
- **Tests réussis** : syntaxe JavaScript Node, existence des 35 fichiers de galerie et images/favicons, aucun lien Data URI dans les textes/SVG, ZIP et PDF intègres, fonction réelle `selectedZip` testée en isolation avec deux fichiers source parfaitement identiques dans le ZIP.
- **Tests non réalisés** : navigateur automatisé bloqué par l'environnement (`ERR_BLOCKED_BY_ADMINISTRATOR`), tests ordinateur/mobile utilisateur, authentification/autorisation serveur, accès anonyme et URL directe, publication.
- **À faire P1** : partager nominativement avec Maggy/Bruno une fois leurs comptes exacts établis ; Cloudflare Worker privé + autorisation Firebase d'exactement trois UID ; protéger également tous les assets et PDF ; migrer l'atelier logos ; tests de sécurité/navigation réels ; déterminer le routage privé sans perturber le domaine Renaissance existant ; publier après recette. Ne pas publier la refactorisation sans sécurité serveur.


### SAV-042 — Correctif de format des ressources, 20/12/2026
Le fichier historique nommé `original_intact.png` contient en réalité des octets JPEG ; extraction conservatrice en `original_intact.jpg`, référence et MIME corrigés dans le code local. Archive privée `SAV-042-code-seul-PRIVE-v0.2.zip` transférée dans les archives du Drive personnel, V0.1 conservée pour traçabilité et **dépassée**. Vérifications `node --check`, chemins et ZIP multisélection réussies après correction. Navigateur réel et sécurité serveur toujours non validés.


### SAV-042 — Transfert ATC vérifié le 20/12/2026
- **Réalisé et testé** : extraction transférée manuellement par Sylvain sur le Drive Atelier des Curiosités, nouveau stockage opérationnel de référence. Copie personnelle conservée. 62/62 fichiers (4 PDF, 31 logos, 27 ressources d'interface) conformes à l'inventaire en chemin, taille et SHA-256 ; tous non partagés et uniquement détenus par ATC. Aucun fichier confidentiel publié sur GitHub.
- **À faire P1** : accès individuels Maggy, Bruno, Sylvain ; établir identités exactes, contrôle d'accès serveur et ressources privées, sans ouvrir de lien public. Configuration non exécutée. Maintenir migration du générateur de logos, tests navigateur et sécurité, recette et publication en attente. Aucun changement aux autres applications.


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
