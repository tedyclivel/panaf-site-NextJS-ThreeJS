# CI et verrouillage initial
Le registre npm n'était pas accessible depuis l'environnement d'initialisation. Les plages de versions déclarées doivent donc être résolues en CI, puis contrôlées et verrouillées.
1. Le job quality produit un package-lock.json, et l'archive comme artefact.
2. Télécharger et vérifier cet artefact, le committer sur la branche feature.
3. Retirer la génération conditionnelle du lockfile ; imposer npm ci exclusivement ; épingler les actions par SHA.
4. Exiger quality et e2e sur main/develop, et la revue selon le nombre de contributeurs.
5. Ne pas fusionner ni publier avant ces contrôles.
Le workflow preview-audit, les tests d'accessibilité et les mesures GPU seront complétés avec la preview et les pages finales. Le workflow security vérifie les dépendances mais ne remplace pas la détection de secrets ou une analyse complète du code.
