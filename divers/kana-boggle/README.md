# Kana Boggle — dictionnaire JMdict-B NG

Application web statique : aucun serveur applicatif n'est requis en production.

## Préparer les données (une seule fois avant publication)

Prérequis : Conda (Miniconda, Anaconda ou Miniforge) et une connexion Internet.

```bash
conda env create -f environment.yml
conda activate kana-boggle
python tools/download_jmdict.py
python tools/build_dictionary.py
```

Cette étape génère `data/dictionary.json`. **Ce fichier doit être inclus dans le déploiement** : il n'est pas fourni dans l'archive source et le jeu ne peut pas démarrer sans lui.

JMdict-B NG provient du dépôt officiel EDRDG. Les lectures compatibles hiragana sont compilées avec les restrictions de lecture et de graphie. Voir `licenses/EDRDG-JMdict.txt` ; JMdict est distribué sous CC BY-SA 4.0.

## Tester en local

Depuis le dossier `kana-boggle` :

```bash
python -m http.server 8000
```

Ouvrir http://localhost:8000. Ne pas ouvrir `index.html` directement avec `file://` : le navigateur bloque le chargement du dictionnaire JSON.

## Publier sur un hébergement web

Le site est constitué de fichiers statiques. Après avoir généré `data/dictionary.json`, téléversez le contenu du dossier `kana-boggle` (y compris `data/dictionary.json`) vers votre hébergement, en conservant l'arborescence. GitHub Pages convient parfaitement : dans le dépôt, ouvrez Settings → Pages, choisissez « Deploy from a branch », puis la branche et le dossier qui contient `index.html` (souvent `/(root)`). Si le jeu est dans un dépôt de projet, l'URL sera généralement `https://utilisateur.github.io/nom-du-depot/`. Le site fonctionne aussi dans ce sous-dossier grâce aux chemins relatifs. Aucun serveur Python ne tourne en production.

Si le site est publié dans un sous-dossier, les chemins relatifs sont conservés. Vérifiez que `data/dictionary.json` est accessible à l'adresse `https://votre-domaine/chemin/data/dictionary.json`.

## Règles et tailles

- Grilles disponibles : 3×3, 4×4 et 5×5.
- Les cases voisines horizontalement, verticalement ou en diagonale peuvent être enchaînées ; une case ne peut pas être utilisée deux fois.
- Barème par nombre de cases utilisées : 1–2 cases = 0 point ; 3–4 = 1 ; 5 = 2 ; 6 = 3 ; 7 = 5 ; 8 ou plus = 11.
- Un mot déjà trouvé ne rapporte pas de points une seconde fois.
- Une partie dure 3 minutes.

Le score est calculé à partir du nombre de cases, et non du nombre de caractères Unicode : un kana combiné tel que « きゃ » occupe une seule case, comme dans la grille.

## Architecture

- `src/main.js` : interface et interactions tactiles/pointeur.
- `src/game.js` : génération des grilles, validation, solutions et score.
- `src/dictionary.js` : chargement du dictionnaire JSON.
- `tools/` : téléchargement et compilation de JMdict-B NG.
- `data/dictionary.json` : dictionnaire compilé à générer avant publication.

## Limites connues

Les formes conjuguées ne sont pas générées automatiquement ; le jeu utilise les lectures lexicales du dictionnaire compilé. Il s'agit d'une version web statique : le score et les parties ne sont pas sauvegardés sur un serveur.

### Publication GitHub Pages (pas à pas)

1. Générez `data/dictionary.json` avec les commandes ci-dessus.
2. Ajoutez et poussez tous les fichiers du dossier du jeu dans le dépôt GitHub. Vérifiez que `index.html`, `style.css`, `src/` et `data/dictionary.json` sont bien dans le dossier publié.
3. Dans GitHub : **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Sélectionnez la branche (par exemple `main`) et le dossier qui contient `index.html` (`/(root)` ou `/docs`), puis enregistrez.
5. Attendez la fin du déploiement et ouvrez l'URL affichée dans Settings → Pages.

Contrôle rapide après publication :
- ouvrez l'URL publique du jeu ;
- ouvrez directement `.../data/dictionary.json` : le navigateur doit afficher un JSON, pas une page 404 ;
- essayez de lancer une partie et de sélectionner un mot ;
- testez le glisser tactile sur un téléphone.

Si le dépôt héberge déjà un autre site, publiez Kana Boggle dans un sous-dossier dédié et choisissez le dossier racine approprié. Ne remplacez pas l'index du site existant sans vérifier son organisation.
