# ERA XV 4.0

**Toutes les époques. Un seul XV.**

**Jouer** : [skysaks.github.io/ERA-XV](https://skysaks.github.io/ERA-XV/) — version autonome hors ligne (`dist/era-xv.standalone.html`, CSP stricte).

![ERA XV sur ordinateur et téléphone](docs/captures/carte-sociale.png)

> © 2026 Florian Iglesias — Tous droits réservés. Ce dépôt est public à titre de portfolio uniquement.
> Aucune licence n'est concédée : copie, modification, distribution ou exploitation interdites sans accord écrit. Voir [LICENSE](LICENSE). Jeu de draft de rugby à XV : 15 choix, un XV, une saison, puis comparer, défier, revenir demain.

15 tirages « équipe + époque », un joueur par tirage, placement automatique sur les 15 numéros, plan de match, saison simulée de 26 matchs dans la Ligue ERA (14 équipes historiques, barème à bonus, phases finales à 6). Puis la **Troisième mi-temps** : huit façons de jouer avec les mêmes 3 279 joueurs. Dérivé du moteur ERA XI (football), entièrement séparé de lui.

## La Troisième mi-temps

| Jeu | Principe |
|---|---|
| **Le Fil** (chaque jour) | Relier deux joueurs par les équipes qu'ils ont partagées, en aussi peu de liens que possible |
| **Carrière mystère** (chaque jour) | Trouver un joueur en six réponses ; chaque erreur dévoile une de ses équipes |
| **Le Tee** (chaque jour) | Six pénalités à taper, vent compris : une touche pour la direction, une pour la longueur. Les poteaux ont leur vraie largeur vue du ballon, et la note de tir au but du buteur ralentit le curseur |
| **Dynastie** | Un XV, six cycles de Coupe du monde : sept recrues entre deux cycles, tout le monde vieillit (le cinq de devant moins vite), deux objectifs ratés et c'est fini |
| **Coupe des légendes** | Son dernier XV contre quinze nations à leur sommet, au format du Mondial 1987 |
| **Choc des époques** | N'importe quelle équipe contre une autre : probabilités mesurées sur 600 matchs, récit essai par essai |
| **Ton double** | Un rival qui apprend, sur l'appareil, comment tu draftes, puis t'affronte sur le même tirage |
| **Par du tirage** | Sous chaque résultat : ce que le XV vaut par rapport au meilleur XV qui se trouvait dans les offres reçues |

![Choc des époques](docs/captures/choc-des-epoques.png)

Historique des versions : [CHANGELOG.md](CHANGELOG.md).

## Un jeu, tous les formats

Fichier hors ligne, site, application installable, [balise dans un autre site](docs/INTEGRATION.md), [projet iOS et Android](mobile/README.md). Clavier, lecteur d'écran et jeu lu à voix haute. `/` ou Ctrl/⌘ K trouve un joueur, une équipe, un mode ou un réglage.

## Contenu

| Chemin | Rôle |
|---|---|
| `src/engine/` | Moteur pur TypeScript (aucune dépendance au navigateur). Cœur : postes, placement, match, saison, draft, modes, défis, bots. 2.0 : récit de saison, informations de draft, unités, rapports, traits. **2.1** : `official.ts` (validation d'un résultat par recalcul, versions), `featured.ts` (Daily, hebdo, événements : un seul modèle), `themes.ts` (filtres de pool réutilisables), `rarity.ts`. `version.ts` : moteur 3, moteurs 1 et 2 toujours rejouables |
| `src/games/` | **3.0** : les jeux de la Troisième mi-temps, en TypeScript pur et déterministe, textes compris (trois langues côte à côte) |
| `src/data/` | 202 équipes-époques (114 sélections et tournées des Lions, 88 clubs), 5 409 versions, 3 279 joueurs, de 1963 à novembre 2026 ; notes [contrôlées par les résultats réels](docs/data-quality.md) (`revisions.ts`) ; `validate.ts`, `captains.ts`, `encounters.ts` (généré) ; règles d'extension : `src/data/README.md` |
| `src/shell/` | Ce qui entoure le jeu : focus, bouton Retour, voix, cadre, installation, calculs par tranches |
| `src/ui/` | React 18 + Tailwind v4. **2.1** : `daily.ts`, `challenges.ts`, `history.ts`, `resume.ts`, `profile.ts`, `trophies.ts`, `leaderboard.ts`, `share.ts`, `analytics.ts` ; écrans Profil, Archives, Mes défis, Partage, Notice (états d'erreur) ; `components/Coach.tsx` (onboarding), `components/compare.tsx`. **3.0** : `screens/extra/` |
| `tests/` | 108 tests : moteur, refonte 2.0, garanties de lancement (graines, Daily, défis, reprise, versions, filtres, validateur, score officiel, rareté, classements, rétention), compatibilité des moteurs (126 drafts par version, rejoués à l'identique), jeux de la Troisième mi-temps |
| `e2e/e2e.py` | Parcours complets dans Chromium à 320 / 360 / 375 / 390 / 430 / 1280 px, dont rétention (première visite, lendemain, abandon au tour 8), défis, Troisième mi-temps, salons en direct sur `e2e/room-mock.js` |
| `scripts/` | Build, polices, calibration, audit et import de données, rareté de rencontre, contrôle i18n |
| `docs/` | `LAUNCH.md` (pré-lancement, backend, droits), `DESIGN.md`, `RUGBY.md`, `CALIBRATION.md`, `data-quality.md`, `data-import-sample.csv` |
| `dist/` | Généré par `npm run build`, non versionné : `era-xv.html` (artefact, React depuis cdnjs avec contrôle d'intégrité SRI) et `era-xv.standalone.html` (autonome, hors ligne, CSP stricte) |

## Commandes

```bash
npm ci
npm run build          # dist/era-xv.html + dist/era-xv.standalone.html ; ERA_ANALYTICS_URL=… pour un envoi d'analytics
npm run build:site     # dist/site/ : application installable et balise d'intégration
npm run check          # typecheck + tests + i18n + audit des données
npm run calibrate      # N=400 ; --write enregistre le relevé dans build/calibration.md
npm run encounters     # après toute modification des données
npm run import:data -- check fichier.csv
npm run e2e            # python3 + playwright (Chromium) ; captures dans e2e/shots/
```

## Publication en artefact

`dist/era-xv.html`, capacités `{ "room": {}, "downloads": true }` : salons en direct (présence seule) et enregistrement de la carte de partage (le visiteur confirme). Tout le reste (Daily, défis, profil, historique) vit dans le stockage local de l'appareil ; aucun classement global n'est affiché tant qu'aucun serveur ne vérifie les résultats.

## Limites connues

- Unicité de la tentative officielle du Daily tenue par l'appareil ; classements compétitifs et profil multi-appareils : backend requis (`docs/LAUNCH.md`).
- QA automatisée sous Chromium avec émulation mobile ; test sur Safari iOS et Chrome Android réels à faire.
- Salons en direct testés contre une maquette stricte du contrat `room`.
- Notes = estimations éditoriales (`docs/data-quality.md`).
- Notes révisées en 4.0 : les clubs ne sont corrigés que par la cohérence entre versions, faute d'historique ouvert de leurs matchs.
- Ton double ne connaît que six critères et apprend sur les 24 dernières parties de l'appareil.
- Projets natifs : génération vérifiée, compilation et essai sur appareil à faire.
- Équipes ajoutées en 3.0 : effectifs de Coupe du monde contrôlés sur les listes d'effectifs des tournois ; effectifs de clubs et de tournées recoupés, pas vérifiés ligne à ligne (confiance « moyenne » dans les données).

## Sécurité

- Les liens de défi et les présences des salons en direct sont des données non fiables : formes validées, scores recalculés à partir des choix, noms nettoyés (caractères de contrôle, invisibles et d'inversion bidirectionnelle retirés, 24 caractères max).
- `dist/era-xv.html` charge React depuis cdnjs avec empreinte SRI : un fichier altéré sur le CDN est refusé par le navigateur.
- `dist/era-xv.standalone.html` porte une Content-Security-Policy qui interdit toute connexion réseau (seul l'éventuel endpoint d'analytics configuré au build est autorisé).
- Aucune donnée personnelle n'est envoyée : analytics locales par défaut, identifiants et textes libres filtrés.
- Signalement d'une faille : [SECURITY.md](SECURITY.md).

## Mentions légales

© 2026 Florian Iglesias. Tous droits réservés — voir [LICENSE](LICENSE). Les contributions de code ne sont pas acceptées ([CONTRIBUTING.md](CONTRIBUTING.md)).

ERA XV est un projet indépendant. Il n'est affilié à aucun club, fédération, ligue (dont World Rugby, la FFR et la LNR) ni joueur, et n'est approuvé par aucun d'eux. Les noms d'équipes, de compétitions et de joueurs sont cités à titre descriptif, comme faits historiques, et restent la propriété de leurs titulaires. Aucun logo, maillot ni photographie n'est utilisé. Polices Archivo et IBM Plex Mono sous SIL Open Font License (`assets/fonts/`).
