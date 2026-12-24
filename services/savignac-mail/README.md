# SAV-085 — Service mail (prototype non déployé)
SMTP OVH 465 TLS à vérifier en conditions réelles. Aucun secret dans GitHub.
Depuis ce dossier : npx wrangler login ; npx wrangler secret put SMTP_PASSWORD ; npx wrangler secret put TURNSTILE_SECRET ; npx wrangler deploy.
Créer un widget Turnstile limité aux deux domaines publics. Conserver la clé publique pour intégration ultérieure.
Vérifier POST /send avec jeton réel depuis le site, réception dans la boîte officielle et Reply-To. Tester rejet origine, jeton, validation, limitation et erreur SMTP.
Ne pas brancher le site avant recette. SMTP 250 signifie accepté par le serveur, pas livraison garantie. Idempotence durable et gestion des résultats incertains à finaliser avant production.
