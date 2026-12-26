# Techno-college

Bienvenue sur le site pédagogique de technologie du collège Théodore Monod. Cet espace met à la disposition des élèves de la 6e à la 3e les ressources de l’enseignement de technologie : cours, activités, projets, consignes et outils numériques. Les contenus sont organisés par niveau et s’appuient sur les programmes en vigueur des cycles 3 et 4.

Le site est publié avec GitHub Pages et ne nécessite ni serveur dédié ni étape de compilation.

## Organisation

- `index.html` : accueil et choix du niveau.
- `6e.html`, `5e.html`, `4e.html`, `3e.html` : espaces élèves.
- `4e-sequence-1.html` : éclairage intelligent et sobriété énergétique.
- `assets/style.css` : styles partagés.
- `ressources/4e/sequence-1/` : six documents PDF.

Pour ajouter une séquence, créer une page HTML sur le modèle de la séquence 1, déposer les fichiers dans un dossier de ressources distinct et ajouter un lien depuis la page du niveau. Pour chaque PDF, prévoir un lien de consultation et un lien de téléchargement. Vérifier que les fichiers destinés à une diffusion publique ne contiennent ni données personnelles ni code d'accès à une classe.

## Corrections protégées

La page `corrections-4e-sequence-1.html` permet de déverrouiller les trois corrections d’activités, le corrigé de l’évaluation et la fiche pédagogique à l’aide d’un code distribué par le professeur. Les seuls fichiers déposés dans le dépôt sont chiffrés (AES-256-GCM et PBKDF2-SHA-256) ; aucun PDF professeur en clair ni code d’accès n’est stocké sur le site. Le déchiffrement s’effectue dans le navigateur, via HTTPS. Pour remplacer un corrigé ou changer le code, il faut rechiffrer les fichiers et actualiser leur manifeste.

## Évaluations protégées

La page `evaluations-4e-sequence-1.html` regroupe uniquement les trois sujets de la séquence 1. Les trois PDF sont chiffrés avec AES-256-GCM et PBKDF2-SHA-256, avec un code et un manifeste indépendants de ceux des corrections. Aucun PDF ni code en clair ne figure dans les ressources publiées.
