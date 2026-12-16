# Index documentaire — Château de Savignac-Mona
Mise à jour : 2026-12-16.

## Référence officielle
Site reconnu par l'utilisateur : `renaissance-v3.html` (Renaissance V3), futur site officiel « Château de Savignac-Mona ».
Ancien `index.html` (~3,84 Mo) : **ancienne version**, ne pas l'utiliser comme source de référence ; archivage et bascule à effectuer.
Site cible : https://chateaudesavignacmona.fr/
Livret cible : https://chateaudesavignacmona.fr/livret/
Les URL cibles ne sont pas déclarées publiées à cette date.

## Registres permanents
- [REGISTRE-A-FAIRE.md](REGISTRE-A-FAIRE.md) : tâches, anomalies, feuille de route, priorités et statuts.
- [REGISTRE-IDEES.md](REGISTRE-IDEES.md) : idées et propositions, indépendantes des décisions.
- [REGISTRE-REPRISE.md](REGISTRE-REPRISE.md) : architecture, versions, décisions, état réel et prompt de reprise.
- [REGISTRE-VALIDATIONS.md](REGISTRE-VALIDATIONS.md) : preuves de tests, publication et validations utilisateur.
- [NON-REGRESSION.md](NON-REGRESSION.md) : scénarios historiques de vérification, à actualiser pour V3.

## Règles de continuité, inspirées d'Ispagnac
1. Commencer chaque intervention par lire `REGISTRES.md`, `REGISTRE-REPRISE.md`, `REGISTRE-A-FAIRE.md`, puis vérifier la branche, les commits, les workflows et la publication réelle.
2. Ajouter toute nouvelle idée au registre des idées ; toute décision de réalisation au registre des tâches ; toute validation prouvée au registre des validations.
3. Actualiser le registre de reprise à chaque jalon, et impérativement avant un changement de conversation. Y conserver un prompt de reprise autonome.
4. Distinguer « proposé », « décidé », « développé », « testé », « publié » et « validé par utilisateur ».
5. Préserver les versions fonctionnelles et le retour arrière. Ne pas redévelopper ce qui fonctionne déjà.
6. Séparer code, images et données ; aucune image Base64/Data URI ; contrôle automatique et tests de non-régression avant livraison.
7. Mutualiser DATAtourisme avec `didoun31770-ui/tourisme-mutualise`, sans dupliquer les bases ni perturber Ispagnac.
8. Garder les registres lisibles : synthèse actuelle en tête, historique et preuves via commits GitHub, plutôt que concaténation illimitée des anciens échanges.
