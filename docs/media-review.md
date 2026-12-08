# Import des photographies
Le lot de médias est séparé du dépôt public. Les fichiers originaux basse définition sont conservés à leur résolution native. Les références de projets ne sont pas associées aux fiches Ekabita sans confirmation, et aucune image de titre foncier n'est intégrée.
1. Vérifier droits de publication, consentements des personnes, attribution et exactitude des légendes de chaque image.
2. Extraire uniquement les médias approuvés dans public/images/originals/ ; ne pas copier d'archive brute ni de titre foncier. Le lot fourni séparément est organisé avec les noms attendus.
3. Définir PANAF_ORIGINAL_MEDIA_APPROVED=true avant le build. Le module src/lib/media.ts active les visuels disponibles par catégorie. Sans cette variable ou sans fichier, les scènes/illustrations existantes restent utilisées.
4. Pour Vercel, les médias autorisés devront être réellement présents dans l'arbre déployé ; le dossier est ignoré par Git par défaut. Seul le propriétaire peut décider de les publier dans ce dépôt public (ajouter les fichiers approuvés explicitement). Redéployer et vérifier les légendes.
Les visuels de 200 × 200 ne sont pas utilisables comme photographie panoramique ; demander les originaux HD. Le kit constitue un lot à valider et non un transfert automatique de droits.
