# REGISTRE-VALIDATIONS — Château de Savignac-Mona
Dernière mise à jour : 2026-12-16.

## Objet
Journal des preuves : séparer le développement, les tests automatisés, la publication et la validation utilisateur. Les déclarations sans preuve restent « à vérifier ».

| ID | Date | Périmètre | Résultat observé | Nature de la preuve | État |
|---|---|---|---|---|---|
| VAL-001 | 2026-12-16 | Identification du site | L'utilisateur a ouvert le lien Renaissance V3 et confirmé « C'est bien lui ». | Validation utilisateur explicite | Validé : identité de la version |
| VAL-002 | 2026-12-16 | Ancien site `index.html` | Fichier de 3 839 874 octets identifié comme ancienne version ; ne plus le considérer comme référence. | Inventaire GitHub et décision utilisateur | Décision validée, archivage non exécuté |
| VAL-003 | 2026-12-16 | Nouveau nom et URL | « Château de Savignac-Mona » pour le site principal, `/livret/` pour le livret. | Décision utilisateur dans la conversation | Décision validée, publication non effectuée |
| VAL-004 | 2026-12-16 | Base64 | Purge historique rappelée et acceptée comme déjà faite ; conserver contrôle automatisé à chaque livraison. | Historique conversationnel, non audit actuel | Audit historique non répété |
| VAL-005 | 2026-12-16 | Registres projet | Deux registres existants, création de deux registres complémentaires et index documentaire. | Commits GitHub à vérifier | Documentation mise en place |
| VAL-006 | 2026-12-16 | DATAtourisme Savignac | Raccordement au moteur mutualisé prévu. | Décision d'architecture | Non développé, non testé |
| VAL-007 | 2026-12-16 | Livret d'accueil | Livret avec charte du site, URL `/livret/`, DATAtourisme approfondi. | Décision utilisateur | Non développé, non testé |

## Protocole de validation
1. Avant modification : noter SHA, version active, dépendances et possibilité de retour arrière.
2. Après développement : tests syntaxiques, absence de Base64/Data URI, liens et intégrité des ressources, non-régression des fonctions existantes.
3. Après publication : vérifier URL réelle, HTTPS, chargement sur ordinateur et smartphone, PWA si applicable.
4. Inscrire les résultats et les liens vers commits ou runs GitHub Actions, sans assimiler tests automatiques et validation utilisateur.
5. Seule une confirmation explicite de l'utilisateur permet le statut « validé par utilisateur ».

| VAL-008 | 2026-12-16 | Bascule page principale GitHub Pages | L'utilisateur confirme que l'URL racine affiche bien Renaissance V3, sans bandeau de test. | Validation visuelle utilisateur explicite | Validé : identité de la page publiée ; autres fonctions non testées |


## SAV-042 — Contrôles techniques du 20/12/2026 (NON validation utilisateur)
- **Identité des sources** : deux HTML de la bibliothèque de 86 794 921 octets, empreinte SHA-256 identique (contrôle réussi).
- **Extraction de ressources** : 4 PDF lisibles, 31 variantes graphiques, 27 images d'interface uniques ; vérification d'intégrité ZIP réussie.
- **Transfert Drive personnel** : 4 PDF, 31 logos, 27 images et 1 manifeste vérifiés par listing des dossiers ; aucun partage public créé ; droit propriétaire vérifié sur la racine et un PDF.
- **Prototype multifichier local** : HTML allégé à 17 378 octets, syntaxe JS `node --check` réussie, contrôle fichiers référencés et anti-Data URI réussi.
- **ZIP multisélection** : fonction JavaScript de l'application exécutée avec deux ressources ; archive obtenue avec deux noms corrects, contenu byte-identique, CRC valide.
- **État** : validé techniquement pour ces contrôles ciblés seulement. Non testé sur navigateur (politique locale bloque Chromium) ; non déployé ; aucune validation utilisateur ; générateur de logos et sécurité serveur à faire.
