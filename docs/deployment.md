# Déploiement Vercel (alternative)
Pour Cloudflare Workers, voir [la procédure dédiée](cloudflare.md).
Le dépôt est public ; aucune archive client brute ni document foncier ne doit y être publié. Les photos et mentions légales sont à valider.
1. Importer le dépôt dans Vercel et définir main comme branche de production ; develop et PR en preview. Framework Next.js, Node 22.
2. Configurer NEXT_PUBLIC_SITE_URL en production avec le domaine HTTPS canonique. SITE_INDEXABLE=false par défaut ; activer true seulement après recette. Les previews restent noindex.
3. Configurer Resend (adresse expéditrice et domaine vérifiés) et un Redis REST compatible Upstash. Variables serveur : EMAIL_PROVIDER_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, RATE_LIMIT_URL, RATE_LIMIT_TOKEN. Confirmer NEXT_PUBLIC_WHATSAPP_NUMBER au format 237XXXXXXXXX. Ne jamais committer de valeurs secrètes. Activer CONTACT_ENABLED=true uniquement avec consentement client, domaine expéditeur et service anti-spam vérifiés ; en preview utiliser des identifiants de test ou laisser désactivé.
4. Ajouter protection main/develop : PR obligatoire, quality/e2e requis, blocage force-push et suppression, revue indépendante si équipe disponible.
5. Vérifier preview-audit, Lighthouse, appareils réels, qualité 3D, navigation sans JS, disponibilité du formulaire et approbation du client. Aucun déploiement définitif avant recette.
6. PR develop vers main, déploiement Vercel, smoke tests, Search Console. En cas d'incident, promouvoir le dernier déploiement sain, puis réconcilier Git par PR.
