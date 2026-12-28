# Journal des versions

## 4.0.0 (28 décembre 2026)

Les liens et les parties des versions précédentes se rejouent à l'identique (moteurs 1 et 2, `tests/fixtures/`).

### Notes et données
- **801 notes révisées** dans 79 équipes, d'après des résultats réels : niveau des sélections comparé à leur Elo, même joueur comparé à lui-même dans les mêmes années. Méthode, chiffres et limites : `docs/data-quality.md`.
- **16 équipes de plus**, 447 versions, 261 joueurs nouveaux : États-Unis 2018-19, Namibie 2015, Chili 2022-23, Irlande, Angleterre et Argentine 2011, pays de Galles 2023, Bristol, London Irish, Édimbourg, Benetton, Lyon, Bayonne, Cheetahs, Highlanders 1999, Natal 1996. Le jeu compte **202 équipes-époques, 5 409 versions, 3 279 joueurs**.
- La fiche joueur dit d'où vient la note et quelle confiance lui accorder.

### Nouveau
- **Ton double** : un petit modèle apprend, sur l'appareil, ce qui décide tes choix (note, cohésion, poste, attaque, puissance, grands noms). Il annonce combien de tes choix il devine sur des parties qu'il n'a pas vues, puis t'affronte sur le même tirage.
- **Tout trouver** : un seul champ pour les joueurs, les équipes, les modes, les jeux et les réglages. `/`, Ctrl/⌘ K, ou la loupe.
- **Jeu lu à voix haute** par la voix de l'appareil, hors ligne ; toute la draft se joue aux touches 1 à 4, R et L.
- **Bouton Retour** du téléphone et du navigateur : il ferme ce qui est ouvert, puis remonte d'écran en écran. Il quittait le jeu.

### Tous les écrans
- `npm run build:site` : application installable, qui démarre sans réseau, à n'importe quelle adresse.
- `<era-xv>` : le jeu en une balise dans un autre site, avec ses événements et trois commandes (`docs/INTEGRATION.md`).
- `mobile/` : base Capacitor pour iOS et Android.
- Accueil sur deux colonnes à partir de 1 024 px.

### Accessibilité
- Chaque nouvel écran donne le focus à son titre ; les fenêtres gardent le focus et le rendent en se fermant.
- « Texte plus grand » agrandit vraiment tout le jeu ; il ne touchait presque rien.
- axe-core ne relève rien sur les neuf écrans mesurés.

### Vitesse (processeur ralenti quatre fois)

| | 3.0 | 4.0 |
|---|---|---|
| Premier affichage | 850 ms | 200 ms |
| Plus long blocage au démarrage | 440 ms | 280 ms |
| Plus long blocage au quinzième choix | 620 ms | 150 ms |
| Plus long blocage sur l'écran de résultat | 270 ms | 70 ms |

La marque est inscrite dans la page avant la lecture du script ; attributs et anciennes notes ne sont calculés qu'à la demande ; les recherches longues avancent par tranches de 9 ms.

## 3.0.0 (28 décembre 2026)

### Données
- 96 équipes-époques ajoutées : 186 au total (90 avant), 4 962 versions (2 118) et 3 018 joueurs (1 476).
- Sélections 2025–26 : France, vainqueur du premier Nations Championship, Afrique du Sud, Nouvelle-Zélande, Angleterre. Clubs de la saison : Toulouse, Bordeaux-Bègles, Hurricanes.
- Nouvelles nations : Canada 1991, Roumanie 2015, Uruguay 2019, Portugal 2023. Six tournées des Lions de plus, dont 2025.
- Clubs jamais présents : Béziers, Brive, Perpignan, Castres, Montpellier, Newcastle, Gloucester, Sale, Ulster, Connacht, Cardiff, Ospreys, Scarlets, Glasgow, Stormers, Sharks, Lions de Johannesburg, Highlanders, Reds, Jaguares, Fijian Drua.
- Joueurs de l'année World Rugby 2025 (Malcolm Marx) et 2026 (Jordie Barrett).

### Troisième mi-temps
- Trois jeux du jour : le Fil, Carrière mystère, le Tee.
- Dynastie, Coupe des légendes, Choc des époques.
- Par du tirage sous chaque résultat ; engagement direct du XV en Coupe des légendes.
- Archives : meilleur XV de chaque équipe, et match contre elle en une touche.

### Jeu
- Quatre thèmes : Celtique et URC, Îles du Pacifique, Les outsiders, Saison 2026. Un seul pays s'ouvre à l'Écosse, à l'Argentine et aux Fidji ; Un seul club, à Bath, aux Blues, au Munster, à Northampton et aux Wasps.
- Moteur 2 : tirage légèrement attiré par les équipes fortes pour garder la difficulté de la 2.1 (`docs/CALIBRATION.md`), et garantie qu'un draft soigné se termine toujours sans joueur hors poste.
- Les liens de défi, parties en cours et historiques de la 2.1 restent jouables : chaque lien se rejoue sur le moteur qui l'a créé.

### Corrections
- Le diagnostic de composition affichait le titre et le compteur des mesures de l'appareil.

## 2.1

Passe pré-lancement : Daily XV officiel, défis asynchrones, partage, profil, palmarès, collection, archives, prise en main, historique versionné, analytics locales, validateur et import de données (`docs/LAUNCH.md`).

## 2.0

Refonte de l'interface « Modern Rugby Clubhouse » (`docs/DESIGN.md`).
