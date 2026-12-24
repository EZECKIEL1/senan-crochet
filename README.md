# Senan Crochet

Site vitrine statique pour les créations artisanales de Senan Crochet. Le site utilise HTML, CSS et JavaScript sans étape de compilation.

## Publier une réalisation

Les réalisations et leurs images sont stockées dans le dépôt GitHub. Pages CMS fournit le formulaire de publication ; aucune base de données, aucun serveur applicatif et aucun secret côté navigateur ne sont nécessaires.

### Configuration initiale

1. Connectez-vous à [Pages CMS](https://app.pagescms.org) avec le compte GitHub autorisé à gérer le dépôt `EZECKIEL1/senan-crochet`.
2. À la première connexion, installez/autorisez l’application GitHub Pages CMS pour ce dépôt.
3. Ouvrez [Senan Crochet dans Pages CMS](https://app.pagescms.org/github/EZECKIEL1/senan-crochet) et sélectionnez la branche `main`.
4. Vérifiez que la collection **Réalisations** est disponible.

Pages CMS contrôle l’accès via GitHub et les permissions du dépôt. Ne partagez pas un compte GitHub ni un mot de passe ; accordez uniquement l’accès nécessaire au dépôt.

### Publication courante

1. Dans Pages CMS, ouvrez **Réalisations** et ajoutez une réalisation.
2. Saisissez son titre et sa description, puis téléversez jusqu’à huit images JPG, PNG ou WebP.
3. Enregistrez. Pages CMS ajoute les informations à `content/creations.json` et les images à `images/publications/` dans GitHub.
4. Après le déploiement du commit, la réalisation et ses photos apparaissent dans la galerie publique, sous **Nouvelles réalisations**. Les images des cartes ouvrent également la visionneuse existante.

Les commits GitHub sont la source persistante des publications et des images : elles ne sont pas conservées dans le navigateur ni dans le système de fichiers éphémère d’un serveur.

## Déploiement

Les métadonnées publiques du dépôt indiquent `https://senan-shop.vercel.app` comme site de production. Vérifiez dans le tableau de bord Vercel que le projet est bien relié à ce dépôt et que la branche `main` déclenche un déploiement. Chaque sauvegarde Pages CMS est un commit GitHub ; le site public est actualisé quand le déploiement correspondant est terminé.

GitHub Pages n’est pas activé pour ce dépôt. Si l’hébergement est changé, gardez les chemins d’images relatifs (`images/publications/...`) afin qu’ils fonctionnent aussi sous un sous-chemin.

## Tester localement

Depuis la racine du dépôt, lancez un serveur statique, par exemple :

```bash
python -m http.server 8000
```

Puis ouvrez `http://localhost:8000`. Les nouvelles publications de `content/creations.json` sont chargées à l’ouverture de la page.
