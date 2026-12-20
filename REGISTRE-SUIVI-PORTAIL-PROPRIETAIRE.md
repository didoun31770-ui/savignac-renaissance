# Registre unique de suivi — Portail propriétaire Savignac-Mona

**Projet : SAV-042** · **Dernière synchronisation : 20 décembre 2026 (architecture et confidentialité confirmées)** · **État : préparation, non publié**

Ce fichier est le **registre opérationnel unique** de suivi du portail propriétaire. Il réunit état réel, décisions, tâches, validations, incidents et reprise. Les registres historiques existants restent conservés comme archives ; ne pas les supprimer. Ne jamais y inscrire de secret, jeton, UID privé ou document confidentiel.

## Sources de référence
- Second cerveau : [Plan directeur numérique](https://github.com/didoun31770-ui/jalberterie-wiki/blob/main/22_gouvernance_v10/07_Plan_directeur_numerique.md), jalon SAV-042, commit du 20/12/2026 [30e245a](https://github.com/didoun31770-ui/jalberterie-wiki/commit/30e245a5a170a81100195d5e939f54b5e26f0d86).
- Dépôt public du site : https://github.com/didoun31770-ui/savignac-renaissance ; branche main.
- Stockage opérationnel **privé** : Drive du compte Atelier des Curiosités, `04 - Château de Savignac-Mona / Portail Propriétaire`, [dossier](https://drive.google.com/drive/folders/1GKpwnFoJnGar_FMuCFKTUdorxnt1DuEZ). Copie personnelle conservée, non canonique.
- Prototype original V1 et V1(1) : 86 794 921 octets, identiques, préservés.
- Module d'autorisation privé archivé dans la bibliothèque ChatGPT, selon le plan directeur ; ne pas redévelopper sans l'inspecter.

## État et validations
| ID | Élément | État | Preuve / réserve |
|---|---|---|---|
| SAV-042-01 | Extraction des ressources | Réalisé | 4 PDF, 31 logos, 27 images |
| SAV-042-02 | Copie vers Drive ATC | Validé | 62/62 fichiers, tailles et SHA-256 concordants, selon contrôle documenté du 20/12 |
| SAV-042-03 | Confidentialité Drive | Validé au contrôle | 62 fichiers et empreintes vérifiés antérieurement ; racine et sous-dossiers `documents` et `assets` signalés `shared:false` lors de la reprise du 20/12 ; recontrôler les permissions effectives à la mise en service |
| SAV-042-04 | Prototype local multifichier | Préparé, non validé utilisateur | HTML ~17 Ko, ressources séparées, galerie et ZIP multisélection ; contrôles syntaxe/chemins/PDF/ZIP réussis |
| SAV-042-05 | Identités des trois utilisateurs | Confirmées | Trois adresses confirmées ; ne pas publier de coordonnées supplémentaires |
| SAV-042-06 | Module de contrôle d'accès | Tests simulés réussis | 13/13, syntaxe et ZIP ; **pas d'intégration ni de test Firebase réel** |
| SAV-042-07 | Worker et routage privés | **Worker créé, verrou provisoire déclaré déployé** | `atc-savignac-proprietaire.wispy-dust-cc1c.workers.dev` ; réponse `access_denied` rapportée par l'utilisateur ; **HTTP 403 vérifié par l'utilisateur dans l'onglet HTTP Cloudflare**, authentification réelle non intégrée ; domaine définitif non raccordé |
| SAV-042-08 | Portail en production | Non publié | Aucune validation utilisateur de bout en bout |

## Actions prioritaires
| ID | Priorité | Statut | Action / critère de validation |
|---|---|---|---|
| SAV-042-A01 | Haute | **Réalisé, contrôle local** | Archives retrouvées dans la bibliothèque : `SAV-042-autorisation-serveur-PRIVE-v0.1.zip` et `SAV-042-prototype-multifichier-PRIVE.zip` ; inspection des README et structure, tests locaux effectués le 20/12 |
| SAV-042-A02 | Haute | À faire | Finaliser l'inscription et la vérification email des deux comptes non présents, puis relever leurs UID sans les exposer |
| SAV-042-A03 | Haute | Préparé localement, non déployé | Worker V0.2 local reprend le contrôle des trois UID, mais les deux UID manquants empêchent son activation ; aucune route privée ne sert encore de contenu |
| SAV-042-A04 | Haute | En cours | Worker isolé créé, verrou temporaire refusant toutes les requêtes installé selon retour utilisateur. Restent : Firebase réel, autorisation trois UID, accès Drive serveur et tests ; ne pas modifier Papa, Ispagnac ni leurs OAuth |
| SAV-042-A05 | Haute | À faire | Préparer un hébergement **distinct sous le domaine Atelier des Curiosités** et son sous-domaine DNS/Cloudflare ; ne pas utiliser `/portail-proprietaire/` sur le domaine public Renaissance comme cible de référence. Adresse candidate `savignac.proprietaire.latelierdescuriosites.fr`, **non validée techniquement, non publiée** |
| SAV-042-A06 | Haute | À faire | Effectuer recette réelle Firebase, contrôle d'accès, confidentialité, liens, téléchargements et tests négatifs avant publication |
| SAV-042-A07 | Moyenne | À faire | Migrer les encodages graphiques encore présents dans l'ancien générateur ; contrôle automatisé absence de Base64/Data URI dans les livrables |
| SAV-042-A08 | Moyenne | À faire | Recette navigateur desktop/mobile et validation explicite utilisateur |

## Décisions d'architecture et sécurité — à conserver à chaque reprise
- **Hébergement retenu : Atelier des Curiosités**, et non GitHub Pages du château. Le site Renaissance (`chateaudesavignacmona.fr`) et le portail visiteur public restent inchangés. L'adresse `https://savignac.proprietaire.latelierdescuriosites.fr/` est **proposée**, pas encore configurée ni publiée ; vérifier DNS et compatibilité Cloudflare avant de l'adopter.
- **Données : Drive ATC privé**, dossier canonique `04 - Château de Savignac-Mona / Portail Propriétaire` (ID `1GKpwnFoJnGar_FMuCFKTUdorxnt1DuEZ`). Sous-dossiers `documents` et `assets` signalés non partagés lors d'une nouvelle consultation le 20/12. **Ne pas confondre avec la copie conservée sur le Drive personnel**.
- **Accès exclusivement individuels : Sylvain, Maggy, Bruno** ; leurs adresses sont déjà confirmées dans le second cerveau, ne pas les redemander. Firebase Auth et liste autorisée de trois UID, vérification des emails et des jetons ; le Worker Cloudflare doit appliquer un contrôle **côté serveur** sur toutes les routes, les fichiers et les téléchargements, avec refus par défaut. Un écran de connexion seul n'est pas une protection suffisante.
- **État réel de sécurité :** Drive privé confirmé au contrôle, **portail non encore publié et sécurité de production non validée**. Le module indépendant a réussi 13/13 tests **simulés seulement** ; aucune intégration Firebase réelle, aucun Worker dédié déployé, aucune attribution de droits individuels attestée.
- **Ordre de travail :** (1) reprendre le prototype multifichier et le module existant ; (2) préparer l'hébergement ATC isolé ; (3) intégrer et vérifier la protection serveur et l'accès Drive ; (4) première publication **privée** ; (5) recette réelle accès autorisé/refusé, documents, navigation, mobile, non-régression ; (6) validation utilisateur. Ne jamais exposer des fichiers privés pendant les étapes préparatoires.
- **Gouvernance :** un seul registre opérationnel, **ce fichier**, actualisé à chaque jalon. Les registres historiques restent des archives ; ne pas les supprimer ni recommencer les contrôles déjà réussis sans motif concret.

## Journal chronologique
- **20/12/2026 — Secret Google Cloud confirmé** : utilisateur a téléchargé la clé JSON du compte de service et déclare avoir enregistré son contenu comme secret Cloudflare `GOOGLE_SERVICE_ACCOUNT_JSON` sur `atc-savignac-proprietaire`. **Ne jamais copier la clé dans le dépôt, un ZIP, un journal ou le chat**. Le Worker V0.4 déployé n’utilise pas encore ce secret ; accès Drive non testé. Prochaine étape : développer un endpoint de diagnostic Drive authentifié qui renvoie uniquement des métadonnées non sensibles, puis tester côté utilisateur.

- **20/12/2026 — Compte de service Google Drive** : utilisateur confirme la création de `atc-savignac-proprietaire` dans Google Cloud ATC Services (aucun rôle IAM projet), puis le partage nominatif en **Lecteur** du dossier privé SAV-042 (`1GKpwnFoJnGar_FMuCFKTUdorxnt1DuEZ`) avec ce compte. Droits personnels d’administration de Sylvain inchangés. Accès effectif via API Drive **non encore testé** ; aucune clé de compte de service encore créée selon le déroulé. Prochaine étape : établir une authentification serveur sécurisée dans Cloudflare, sans exposer de clé dans le chat ni GitHub, puis tester une lecture Drive minimale avant toute intégration.

- **20/12/2026 — Préparation de la liaison Drive** : authentification Firebase du compte Sylvain validée en V0.4, mais elle ne confère pas d'accès Drive au Worker. Étude de principe : préférer un **compte de service Google dédié, lecture seule sur le dossier SAV-042** (partage nominatif, pas de lien public), avec clé privée exclusivement en secret Cloudflare, à une modification du Worker ATC Documents déjà opérationnel. **Proposition non validée et non configurée** ; vérifier dans Google Cloud si un compte de service réutilisable et l'API Drive existent avant toute création. Aucun document n'est publié et V0.4 reste inchangée.

- **20/12/2026 — Audit d’intégration V0.5 (préparation, non déployée)** : archive source `SAV-042-prototype-multifichier-PRIVE.zip` inspectée directement : 68 fichiers, dont 1 HTML, 1 CSS, 2 JS, 27 photos WebP, 4 PDF, 35 fichiers logos (divers formats) et inventaire JSON ; aucune référence de ressource locale manquante dans le HTML. La galerie et les téléchargements reposent sur des chemins relatifs et des `fetch` : les fichiers privés doivent impérativement être servis par un proxy serveur authentifié, pas exposés comme fichiers statiques publics. Ancien générateur de logos non migré, mémos `localStorage` à vérifier. Prochaine réalisation : couche de stockage Drive côté serveur et chargement des ressources via requêtes authentifiées, puis tests d’accès anonyme/direct et non-régression. V0.4 déployée reste inchangée.

- **20/12/2026 — Test réel de connexion V0.4 réussi** : l’utilisateur a ouvert `/test-login`, s’est connecté à Firebase et a obtenu `HTTP 503 — portal_not_yet_enabled` avec `Identité autorisée ; portail volontairement fermé.`. Cela valide la reconnaissance d’un jeton Firebase et de l’allowlist administrateur dans le Worker déployé. Le portail demeure fermé ; aucun document privé n’a été servi. Prochaine étape : intégrer le portail propriétaire multifichier derrière les contrôles d’autorisation, tester chaque route et document, puis ouvrir progressivement.

- **20/12/2026 — V0.4 déployée par l’utilisateur** : sortie Wrangler confirme `Deployed atc-savignac-proprietaire`, URL `https://atc-savignac-proprietaire.wispy-dust-cc1c.workers.dev`, Version ID `c65d357b-825d-40d5-9aba-1d9a34a2d714`. Page temporaire `/test-login` prévue pour tester l'authentification Firebase Sylvain, sans transmettre le mot de passe ni le jeton dans le chat. **Résultat de connexion réelle en attente**. Documents privés toujours non servis par la version préparée.

- **20/12/2026 — Préparation Worker V0.4 (non déployée)** : archive privée `SAV-042-worker-v0.4-PRIVE.zip` créée avec page temporaire `/test-login` (HTML/CSS/JS séparés) ; connexion directement à Firebase Identity Toolkit via navigateur, transmission du jeton seulement au Worker, aucun document Drive servi. Réutilise `authorize.mjs` V0.3 ; paramètres Wrangler `preview_urls=false` et observability activée. **17/17 tests du module, contrôles syntaxiques et absence de Base64/Data URI réussis**. Intégration navigateur/Cloudflare non testée ; confirmer fournisseur e-mail/mot de passe et e-mail vérifié avant test. V0.3 demeure la version en ligne.

- **20/12/2026 — Test public V0.3 sans authentification** : l’utilisateur a ouvert l’URL workers.dev et confirmé le JSON exact `{ "service": "atc-savignac-proprietaire", "status": "authentication_required" }`. Ce test valide la réponse sans jeton (HTTP 401 attendu dans le code, statut HTTP non vérifié dans ce test). Prochaine étape : client de connexion de test Firebase pour obtenir un ID token sans l’exposer dans le chat, puis vérification de l’autorisation réelle de Sylvain ; ne pas demander de copier le jeton.

- **20/12/2026 — V0.3 déployée par l’utilisateur** : sortie Wrangler 4.176.0 confirme `Uploaded` puis `Deployed atc-savignac-proprietaire`, URL `https://atc-savignac-proprietaire.wispy-dust-cc1c.workers.dev`, Version ID `73c1684a-4e0b-474d-b990-4fe433169986`. Deux paramètres Cloudflare déclarés enregistrés par l’utilisateur : `SAV_ALLOWED_MEMBERS` (Sylvain uniquement) et `FIREBASE_WEB_API_KEY` ; valeurs non publiées dans le dépôt. Le code V0.3 vérifié localement renvoie normalement 401 sans jeton, 403 si identité non autorisée, 503 si compte autorisé mais portail inactif. **Tests HTTP réels de V0.3 et connexion Firebase encore à faire**. Wrangler a averti de la modification des réglages distants : preview_urls activé par défaut et observability/logs désactivés ; à traiter avant ouverture.

- **20/12/2026 — Préparation Worker V0.3 (non déployée)** : la V0.2 exigeait prématurément trois comptes ; adaptation de l’allowlist à **1–3 comptes** avec exactement un administrateur et contrôle strict email+UID. Le seul compte Sylvain existant sera utilisé en pilote ; Maggy et Bruno seront inscrits à la mise en service. Archive privée `SAV-042-worker-v0.3-PRIVE.zip` préparée localement. **17/17 tests de module et vérification de syntaxe réussis**, aucun test réel d’authentification ni déploiement V0.3 à ce stade. Le Worker actuellement déployé reste sur le verrou HTTP 403.

- **20/12/2026 — Préparation Worker V0.2 privée (non déployée)** : archive `SAV-042-worker-v0.2-PRIVE.zip` créée en espace de travail ; réutilisation à l'identique du module `authorize.mjs` v0.1, point d'entrée `src/worker.mjs`, configuration Wrangler et README. 13/13 tests du module réussis, syntaxe JavaScript validée, recherche Base64/Data URI négative. Cette V0.2 refuse tout contenu, même à un membre autorisé (`503 portal_not_yet_enabled`) ; absence de secrets/UID complets = refus. **Pas encore de tests du point d'entrée Worker ni de déploiement réel**. Le verrou HTTP 403 actuel reste en place. Ne pas déposer cette archive privée sur GitHub public.

- **20/12/2026 — Test HTTP réel du verrou provisoire** : l’utilisateur a exécuté un GET dans l’éditeur Cloudflare et constaté **HTTP 403**. Le refus par défaut est confirmé sur le Worker déployé ; aucune authentification Firebase ni accès aux documents n’est encore activé.

- **20/12/2026 — Cloudflare** : utilisateur a créé le Worker dédié `atc-savignac-proprietaire` (`https://atc-savignac-proprietaire.wispy-dust-cc1c.workers.dev/`) puis remplacé Hello World par une réponse JSON `access_denied` prévue en HTTP 403 et `Cache-Control: no-store`. L’utilisateur a confirmé le corps JSON exact. **Ne pas confondre avec l’autorisation Firebase**, non installée. Statut HTTP **403 confirmé** par l'utilisateur dans l'onglet HTTP Cloudflare.
- **20/12/2026 — DNS** : OVH reste autoritaire (`dns17.ovh.net`, `ns17.ovh.net`) ; Cloudflare ne possède aucune zone DNS dans le compte affiché. Aucun changement de DNS OVH. Le sous-domaine final proposé reste non raccordé ; vérifier la solution de raccordement avant toute action sur le DNS.

- **20/12/2026 — Reprise effective des sources** : deux archives privées retrouvées dans la bibliothèque ChatGPT, matérialisées en environnement de travail temporaire. Prototype ZIP : 68 entrées, ~53 Mo ; module sécurité ZIP : 7 entrées. Test `node --test sav042-security/test/authorize.test.mjs` : **13/13 réussis**. Scan local des fichiers HTML/CSS/JS/JSON/SVG/MD du prototype : aucune chaîne `data:image/` ni `base64,`. Liens locaux `src`/`href` de l’index : aucune cible manquante. Ces contrôles ne sont **pas** des tests navigateur, Firebase réel ou Cloudflare déployé. Aucun contenu privé publié, aucune modification du Drive ni du DNS.

- **20/12/2026 — Historique confirmé** : 62 ressources transférées sur le Drive ATC et vérifiées, comptes identifiés, module indépendant développé et testé 13/13 en simulation ; pas de déploiement. Source : second cerveau, commit 30e245a.
- **20/12/2026 — Reprise** : vérification du bon dossier Drive ATC et lecture du dernier jalon wiki. Décision : un seul registre opérationnel de suivi pour ce portail, mis à jour à chaque étape significative. Aucun déploiement effectué à cette étape.

- **20/12/2026 — Décision hébergement/sécurité** : rattachement confirmé au domaine Atelier des Curiosités, Drive ATC privé ; contrôle direct `shared:false` sur `documents` et `assets`. Aucun déploiement, DNS, autorisation Firebase réelle ou partage Drive modifié lors de cette reprise.

## Contraintes non négociables
- Ne jamais publier les documents privés, leurs liens publics ni les secrets dans GitHub Pages.
- Aucun Base64 ou Data URI pour les images ; code, ressources et données séparés ; chemins relatifs et contrôles de non-régression.
- Préserver les versions stables et les applications existantes.
- Distinguer : développement effectué, tests simulés, tests réels, validation utilisateur et publication.

## Prompt de reprise
> Reprendre le projet SAV-042 du portail propriétaire privé Savignac-Mona. Lire en premier `REGISTRE-SUIVI-PORTAIL-PROPRIETAIRE.md` dans `didoun31770-ui/savignac-renaissance`, puis le jalon SAV-042 du wiki `didoun31770-ui/jalberterie-wiki`. Respecter la décision d'hébergement sur un sous-domaine privé de l'Atelier des Curiosités (adresse candidate non encore publiée), et vérifier l'état réel du dépôt et du Drive ATC `04 - Château de Savignac-Mona / Portail Propriétaire`. Ne pas recommencer le transfert des 62 fichiers ni redévelopper le module de sécurité déjà testé 13/13. Poursuivre les tâches ouvertes par priorité, sans exposer de données privées, sans modifier Papa/Ispagnac, et actualiser ce registre après chaque étape.
