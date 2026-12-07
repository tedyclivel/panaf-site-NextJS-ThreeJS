# Architecture — socle v0.1
Référence : cahier des charges PANAF V2.0 (7 décembre 2026). Le PDF original n'est pas publié dans le dépôt public.
Server Components par défaut ; îlot client pour Canvas dynamique ; image de repli et contenu HTML indépendants. Le prototype de villa utilise des primitives générées, pas un modèle de bien réel.
Routes publiques : /, /a-propos, /services/[slug], /projets/[slug], /terrains/[slug], /galerie, /contact, /mentions-legales, /confidentialite. Les pages de listes correspondent à ces routes.
Indexation volontairement bloquée jusqu'à validation métier. À lever uniquement en production après configuration canonique.
## Décisions ouvertes
Audit des droits et images, modèle GLB, storyboards, polices, fournisseur d'e-mail, limitation de débit, domaine, plan Vercel, protections GitHub, tests GPU. Les formulaires ne doivent pas afficher de faux succès.
## Budget 3D
Cible : 2 Mo de modèle compressé, 30 FPS mobile / 60 FPS desktop, poster immédiat, reduced motion, pause/démontage hors écran. Le prototype doit être testé sur appareils physiques.
