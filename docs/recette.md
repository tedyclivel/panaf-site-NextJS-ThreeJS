# Recette — état de développement
AC-01 à AC-10 : voir PRD. Les pages et parcours sont en cours de validation automatisée. Les études 3D sont procédurales, pas des reproductions de biens.
## Avant production
- Valider le logo, l'ensemble des médias, les offres, la disponibilité, les droits et les mentions légales.
- Configurer Resend (expéditeur vérifié), service Redis REST compatible Upstash, WhatsApp et domaine ; ne jamais mettre de secrets dans Git.
- Vérifier le formulaire en succès et échec sans envoyer d'email réel en CI ; revue anti-spam et vie privée.
- Tester sur appareils physiques, notamment Safari iOS et Android, sans WebGL et avec réduction de mouvement.
- Mesurer LCP/CLS/INP et FPS ; effectuer une revue accessibilité.
- Activer SITE_INDEXABLE uniquement après validation sur production Vercel.
- Configurer les protections de branches, faire valider la PR et la préproduction, puis promotion main.
