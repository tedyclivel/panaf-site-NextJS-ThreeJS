# PANAF — Site vitrine
Site multipage francophone, Next.js App Router, TypeScript et Three.js. Cette branche constitue le socle expérimental, pas la version de livraison.
## Démarrage
Node 22 et npm 11.6.2 : exécuter npm ci. Le lockfile est versionné.
- npm run dev
- npm run lint
- npm run typecheck
- npm run test:coverage
- npm run build
- npm run test:e2e (après npx playwright install chromium et build)
## Collaboration
Issue → feature/<issue>-<nom> → PR vers develop → recette → PR vers main. Ne jamais pousser directement sur main. Voir docs/.
## Données
Aucune donnée foncière privée, aucun secret ni photo non autorisée dans ce dépôt public. La villa 3D est une étude conceptuelle, non un bien PANAF. Ne pas mettre en production avant recette et validation des contenus.

## Cloudflare Workers
Configuration OpenNext pour conserver les API et les pages dynamiques. Voir [docs/cloudflare.md](docs/cloudflare.md) pour la recette et Workers Builds. Ne pas publier avant approbation du client.
