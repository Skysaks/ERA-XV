# ERA XV : calibration du modèle de saison

Le moteur 2 (version 3.0) connaît 186 équipes-époques au lieu de 90, dont beaucoup de modestes. Sans correction, un draft moyen perdait près de 6 points. Deux réglages ramènent le jeu là où il était :

- **tirage** : une légère attraction vers les équipes fortes (`DRAW.pull = 0.18` dans `src/engine/draft.ts`, force = moyenne des quinze meilleures notes) ; toutes les équipes restent tirables (test `tests/engine2.test.ts`) ;
- **Ligue ERA** : mêmes proportions de géants et de prétendants, sur un classement deux fois plus long (`LEAGUE_MIX`).

| Bot « compétent » | Moteur 1 (2.1) | Moteur 2 sans attraction | **Moteur 2 (3.0)** |
|---|---|---|---|
| Points moyens / 130 | 90,2 | 84,7 | **90,0** |
| 80 % des saisons entre | 76 et 104 | 69 et 100 | **76 et 104** |
| 100 points ou plus | 20,8 % | 10,6 % | **20,2 %** |
| Champions | 9,8 % | 5,5 % | **8,7 %** |

Moteur 1 et essai sans attraction : 800 drafts par bot. Moteur 2 : 2 000 drafts par bot. Le moteur 1 reste dans le code : les liens créés avant la 3.0 rejouent exactement les mêmes offres et les mêmes scores (126 drafts enregistrés sur la 2.1, `tests/fixtures/engine1.txt`).

La Dynastie a sa propre échelle (`TARGETS`, `src/games/dynasty.ts`) : 72, 80, 83, 86, 88 puis 90 points sur 130, réglée par simulation de règnes complets.

## Moteur 3 (4.0)

Même modèle, notes révisées, seize équipes de plus. La difficulté n'a pas bougé (400 drafts, bot « compétent ») : 90,0 points de moyenne sur 130, 80 % des saisons entre 75 et 104, 19,8 % à 100 ou plus, 7,0 % de champions.

---

## Moteur 2, relevé brut

### Opponent strength (best XV of each team-era)
Top 8: nzl-2015 92, lions-2001 91, eng-2003 90, fra-2023 90, irl-2023 90, lions-1974 90, lions-2025 90, nzl-1996 90
Bottom 5: geo-2015 81, rou-2015 81, uru-2019 81, fij-1987 80, ton-2011 80

### competent
- points: mean 90.0 / 130, p10 76, median 91, p90 104, max 123
- 100+: 20.2% · 120+: 0.1% · unbeaten: 0.0% · champions: 8.7%
- wins: mean 18.5 / 26 · FIT median 100 · OVR mean 87.8

### star
- points: mean 38.2 / 130, p10 16, median 35, p90 66, max 105
- 100+: 0.3% · 120+: 0.0% · unbeaten: 0.0% · champions: 0.2%
- wins: mean 7.1 / 26 · FIT median 30 · OVR mean 72.4

### random
- points: mean 18.2 / 130, p10 4, median 15, p90 37, max 86
- 100+: 0.0% · 120+: 0.0% · unbeaten: 0.0% · champions: 0.0%
- wins: mean 3.2 / 26 · FIT median 33 · OVR mean 70.8

Luck spread for one competent XV (300 seasons, same fixtures): mean 63.4, 80% range 53–76
