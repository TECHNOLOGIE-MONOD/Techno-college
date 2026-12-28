# Techno-college

Bienvenue sur le site pédagogique de technologie du collège Théodore Monod. Cet espace met à la disposition des élèves de la 6e à la 3e les ressources de l’enseignement de technologie : cours, activités, projets, consignes et outils numériques. Les contenus sont organisés par niveau et s’appuient sur les programmes en vigueur des cycles 3 et 4.

Le site est publié avec GitHub Pages et ne nécessite ni serveur dédié ni étape de compilation.

## Organisation

- `index.html` : accueil et choix du niveau.
- `6e.html`, `5e.html`, `4e.html`, `3e.html` : espaces élèves.
- `4e-sequence-1.html` : éclairage intelligent et sobriété énergétique.
- `4e-sequence-2.html` : le réseau informatique, avec podcast et fichiers Filius.
- `4e-sequence-3.html` : aménagement d’un espace de télétravail avec SketchUp 8.
- `assets/style.css` : styles partagés.
- `ressources/4e/sequence-1/` : six documents PDF élèves.
- `ressources/4e/sequence-2/` : cinq PDF élèves, deux simulations Filius et un podcast MP3.
- `ressources/4e/sequence-3/` : quatre fiches activités, quatre fiches de connaissances individuelles, page de garde élève actualisée (1 page), grille environnementale et onze modèles SketchUp 8.

Pour ajouter une séquence, créer une page HTML sur le modèle de la séquence 1, déposer les fichiers dans un dossier de ressources distinct et ajouter un lien depuis la page du niveau. Pour chaque PDF, prévoir un lien de consultation et un lien de téléchargement. Vérifier que les fichiers destinés à une diffusion publique ne contiennent ni données personnelles ni code d'accès à une classe.

## Corrections protégées

La page `corrections-4e-sequence-1.html` permet de déverrouiller les trois corrections d’activités à l’aide d’un code distribué par le professeur. Les seuls fichiers déposés dans le dépôt sont chiffrés (AES-256-GCM et PBKDF2-SHA-256) ; aucun PDF professeur en clair ni code d’accès n’est stocké sur le site. Le déchiffrement s’effectue dans le navigateur, via HTTPS. Pour remplacer un corrigé ou changer le code, il faut rechiffrer les fichiers et actualiser leur manifeste.

## Évaluations protégées

La page `evaluations-4e-sequence-1.html` regroupe les trois sujets de la séquence 1, le corrigé LUMOS et la fiche pédagogique. Ces cinq PDF sont chiffrés avec AES-256-GCM et PBKDF2-SHA-256, avec un code et un manifeste indépendants de ceux des corrections. Aucun PDF ni code en clair ne figure dans les ressources publiées.


## Séquence 2 : ressources protégées

Les pages `corrections-4e-sequence-2.html` et `evaluations-4e-sequence-2.html` utilisent les codes respectifs de la séquence 1, avec des sels, nonces et contextes cryptographiques indépendants. Les corrections des activités 1 et 2 sont dans le premier espace. Le sujet d’évaluation, le corrigé et la fiche pédagogique sont dans le second. Aucun PDF professeur en clair ni code d’accès n’est stocké dans le dépôt.


## Séquence 3 : corrections protégées

La page `corrections-4e-sequence-3.html` utilise le code des corrections des séquences précédentes, avec un sel, des nonces et un contexte cryptographique indépendants. Les quatre corrigés sont chiffrés ; aucun PDF professeur en clair ni code d'accès n'est déposé dans le dépôt.



Les modèles SketchUp 8 sont dans `ressources/4e/sequence-3/sketchup/`. Les modèles volumineux sont compressés en paquets gzip et reconstitués dans le navigateur par `assets/sketchup-sequence-3.js`, avec contrôle SHA-256 avant téléchargement du fichier `.skp` d’origine.

## Séquence 3 : évaluations protégées

La page `evaluations-4e-sequence-3.html` regroupe le sujet d’évaluation sommative, le corrigé professeur, le bordereau de compétences et la fiche pédagogique actualisée. Elle utilise le code des évaluations des séquences précédentes, avec un sel, des nonces et un contexte AES-256-GCM/PBKDF2 indépendants de ceux des corrections. Les quatre PDF sont chiffrés ; aucun de ces PDF ni le code d’accès ne figure en clair dans le dépôt.
