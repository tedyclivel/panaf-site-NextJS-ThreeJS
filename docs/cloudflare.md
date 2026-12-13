# Déploiement PANAF sur Cloudflare Workers

PANAF conserve ses pages Next.js dynamiques, ses deux API et les scènes 3D. OpenNext 1.20.20 supporte Next.js 16.5, Wrangler 4.173.1 est verrouillé. Ne pas choisir Pages ni un export statique.

## Validation locale
Node 22, npm 11.6.2 : npm ci ; npm run cf:build ; npm run cf:check ; npm run cf:preview.
Dans un deuxième terminal, PANAF_SMOKE_URL=http://127.0.0.1:8787 npm run cf:smoke.
La CI Cloudflare effectue un dry-run et des requêtes via workerd sans compte ni identifiants externes. L'ensemble des tests Next.js existants reste obligatoire.

## Workers Builds (après recette et approbation du client)
Dans Workers & Pages, connecter GitHub, choisir tedyclivel/panaf-site-NextJS-ThreeJS, créer le Worker **panaf-site**.
- Branche de production : main ; builds des autres branches désactivés.
- Répertoire : / ; Node : 22 (NODE_VERSION=22).
- Build : npm run cf:build
- Deploy : npm run cf:deploy
- Variables de build : NEXT_TELEMETRY_DISABLED=1, SITE_INDEXABLE=false, PANAF_SHOW_ORIGINALS=false. NEXT_PUBLIC_SITE_URL=https://<domaine HTTPS réel>. NEXT_PUBLIC_WHATSAPP_NUMBER seulement si confirmé.
- Variables runtime : PANAF_CONTACT_PLATFORM=cloudflare, CONTACT_ENABLED=false, SITE_INDEXABLE=false. Ne pas copier les secrets dans les variables publiques ou Git.
- Aucun R2 requis pour la configuration initiale sans ISR persistant. Vérifier la taille compressée du Worker (limite selon le plan) lors du dry-run. Ne pas souscrire à un plan payant sans accord.

Le formulaire n'envoie aucun e-mail tant que CONTACT_ENABLED n'est pas true et que Resend et Redis REST ne sont pas configurés. Les secrets EMAIL_PROVIDER_API_KEY et RATE_LIMIT_TOKEN ainsi que CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL et RATE_LIMIT_URL sont à ajouter au runtime via le dashboard. Vérifier le domaine d'envoi, le consentement et la limitation par IP avant activation. La valeur cf-connecting-ip est utilisée uniquement dans le mode Cloudflare.

La CI GitHub ne déploie pas : la connexion native Workers Builds est l'unique mécanisme automatique. Ne connecter main qu'après validation des droits des médias, des données et de la recette. Ne pas mettre de documents fonciers ou fontes sous licence dans le dépôt. Pour activer l'indexation après accord, renseigner PANAF_DEPLOY_ENV=production et SITE_INDEXABLE=true au build et au runtime, avec URL canonique réelle. Les previews doivent conserver noindex.

Vérifier dans Deployments/Builds le SHA Git de la version, tester les trois routes et les médias, puis utiliser PANAF_SMOKE_URL=https://<worker> npm run cf:smoke. Le smoke test ne soumet jamais de demande valide à un formulaire activé. Revenir au dernier déploiement sain depuis Cloudflare en cas d'incident.

Les quatre MP4 utilisent un wrapper Worker limité aux chemins vidéo, avec réponses HTTP 206/416 et HEAD. Les autres routes restent déléguées au Worker OpenNext généré. Le fallback lit au plus la taille d’un clip (environ 2 Mio dans ce dépôt), sans stocker de vidéo dans le bundle.
