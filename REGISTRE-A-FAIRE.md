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
