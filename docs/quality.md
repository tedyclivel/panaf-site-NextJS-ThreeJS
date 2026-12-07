# Qualité et contrôle avant livraison
Vitest couvre le calcul des prix, les filtres, la validation et le comportement serveur du contact avec fournisseurs simulés. Playwright contrôle les routes, parcours, galerie, SEO sans JavaScript, accessibilité axe, fallback sans WebGL, préférences de mouvement et captures desktop/mobile. Le test WebGL logiciel peut être ignoré si le runner ne le supporte pas. Il ne prouve pas la fluidité d'un GPU réel.
Le rapport de CI doit correspondre au SHA livré. Ne pas confondre code compilé et validation métier. Lighthouse et mesures LCP/CLS/INP sur une preview restent nécessaires ; les tests de rendu GPU doivent être faits sur appareils physiques. La checklist AC-01 à AC-10 reste à compléter avec les preuves de recette.

CI 47853662601 : 29 tests navigateur réussis, 1 ignoré (capture WebGL réservée au desktop) ; capture WebGL réussie. Rapport inspecté : cadrage du hero trop serré, corrigé dans le commit suivant. Nouvelle inspection après CI nécessaire.
