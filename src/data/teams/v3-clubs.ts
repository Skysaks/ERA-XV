import { team } from '../schema';

/** Clubs added in 3.0. World Cup squads were checked against the tournament squad lists (docs/data-quality.md). */
export default [
  team({ id: 'beziers-1975', team: 'beziers', name: 'Béziers', era: '1971–81', years: [1971, 1981], kind: 'club', country: 'FRA', comp: 'top14', color: '#d23a4a', titles: ['top14:1971', 'top14:1972', 'top14:1974', 'top14:1975', 'top14:1977', 'top14:1978', 'top14:1980', 'top14:1981'], plan: 'pack', conf: 'medium', since: 2 }, `
Jack Cantoni | FB/WG | 86 | FC | FRA
Gérard Lavagne | WG | 80 | WF | FRA
René Séguier | WG/OC | 82 | WF | FRA
Michel Fabre | WG | 82 | WF | FRA
Jean-Pierre Pesteil | OC | 80 | 13D | FRA
Joseph Navarro | OC/IC | 79 | 13D | FRA
Henri Cabrol | FH | 86 | 10G | FRA gk=88
Richard Astre | SH | 90 | 9T | FRA
Armand Vaquerin | LHP/THP | 90 | PC | FRA
Jean-Louis Martin | THP | 83 | PS | FRA
Jean-Pierre Hortoland | THP/LHP | 81 | PS | FRA
Alain Paco | HK | 87 | HD | FRA
Alain Estève | LK | 87 | LE | FRA
Michel Palmié | LK | 88 | LE | FRA
Georges Senal | LK/BF | 84 | LE | FRA
Olivier Saïsset | BF/OF | 86 | FT | FRA
Christian Pesteil | N8/BF | 82 | NF | FRA
Yvan Buonomo | N8/OF | 84 | NP | FRA
Pierre Lacans | OF | 85 | FL | FRA
`),

  team({ id: 'toulouse-1987', team: 'toulouse', name: 'Toulouse', era: '1985–89', years: [1985, 1989], kind: 'club', country: 'FRA', comp: 'top14', color: '#e0313a', titles: ['top14:1985', 'top14:1986', 'top14:1989'], plan: 'flair', conf: 'medium', since: 2 }, `
Serge Gabernet | FB | 85 | FS | FRA gk=84
Eric Bonneval | WG/OC | 88 | WF | FRA
Guy Novès | WG | 84 | WF | FRA
Denis Charvet | OC | 87 | 13B | FRA
Didier Codorniou | IC/OC | 89 | 12P | FRA
Pierre Chadebech | IC | 82 | 12C | FRA
Philippe Rougé-Thomas | FH/IC | 82 | 10R | FRA
Gérald Martinez | SH | 83 | 9T | FRA
Gérard Portolan | LHP | 82 | PS | FRA
Claude Portolan | THP | 84 | PS | FRA
Serge Laïrle | LHP/THP | 80 | PS | FRA
Daniel Santamans | HK | 80 | HS | FRA
Patrick Soula | HK | 80 | HD | FRA
Jean-Marie Cadieu | LK | 83 | LE | FRA
Jean-Michel Giraud | LK | 80 | LE | FRA
Hugues Miorin | LK/BF | 81 | LA | FRA
Karl Janik | BF/OF | 83 | FT | FRA
Thierry Maset | OF/BF | 82 | FJ | FRA
Albert Cigagna | N8 | 87 | NF | FRA
`),

  team({ id: 'brive-1997', team: 'brive', name: 'Brive', era: '1996–98', years: [1996, 1998], kind: 'club', country: 'FRA', comp: 'top14', color: '#6f8fae', titles: ['euro:1997'], plan: 'flair', conf: 'medium', since: 2 }, `
Sébastien Viars | FB/WG | 84 | FC | FRA gk=82
Jérôme Carrat | WG | 85 | WF | FRA
Gérald Fabre | WG | 80 | WF | FRA
Sébastien Carrat | WG | 84 | WF | FRA
David Venditti | IC/WG | 84 | 12C | FRA
Christophe Lamaison | IC/FH | 87 | 12P | FRA gk=90
Romuald Paillat | OC | 79 | 13B | FRA
Alain Penaud | FH/IC | 88 | 10R | FRA
Lisandro Arbizu | FH/IC | 85 | 12P | ARG
Philippe Carbonneau | SH | 89 | 9K | FRA
Sébastien Bonnet | SH | 77 | 9T | FRA
Didier Casadeï | LHP | 83 | PS | FRA
Richard Crespy | THP | 82 | PS | FRA
Laurent Travers | HK | 82 | HS | FRA
Éric Allégret | LK | 81 | LC | FRA
Yvan Manhes | LK | 81 | LE | FRA
Loïc van der Linden | BF | 83 | FT | FRA
Olivier Magne | OF | 88 | FL | FRA
Régis Sonnes | OF/BF | 80 | FT | FRA
Gregori Kacala | N8/BF | 87 | NP | POL
François Duboisset | N8/BF | 80 | NF | FRA
`),

  team({ id: 'perpignan-2009', team: 'perpignan', name: 'Perpignan', era: '2008–10', years: [2008, 2010], kind: 'club', country: 'FRA', comp: 'top14', color: '#e8b52c', titles: ['top14:2009'], plan: 'pack', conf: 'medium', since: 2 }, `
Jérôme Porical | FB | 84 | FS | FRA gk=89
Adrien Planté | WG | 82 | WA | FRA
Christophe Manas | WG/FB | 81 | WF | FRA
Philip Burger | WG | 80 | WF | RSA
Julien Candelon | WG | 82 | WF | FRA
David Marty | OC | 85 | 13B | FRA
Maxime Mermoz | IC/OC | 86 | 12P | FRA
Jean-Philippe Grandclaude | OC/IC | 81 | 13D | FRA
Gavin Hume | FH/IC | 82 | 10G | RSA
Dan Carter | FH | 90 | 10G | NZL gk=91
Nicolas Laharrague | FH/FB | 81 | 10R | FRA
Nicolas Durand | SH | 82 | 9T | FRA
Florian Cazenave | SH | 78 | 9S | FRA
Perry Freshwater | LHP | 82 | PS | ENG
Jérôme Schuster | LHP | 81 | PC | FRA
Nicolas Mas | THP | 88 | PS | FRA
Kisi Pulu | THP | 80 | PS | TON
Marius Tincu | HK | 87 | HS | ROU
Guilhem Guirado | HK | 83 | HD | FRA
Rimas Álvarez Kairelis | LK | 84 | LE | ARG
Olivier Olibeau | LK | 80 | LC | FRA
Robins Tchale-Watchou | LK | 81 | LE | CMR
Jean-Pierre Pérez | BF | 82 | FT | FRA
Gregory Le Corvec | OF/BF | 82 | FT | FRA
Viliami Vaki | BF/N8 | 82 | F6 | TON
Damien Chouly | N8/BF | 84 | NF | FRA
Henry Tuilagi | N8 | 86 | NP | SAM
Gerrie Britz | BF/LK | 81 | F6 | RSA
`),

  team({ id: 'castres-2013', team: 'castres', name: 'Castres', era: '2012–18', years: [2012, 2018], kind: 'club', country: 'FRA', comp: 'top14', color: '#4a90d9', titles: ['top14:2013', 'top14:2018'], plan: 'territory', conf: 'medium', since: 2 }, `
Brice Dulin | FB | 85 | FC | FRA
Julien Dumora | FB/FH | 81 | FS | FRA gk=80
Romain Teulet | FB/FH | 82 | FS | FRA gk=93
Max Evans | WG/OC | 82 | WF | SCO
Marc Andreu | WG | 82 | WF | FRA
Romain Martial | WG | 80 | WF | FRA
Romain Cabannes | OC/IC | 82 | 13B | FRA
Rémi Lamerat | IC/OC | 84 | 12C | FRA
Thomas Combezou | OC/IC | 82 | 13D | FRA
Robert Ebersohn | IC/OC | 82 | 12P | RSA
Seremaia Bai | IC/FH | 81 | 12C | FIJ
Rémi Talès | FH | 85 | 10G | FRA
Benjamín Urdapilleta | FH | 84 | 10G | ARG gk=88
Rory Kockott | SH | 87 | 9K | FRA gk=90
Thierry Lacrampe | SH | 81 | 9S | FRA
Yannick Forestier | LHP | 82 | PS | FRA
Mihai Lazăr | LHP | 82 | PS | ROU
Karena Wihongi | THP | 81 | PC | NZL
Brice Mach | HK | 82 | HD | FRA
Marc-Antoine Rallier | HK | 81 | HD | FRA
Rodrigo Capó Ortega | LK | 85 | LE | URU
Christophe Samson | LK | 82 | LE | FRA
Loïc Jacquet | LK | 81 | LC | FRA
Yannick Caballero | BF | 81 | FT | FRA
Ibrahim Diarra | BF/N8 | 81 | FL | FRA
Mathieu Babillot | OF/BF | 84 | FT | FRA
Anthony Jelonch | BF/OF | 84 | FT | FRA
Antonie Claassen | N8/BF | 83 | NF | FRA
Alex Tulou | N8 | 82 | NP | FRA
Maama Vaipulu | N8 | 81 | NP | TON
`),

  team({ id: 'stade-francais-2015', team: 'stade-francais', name: 'Stade Français', era: '2014–17', years: [2014, 2017], kind: 'club', country: 'FRA', comp: 'top14', color: '#ec4fa1', titles: ['top14:2015'], plan: 'flair', conf: 'medium', since: 2 }, `
Hugo Bonneval | FB/WG | 83 | FC | FRA
Djibril Camara | FB/WG | 81 | FC | FRA
Jérémy Sinzelle | WG/OC | 82 | WF | FRA
Julien Arias | WG | 83 | WF | FRA
Waisea Nayacalevu | WG/OC | 84 | WF | FIJ
Geoffrey Doumayrou | OC/IC | 84 | 13B | FRA
Jonathan Danty | IC | 85 | 12C | FRA
Meyer Bosman | IC/FH | 82 | 12P | RSA
Paul Williams | OC/FB | 81 | 13D | SAM id=paul-williams-sam
Jules Plisson | FH | 82 | 10R | FRA gk=82
Morné Steyn | FH | 85 | 10G | RSA gk=93
Julien Dupuy | SH | 84 | 9K | FRA gk=86
Will Genia | SH | 87 | 9S | AUS
Heinke van der Merwe | LHP | 85 | PS | RSA
Zurabi Zhvania | LHP | 80 | PS | GEO
Rabah Slimani | THP | 86 | PS | FRA
Paul Alo-Emile | THP | 82 | PC | SAM
Laurent Sempéré | HK | 82 | HS | FRA
Rémi Bonfils | HK | 81 | HD | FRA
Alexandre Flanquart | LK | 83 | LC | FRA
Pascal Papé | LK | 85 | LE | FRA
Hugh Pyle | LK | 81 | LE | AUS
Gerhard Mostert | LK | 81 | LE | RSA
Antoine Burban | OF/BF | 84 | FT | FRA
Raphaël Lakafia | BF/N8 | 82 | FL | FRA
Jono Ross | BF/N8 | 82 | FT | RSA
Sekou Macalou | OF/BF | 83 | FL | FRA
Sergio Parisse | N8 | 91 | NF | ITA
`),

  team({ id: 'montpellier-2022', team: 'montpellier', name: 'Montpellier', era: '2021–23', years: [2021, 2023], kind: 'club', country: 'FRA', comp: 'top14', color: '#2f6fd0', titles: ['top14:2022'], plan: 'pack', conf: 'medium', since: 2 }, `
Anthony Bouthier | FB | 85 | FC | FRA
Vincent Rattez | WG/FB | 82 | WF | FRA
Gabriel Ngandebe | WG | 82 | WF | FRA
Julien Tisseron | WG | 79 | WF | FRA
Thomas Darmon | OC/IC | 80 | 13B | FRA
Arthur Vincent | OC/IC | 85 | 13D | FRA
Geoffrey Doumayrou | IC/OC | 82 | 12P | FRA
Jan Serfontein | IC/OC | 84 | 12C | RSA
Paolo Garbisi | FH/IC | 85 | 10R | ITA gk=84
Handré Pollard | FH | 86 | 10G | RSA gk=90
Louis Foursans | FH | 79 | 10G | FRA gk=82
Cobus Reinach | SH | 87 | 9S | RSA
Benoît Paillaugue | SH | 81 | 9K | FRA gk=86
Enzo Forletta | LHP | 82 | PS | FRA
Grégory Fichten | LHP | 80 | PS | FRA
Mohamed Haouas | THP | 84 | PC | FRA
Titi Lamositele | THP | 81 | PC | USA
Henry Thomas | THP | 81 | PS | WAL id=henry-thomas-wal
Guilhem Guirado | HK | 84 | HD | FRA
Jérémie Maurouard | HK | 79 | HS | FRA
Paul Willemse | LK | 87 | LE | FRA
Florian Verhaeghe | LK | 82 | LC | FRA
Bastien Chalureau | LK | 82 | LE | FRA
Tyler Duguid | LK | 81 | LC | FRA
Yacouba Camara | OF/BF | 87 | FJ | FRA
Nicolaas Janse van Rensburg | BF/LK | 82 | F6 | RSA
Fulgence Ouedraogo | OF | 83 | FL | FRA
Alexandre Bécognée | BF/N8 | 81 | FT | FRA
Zach Mercer | N8 | 89 | NF | ENG
`),

  team({ id: 'toulouse-2026', team: 'toulouse', name: 'Toulouse', era: '2025–26', years: [2025, 2026], kind: 'club', country: 'FRA', comp: 'top14', color: '#e0313a', titles: ['top14:2026'], plan: 'tempo', conf: 'medium', since: 2 }, `
Thomas Ramos | FB/FH | 90 | FC | FRA gk=94
Blair Kinghorn | FB/WG/FH | 87 | FC | SCO
Ange Capuozzo | FB/WG | 87 | FC | ITA
Matthis Lebel | WG | 85 | WF | FRA
Dimitri Delibes | WG/OC | 82 | WF | FRA
Teddy Thomas | WG | 83 | WF | FRA
Kalvin Gourgues | OC/WG | 86 | 13B | FRA
Paul Costes | OC | 84 | 13D | FRA
Pierre-Louis Barassi | OC/IC | 84 | 13D | FRA
Pita Ahki | IC | 87 | 12C | TON
Santiago Chocobares | IC | 85 | 12C | ARG
Romain Ntamack | FH/IC | 88 | 10G | FRA gk=85
Antoine Dupont | SH | 96 | 9S | FRA
Paul Graou | SH | 82 | 9T | FRA
Rodrigue Neti | LHP | 84 | PC | FRA
Cyril Baille | LHP | 87 | PC | FRA
Dorian Aldegheri | THP | 86 | PS | FRA
Julien Marchand | HK | 88 | HD | FRA
Peato Mauvaka | HK | 89 | HD | FRA
Thibaud Flament | LK | 88 | LA | FRA
Emmanuel Meafou | LK | 89 | LE | FRA
Joshua Brennan | LK/BF | 84 | LA | FRA
François Cros | BF | 89 | FT | FRA
Léo Banos | OF/BF | 82 | FJ | FRA
Jack Willis | OF | 90 | FJ | ENG
Anthony Jelonch | N8/BF | 87 | NP | FRA
Alexandre Roumat | N8/BF | 87 | NF | FRA
`),

  team({ id: 'ubb-2026', team: 'ubb', name: 'Bordeaux-Bègles', era: '2025–26', years: [2025, 2026], kind: 'club', country: 'FRA', comp: 'top14', color: '#b3395e', titles: ['euro:2026'], plan: 'flair', conf: 'medium', since: 2 }, `
Romain Buros | FB | 86 | FC | FRA
Damian Penaud | WG | 91 | WF | FRA
Louis Bielle-Biarrey | WG | 93 | WF | FRA
Pablo Uberti | WG/OC | 84 | WF | FRA
Arthur Retière | SH/WG | 82 | 9S | FRA
Nicolas Depoortère | OC | 87 | 13B | FRA
Yoram Moefana | IC/OC | 89 | 12C | FRA
Rohan Janse van Rensburg | IC | 83 | 12C | RSA
Matthieu Jalibert | FH | 91 | 10R | FRA gk=87
Maxime Lucu | SH | 89 | 9K | FRA gk=88
Jefferson Poirot | LHP | 86 | PS | FRA
Ugo Boniface | LHP | 82 | PS | FRA
Ben Tameifuna | THP | 87 | PS | TON
Sipili Falatea | THP | 85 | PC | FRA
Carlü Sadie | THP | 83 | PS | RSA
Maxime Lamothe | HK | 86 | HD | FRA
Connor Sa | HK | 79 | HD | FRA
Adam Coleman | LK | 84 | LC | TON
Boris Palu | LK/BF | 83 | LA | FRA
Cyril Cazeaux | LK | 82 | LC | FRA
Cameron Woki | BF/LK | 86 | F6 | FRA
Pierre Bochaton | BF/OF | 85 | FT | FRA
Temo Matiu | OF/BF | 84 | FJ | FRA
Marko Gazzotti | N8 | 86 | NF | FRA
Pete Samu | N8/OF | 85 | NF | AUS
`),

  team({ id: 'bath-1987', team: 'bath', name: 'Bath', era: '1984–89', years: [1984, 1989], kind: 'club', country: 'ENG', comp: 'prem', color: '#4e88d9', titles: ['prem:1989'], plan: 'flair', conf: 'medium', since: 2 }, `
Chris Martin | FB | 81 | FC | ENG id=chris-martin-bath
Tony Swift | WG | 83 | WF | ENG
Barry Trevaskis | WG | 79 | WF | ENG
Fred Sagoe | WG | 79 | WF | ENG
Jeremy Guscott | OC | 85 | 13B | ENG
Simon Halliday | OC/IC | 85 | 13D | ENG
John Palmer | IC/FH | 85 | 12P | ENG gk=84
Stuart Barnes | FH | 87 | 10R | ENG gk=86
Richard Hill | SH | 87 | 9K | ENG id=richard-hill-9
Gareth Chilcott | LHP | 85 | PS | ENG
David Sole | LHP | 84 | PC | SCO
Richard Lee | THP | 82 | PS | ENG
Graham Dawe | HK | 86 | HS | ENG
Nigel Redman | LK | 85 | LE | ENG
John Morrison | LK | 81 | LC | ENG
Damian Cronin | LK | 83 | LE | SCO
John Hall | BF | 88 | FT | ENG
Roger Spurrell | OF | 84 | FJ | ENG
Andy Robinson | OF | 87 | FJ | ENG
Paul Simpson | N8/BF | 82 | NF | ENG
David Egerton | N8 | 84 | NP | ENG
`),

  team({ id: 'leicester-1997', team: 'leicester', name: 'Leicester', era: '1994–98', years: [1994, 1998], kind: 'club', country: 'ENG', comp: 'prem', color: '#1c8a5c', titles: ['prem:1995'], plan: 'pack', conf: 'medium', since: 2 }, `
John Liley | FB | 82 | FS | ENG gk=91
Michael Horak | FB | 80 | FC | ENG
Rory Underwood | WG | 86 | WF | ENG
Steve Hackney | WG | 80 | WF | ENG
Leon Lloyd | WG/OC | 81 | WP | ENG
Waisale Serevi | FH/WG | 85 | 10R | FIJ
Will Greenwood | OC/IC | 85 | 13B | ENG
Stuart Potter | OC | 81 | 13D | ENG
Joel Stransky | FH | 88 | 10G | RSA gk=92
Niall Malone | FH/IC | 79 | 10G | IRL
Austin Healey | SH | 86 | 9S | ENG
Aadel Kardooni | SH | 82 | 9S | ENG
Graham Rowntree | LHP | 85 | PS | ENG
Perry Freshwater | LHP | 77 | PS | ENG
Darren Garforth | THP | 85 | PS | ENG
Richard Cockerill | HK | 85 | HS | ENG
Dorian West | HK | 81 | HS | ENG
Martin Johnson | LK | 93 | LE | ENG
Matt Poole | LK | 82 | LC | ENG
Fritz van Heerden | LK | 83 | LE | RSA
John Wells | BF | 83 | FT | ENG
Neil Back | OF | 89 | FJ | ENG
Martin Corry | BF/N8 | 83 | F6 | ENG
Dean Richards | N8 | 89 | NP | ENG
Eric Miller | N8/BF | 84 | NF | IRL
`),

  team({ id: 'wasps-1997', team: 'wasps', name: 'Wasps', era: '1996–99', years: [1996, 1999], kind: 'club', country: 'ENG', comp: 'prem', color: '#e8c22c', titles: ['prem:1997'], plan: 'blitz', conf: 'medium', since: 2 }, `
Gareth Rees | FB/FH | 86 | FS | CAN gk=92
Jon Ufton | FB | 79 | FC | ENG
Josh Lewsey | FB/WG | 82 | FC | ENG
Kenny Logan | WG | 84 | WF | SCO gk=84
Shane Roiser | WG | 82 | WF | ENG
Paul Sampson | WG | 81 | WF | ENG
Va'aiga Tuigamala | WG/IC | 86 | WP | SAM
Nick Greenstock | OC | 83 | 13B | ENG
Fraser Waters | OC | 82 | 13D | ENG
Rob Henderson | IC | 83 | 12C | IRL
Alex King | FH | 85 | 10R | ENG gk=80
Andy Gomarsall | SH | 83 | 9T | ENG
Mike Friday | SH | 80 | 9T | ENG
Darren Molloy | LHP | 81 | PC | ENG
Will Green | THP | 83 | PS | ENG
Ian Dunston | THP/LHP | 78 | PS | ENG
Simon Mitchell | HK | 81 | HD | ENG id=simon-mitchell-wasps
Trevor Leota | HK | 84 | HD | SAM
Simon Shaw | LK | 87 | LE | ENG
Andy Reed | LK | 82 | LE | SCO
Damian Cronin | LK | 81 | LE | SCO
Mark Weedon | LK | 82 | LC | NZL
Lawrence Dallaglio | BF/N8 | 91 | FT | ENG
Joe Worsley | BF/N8 | 82 | FT | ENG
Paul Volley | OF | 82 | FT | ENG
Mike White | OF | 80 | FJ | ENG id=mike-white-wasps
Chris Sheasby | N8 | 83 | NF | ENG
Peter Scrivener | N8/BF | 80 | NP | ENG
`),

  team({ id: 'newcastle-1998', team: 'newcastle', name: 'Newcastle', era: '1996–99', years: [1996, 1999], kind: 'club', country: 'ENG', comp: 'prem', color: '#9aa3ad', titles: ['prem:1998'], plan: 'blitz', conf: 'medium', since: 2 }, `
Tim Stimpson | FB | 84 | FS | ENG gk=86
Stuart Legg | FB/WG | 81 | FS | ENG
Tony Underwood | WG | 84 | WF | ENG
Jim Naylor | WG/OC | 81 | WF | ENG
John Bentley | WG | 82 | WP | ENG
Va'aiga Tuigamala | IC/WG | 88 | 12C | SAM
Alan Tait | OC/FB | 87 | 13B | SCO
Rob Andrew | FH | 88 | 10G | ENG gk=91
Jonny Wilkinson | FH/IC | 84 | 10G | ENG gk=91
Gary Armstrong | SH | 90 | 9S | SCO
Nick Popplewell | LHP | 85 | PC | IRL
George Graham | LHP/THP | 82 | PC | SCO
Paul Van-Zandvliet | THP | 80 | PS | ENG
Marius Hurter | THP | 84 | PS | RSA
Ross Nesdale | HK | 82 | HS | IRL
Garath Archer | LK | 85 | LE | ENG
Doddie Weir | LK | 86 | LC | SCO
Peter Walton | BF | 82 | FT | SCO
Steve O'Neill | BF/OF | 78 | FT | ENG
Richard Arnold | OF/BF | 81 | FJ | NZL
Pat Lam | N8/BF | 88 | NP | SAM
Dean Ryan | N8 | 84 | NP | ENG
Ross Beattie | BF/N8 | 80 | F6 | SCO
`),

  team({ id: 'northampton-2000', team: 'northampton', name: 'Northampton', era: '1999–2001', years: [1999, 2001], kind: 'club', country: 'ENG', comp: 'prem', color: '#2e9e5b', titles: ['euro:2000'], plan: 'pack', conf: 'medium', since: 2 }, `
Paul Grayson | FH | 86 | 10G | ENG gk=92
Nick Beal | FB/WG | 82 | FC | ENG
Craig Moir | WG | 80 | WF | WAL
Ben Cohen | WG | 87 | WP | ENG
Allan Bateman | OC | 85 | 13B | WAL
Matt Allen | IC/OC | 79 | 12C | ENG
Ali Hepher | FH/IC | 78 | 10G | ENG gk=80
Dominic Malone | SH | 81 | 9S | ENG
Johnny Bramhall | SH | 78 | 9T | ENG
Garry Pagel | LHP | 85 | PS | RSA
Mattie Stewart | THP | 81 | PS | SCO
Robbie Morris | THP | 80 | PC | ENG
Federico Méndez | HK/THP | 86 | HD | ARG
Steve Thompson | HK | 82 | HD | ENG
Tim Rodber | LK/BF | 88 | LA | ENG
Andrew Newman | LK | 79 | LC | ENG
Olivier Brouzet | LK | 84 | LC | FRA
Jon Phillips | LK | 80 | LE | ENG
Richard Metcalfe | LK | 82 | LC | SCO
Don MacKinnon | BF | 83 | FT | AUS id=don-mackinnon
Budge Pountney | OF | 88 | FJ | SCO
Pat Lam | N8 | 89 | NP | SAM
Grant Seely | N8/BF | 79 | NF | ENG
`),

  team({ id: 'gloucester-2003', team: 'gloucester', name: 'Gloucester', era: '2001–04', years: [2001, 2004], kind: 'club', country: 'ENG', comp: 'prem', color: '#cf3b4a', plan: 'pack', conf: 'medium', since: 2 }, `
Thinus Delport | FB/WG | 84 | FC | RSA
Marcel Garvey | WG | 81 | WF | ENG
James Simpson-Daniel | WG/OC | 86 | WF | ENG
Diego Albanese | WG | 83 | WF | ARG
Terry Fanolua | OC | 84 | 13B | SAM
Robert Todd | IC/OC | 82 | 12C | ENG id=robert-todd-glo
Henry Paul | IC/FH | 84 | 12P | ENG gk=85
Ludovic Mercier | FH | 84 | 10G | FRA gk=92
Duncan McRae | FH/FB | 82 | 10R | AUS
Andy Gomarsall | SH | 85 | 9T | ENG gk=82
Clive Stuart-Smith | SH | 78 | 9T | ENG
Trevor Woodman | LHP | 87 | PC | ENG
Rodrigo Roncero | LHP | 84 | PS | ARG
Phil Vickery | THP | 89 | PS | ENG
Andy Deacon | THP | 80 | PS | ENG
Olivier Azam | HK | 84 | HD | FRA
Chris Fortey | HK | 80 | HS | ENG
Rob Fidler | LK | 82 | LC | ENG
Mark Cornwell | LK | 80 | LC | ENG
Alex Brown | LK | 82 | LC | ENG
Ed Pearce | LK/N8 | 77 | LC | ENG
Jake Boer | BF/OF | 87 | FJ | RSA
Peter Buxton | BF | 81 | F6 | ENG
Andy Hazell | OF | 84 | FJ | ENG
Junior Paramore | N8 | 84 | NP | SAM
James Forrester | N8/BF | 83 | NF | ENG
`),

  team({ id: 'sale-2006', team: 'sale', name: 'Sale', era: '2004–07', years: [2004, 2007], kind: 'club', country: 'ENG', comp: 'prem', color: '#3f7bd0', titles: ['prem:2006'], plan: 'flair', conf: 'medium', since: 2 }, `
Jason Robinson | FB/WG | 89 | FC | ENG
Mark Cueto | WG/FB | 87 | WF | ENG
Steve Hanley | WG | 82 | WP | ENG
Oriol Ripol | WG | 82 | WF | ESP
Chris Mayor | OC/WG | 80 | 13D | ENG
Mark Taylor | OC | 84 | 13D | WAL
Elvis Seveali'i | OC/IC | 82 | 12C | SAM
Charlie Hodgson | FH | 88 | 10R | ENG gk=89
Daniel Larrechea | FH/FB | 80 | 10G | FRA gk=82
Richard Wigglesworth | SH | 82 | 9K | ENG
Valentin Courrent | SH/FH | 82 | 9K | FRA gk=85
Ben Foden | SH/FB | 80 | 9S | ENG
Andrew Sheridan | LHP | 88 | PS | ENG
Lionel Faure | LHP | 82 | PS | FRA
Barry Stewart | THP | 80 | PS | SCO
Stuart Turner | THP | 81 | PS | ENG
Sébastien Bruno | HK | 85 | HS | FRA
Andy Titterrell | HK | 82 | HD | ENG
Ignacio Fernández Lobbe | LK | 85 | LC | ARG
Chris Jones | LK/BF | 83 | LA | ENG
Dean Schofield | LK | 82 | LC | ENG
Christian Day | LK | 79 | LC | ENG
Jason White | BF | 88 | FT | SCO
Magnus Lund | OF | 83 | FL | ENG
Juan Martín Fernández Lobbe | OF/N8 | 86 | FL | ARG
Sébastien Chabal | N8/LK | 89 | NP | FRA
`),

  team({ id: 'harlequins-2012', team: 'harlequins', name: 'Harlequins', era: '2011–13', years: [2011, 2013], kind: 'club', country: 'ENG', comp: 'prem', color: '#c24a8b', titles: ['prem:2012'], plan: 'tempo', conf: 'medium', since: 2 }, `
Mike Brown | FB | 87 | FC | ENG
Ugo Monye | WG | 83 | WF | ENG
Tom Williams | WG | 80 | WF | ENG
Sam Smith | WG | 79 | WF | ENG
George Lowe | OC | 82 | 13B | ENG
Matt Hopper | OC/IC | 80 | 13D | ENG
Jordan Turner-Hall | IC | 83 | 12C | ENG
Tom Casson | IC | 77 | 12C | ENG
Nick Evans | FH | 89 | 10R | NZL gk=91
Ben Botica | FH | 79 | 10R | NZL gk=82
Danny Care | SH | 87 | 9S | ENG
Karl Dickson | SH | 81 | 9T | ENG
Joe Marler | LHP | 84 | PS | ENG
Mark Lambert | LHP | 78 | PS | ENG
James Johnston | THP | 82 | PC | SAM
Will Collier | THP | 80 | PS | ENG
Joe Gray | HK | 81 | HS | ENG
Rob Buchanan | HK | 79 | HD | ENG
Olly Kohn | LK | 82 | LE | WAL
George Robson | LK | 82 | LE | ENG
Charlie Matthews | LK | 79 | LC | ENG
Maurie Fa'asavalu | BF | 83 | FL | SAM
Chris Robshaw | OF/BF | 88 | FT | ENG
Luke Wallace | OF | 81 | FJ | ENG
Nick Easter | N8 | 86 | NP | ENG
Tom Guest | N8/BF | 79 | NP | ENG
`),

  team({ id: 'wasps-2017', team: 'wasps', name: 'Wasps', era: '2015–18', years: [2015, 2018], kind: 'club', country: 'ENG', comp: 'prem', color: '#e8c22c', plan: 'flair', conf: 'medium', since: 2 }, `
Willie le Roux | FB | 87 | FC | RSA
Rob Miller | FB | 80 | FC | ENG
Charles Piutau | FB/WG | 89 | FC | NZL
Christian Wade | WG | 87 | WF | ENG
Josh Bassett | WG | 82 | WF | ENG
Frank Halai | WG | 80 | WP | NZL
Elliot Daly | OC/WG/FB | 87 | 13B | ENG
Siale Piutau | IC/OC | 82 | 12C | TON
Kurtley Beale | IC/FB | 86 | 12P | AUS
Jimmy Gopperth | FH/IC | 86 | 10G | NZL gk=91
Danny Cipriani | FH | 86 | 10R | ENG gk=82
Alapati Leiua | WG/OC | 82 | WP | SAM
Dan Robson | SH | 85 | 9S | ENG
Joe Simpson | SH | 83 | 9S | ENG
Matt Mullan | LHP | 82 | PC | ENG
Simon McIntyre | LHP | 80 | PC | ENG
Jake Cooper-Woolley | THP | 82 | PS | ENG
Marty Moore | THP | 81 | PS | IRL
Lorenzo Cittadini | THP | 81 | PS | ITA
Tommy Taylor | HK | 82 | HD | ENG
Carlo Festuccia | HK | 80 | HS | ITA
Ashley Johnson | HK/BF | 82 | HD | RSA
Joe Launchbury | LK | 89 | LA | ENG
Kearnan Myall | LK | 80 | LC | ENG
Matt Symons | LK | 80 | LE | ENG
James Gaskell | LK/BF | 81 | LA | ENG
James Haskell | BF/OF | 85 | FT | ENG
Thomas Young | OF | 84 | FJ | WAL
George Smith | OF | 88 | FJ | AUS
Guy Thompson | BF/OF | 81 | FT | ENG
Nathan Hughes | N8 | 86 | NP | ENG
`),

  team({ id: 'saracens-2023', team: 'saracens', name: 'Saracens', era: '2022–24', years: [2022, 2024], kind: 'club', country: 'ENG', comp: 'prem', color: '#b83a3a', titles: ['prem:2023'], plan: 'territory', conf: 'medium', since: 2 }, `
Alex Goode | FB/FH | 84 | FS | ENG gk=80
Elliot Daly | FB/OC/WG | 86 | FC | ENG
Max Malins | FB/WG | 82 | FC | ENG
Sean Maitland | WG | 82 | WF | SCO
Alex Lewington | WG | 80 | WA | ENG
Rotimi Segun | WG | 80 | WF | ENG
Alex Lozowski | OC/IC/FH | 83 | 13B | ENG
Duncan Taylor | OC/IC | 81 | 13D | SCO
Nick Tompkins | IC/OC | 84 | 12P | WAL
Owen Farrell | FH/IC | 89 | 10G | ENG gk=93
Manu Vunipola | FH | 78 | 10G | ENG gk=80
Ivan van Zyl | SH | 84 | 9T | RSA
Aled Davies | SH | 80 | 9S | WAL
Mako Vunipola | LHP | 85 | PC | ENG
Eroni Mawi | LHP | 80 | PC | FIJ
Marco Riccioni | THP | 83 | PS | ITA
Christian Judge | THP | 79 | PS | ENG
Jamie George | HK | 88 | HS | ENG
Theo Dan | HK | 82 | HD | ENG
Maro Itoje | LK | 90 | LC | ENG
Hugh Tizard | LK | 81 | LC | ENG
Nick Isiekwe | LK/BF | 84 | LA | ENG
Callum Hunter-Hill | LK | 78 | LC | SCO
Theo McFarland | BF/LK | 85 | LA | SAM
Andy Christie | BF/OF | 83 | FT | SCO
Ben Earl | OF/N8 | 89 | FL | ENG
Jackson Wray | BF/N8 | 80 | FT | ENG
Juan Martín González | BF/OF | 87 | FL | ARG
Billy Vunipola | N8 | 86 | NP | ENG
`),

  team({ id: 'munster-2001', team: 'munster', name: 'Munster', era: '1999–2003', years: [1999, 2003], kind: 'club', country: 'IRL', comp: 'urc', color: '#d33b3b', plan: 'pack', conf: 'medium', since: 2 }, `
Dominic Crotty | FB | 81 | FS | IRL
Jeremy Staunton | FB/FH | 80 | FC | IRL
Anthony Horgan | WG | 82 | WF | IRL
John Kelly | WG | 83 | WA | IRL
John O'Neill | WG | 79 | WF | IRL
Mike Mullins | OC | 83 | 13B | IRL
Rob Henderson | IC/OC | 84 | 12C | IRL
Jason Holland | IC/FH | 82 | 12P | NZL
Killian Keane | IC/OC | 78 | 12C | IRL
Ronan O'Gara | FH | 87 | 10G | IRL gk=92
Peter Stringer | SH | 85 | 9T | IRL
Peter Clohessy | LHP/THP | 87 | PS | IRL
Marcus Horan | LHP | 82 | PC | IRL
John Hayes | THP | 84 | PS | IRL
Keith Wood | HK | 92 | HD | IRL
Frankie Sheahan | HK | 82 | HS | IRL
Mick Galwey | LK | 85 | LE | IRL
John Langford | LK | 84 | LC | AUS
Paul O'Connell | LK | 85 | LC | IRL
Donncha O'Callaghan | LK | 80 | LE | IRL
Jim Williams | BF/N8 | 85 | FT | AUS
Alan Quinlan | BF | 83 | FT | IRL
Eddie Halvey | BF/OF | 82 | F6 | IRL
David Wallace | OF | 86 | FL | IRL
Anthony Foley | N8 | 88 | NP | IRL
`),

  team({ id: 'munster-2023', team: 'munster', name: 'Munster', era: '2022–24', years: [2022, 2024], kind: 'club', country: 'IRL', comp: 'urc', color: '#d33b3b', titles: ['urc:2023'], plan: 'territory', conf: 'medium', since: 2 }, `
Mike Haley | FB | 83 | FC | IRL
Calvin Nash | WG | 84 | WF | IRL
Shane Daly | WG/FB | 82 | WF | IRL
Simon Zebo | FB/WG | 82 | FC | IRL
Keith Earls | WG/OC | 82 | WF | IRL
Antoine Frisch | OC | 84 | 13B | FRA
Malakai Fekitoa | IC/OC | 85 | 12C | TON
Rory Scannell | IC | 80 | 12P | IRL
Alex Nankivell | IC/OC | 85 | 12C | NZL
Jack Crowley | FH/IC | 86 | 10R | IRL gk=84
Joey Carbery | FH/FB | 82 | 10R | IRL gk=84
Ben Healy | FH | 80 | 10G | SCO gk=88
Conor Murray | SH | 84 | 9K | IRL
Craig Casey | SH | 85 | 9T | IRL
Paddy Patterson | SH | 80 | 9S | IRL
Jeremy Loughman | LHP | 83 | PC | IRL
Dave Kilcoyne | LHP | 81 | PC | IRL
Josh Wycherley | LHP | 80 | PC | IRL
Stephen Archer | THP | 81 | PS | IRL
John Ryan | THP | 81 | PS | IRL
Roman Salanoa | THP | 80 | PC | IRL
Niall Scannell | HK | 82 | HS | IRL
Diarmuid Barron | HK | 82 | HD | IRL
Jean Kleyn | LK | 84 | LE | IRL
Tadhg Beirne | LK/BF | 89 | LA | IRL
RG Snyman | LK | 86 | LE | RSA
Fineen Wycherley | LK/BF | 81 | LC | IRL
Peter O'Mahony | BF | 87 | F6 | IRL
John Hodnett | OF | 84 | FJ | IRL
Alex Kendellen | OF/N8 | 82 | FL | IRL
Jack O'Donoghue | N8/BF | 82 | FL | IRL
Gavin Coombes | N8 | 85 | NP | IRL
`),

  team({ id: 'ulster-1999', team: 'ulster', name: 'Ulster', era: '1998–2000', years: [1998, 2000], kind: 'club', country: 'IRL', comp: 'urc', color: '#d9474f', titles: ['euro:1999'], plan: 'territory', conf: 'medium', since: 2 }, `
Simon Mason | FB | 84 | FS | IRL gk=93
Bryn Cunningham | FB | 79 | FS | IRL
Sheldon Coulter | WG | 80 | WF | IRL
Andy Park | WG | 79 | WF | IRL id=andy-park-uls
James Topping | WG | 81 | WF | IRL
Tyrone Howe | WG | 81 | WF | IRL
Jan Cunningham | OC | 80 | 13B | IRL
Jonny Bell | IC/OC | 84 | 12C | IRL
Riaz Fredericks | IC | 78 | 12C | RSA
Stan McDowell | OC/IC | 76 | 13D | IRL
David Humphreys | FH | 89 | 10R | IRL gk=86
Andrew Matchett | SH | 80 | 9T | IRL
Stephen Bell | SH | 78 | 9T | IRL id=stephen-bell-uls
Justin Fitzpatrick | LHP | 83 | PS | IRL
Rab Irwin | THP | 80 | PS | IRL
Gary Leslie | THP/LHP | 76 | PS | IRL
Allen Clarke | HK | 82 | HD | IRL
Ritchie Weir | HK | 76 | HS | IRL
Mark Blair | LK | 81 | LE | IRL
Gary Longwell | LK | 82 | LC | IRL
Murtagh Rea | LK | 76 | LE | IRL
Stephen McKinty | BF | 80 | FT | IRL
Andy Ward | OF | 87 | FL | IRL
Derick Topping | OF | 77 | FJ | IRL
Tony McWhirter | N8 | 82 | NP | IRL
`),

  team({ id: 'ulster-2012', team: 'ulster', name: 'Ulster', era: '2011–14', years: [2011, 2014], kind: 'club', country: 'IRL', comp: 'urc', color: '#d9474f', plan: 'pack', conf: 'medium', since: 2 }, `
Jared Payne | FB/OC | 85 | FC | IRL
Stefan Terblanche | FB | 81 | FS | RSA
Andrew Trimble | WG | 85 | WA | IRL
Craig Gilroy | WG | 82 | WF | IRL
Tommy Bowe | WG | 86 | WF | IRL
Darren Cave | OC | 82 | 13B | IRL
Paddy Wallace | IC/FH | 82 | 12P | IRL
Luke Marshall | IC | 82 | 12P | IRL
Stuart Olding | IC/FB | 80 | 12P | IRL
Paddy Jackson | FH | 82 | 10G | IRL gk=86
Ian Humphreys | FH | 80 | 10R | IRL gk=82
Ruan Pienaar | SH/FH | 88 | 9K | RSA gk=88
Paul Marshall | SH | 80 | 9S | IRL
Tom Court | LHP | 82 | PS | IRL
Callum Black | LHP | 78 | PS | IRL
John Afoa | THP | 87 | PS | NZL
Declan Fitzpatrick | THP | 79 | PS | IRL
Rory Best | HK | 87 | HD | IRL
Rob Herring | HK | 79 | HD | IRL
Johann Muller | LK | 85 | LC | RSA
Dan Tuohy | LK | 82 | LE | IRL
Lewis Stevenson | LK | 77 | LE | IRL
Iain Henderson | LK/BF | 82 | LE | IRL
Stephen Ferris | BF | 89 | FT | IRL
Robbie Diack | BF/N8 | 81 | FT | IRL
Chris Henry | OF | 84 | FJ | IRL
Willie Faloon | OF | 77 | FJ | IRL
Pedrie Wannenburg | N8/BF | 83 | FL | RSA
Nick Williams | N8 | 83 | NP | NZL
Roger Wilson | N8 | 81 | NF | IRL
`),

  team({ id: 'cardiff-1996', team: 'cardiff', name: 'Cardiff', era: '1995–98', years: [1995, 1998], kind: 'club', country: 'WAL', comp: 'urc', color: '#5a86c9', plan: 'flair', conf: 'medium', since: 2 }, `
Mike Rayer | FB | 82 | FC | WAL
Justin Thomas | FB | 81 | FC | WAL
Nigel Walker | WG | 86 | WF | WAL
Steve Ford | WG | 81 | WF | WAL
Simon Hill | WG | 80 | WF | WAL
Gareth Thomas | WG/OC | 82 | WP | WAL id=gareth-thomas
Mike Hall | OC | 84 | 13D | WAL
Leigh Davies | IC/OC | 82 | 12C | WAL
Mark Ring | IC/FH | 83 | 12P | WAL
Jonathan Davies | FH/IC | 87 | 10R | WAL id=jonathan-davies-10
Adrian Davies | FH | 82 | 10G | WAL gk=85
Rob Howley | SH | 89 | 9S | WAL
Andy Moore | SH | 80 | 9T | WAL id=andy-moore-9
Andrew Lewis | LHP | 82 | PS | WAL
Lyndon Mustoe | THP | 81 | PS | WAL
Dai Young | THP | 86 | PS | WAL
Jonathan Humphreys | HK | 83 | HD | WAL
Derwyn Jones | LK | 82 | LC | WAL
John Wakeford | LK | 79 | LE | WAL
Tony Rees | LK | 78 | LE | WAL id=tony-rees-car
Emyr Lewis | BF/N8 | 85 | FT | WAL
Hemi Taylor | BF/N8 | 84 | FL | WAL
Gwyn Jones | OF | 85 | FJ | WAL id=gwyn-jones-of
Owain Williams | OF | 81 | FL | WAL id=owain-williams-of
`),

  team({ id: 'ospreys-2010', team: 'ospreys', name: 'Ospreys', era: '2008–12', years: [2008, 2012], kind: 'club', country: 'WAL', comp: 'urc', color: '#8a8f98', plan: 'flair', conf: 'medium', since: 2 }, `
Lee Byrne | FB | 86 | FC | WAL
Barry Davies | FB | 78 | FC | WAL
Tommy Bowe | WG | 88 | WF | IRL
Shane Williams | WG | 90 | WF | WAL
Nikki Walker | WG | 82 | WP | SCO
Andrew Bishop | OC | 83 | 13D | WAL
Sonny Parker | OC/IC | 82 | 13D | WAL
Ashley Beck | IC | 81 | 12P | WAL
James Hook | IC/FH/OC | 87 | 12P | WAL gk=86
Dan Biggar | FH | 84 | 10G | WAL gk=90
Mike Phillips | SH | 88 | 9S | WAL
Rhys Webb | SH | 80 | 9S | WAL
Jamie Nutbrown | SH | 77 | 9T | NZL
Paul James | LHP | 83 | PS | WAL
Duncan Jones | LHP | 82 | PC | WAL
Adam Jones | THP | 88 | PS | WAL
Craig Mitchell | THP | 80 | PS | WAL
Huw Bennett | HK | 83 | HS | WAL
Richard Hibbard | HK | 83 | HD | WAL
Alun Wyn Jones | LK | 88 | LE | WAL
Ian Evans | LK | 83 | LC | WAL
Ian Gough | LK | 82 | LE | WAL
Jonathan Thomas | BF/LK | 83 | F6 | WAL
Jerry Collins | BF/N8 | 87 | FT | NZL
Marty Holah | OF | 86 | FJ | NZL
Justin Tipuric | OF | 84 | FL | WAL
Ryan Jones | N8/BF | 86 | NF | WAL
Filo Tiatia | N8/BF | 82 | NP | NZL
`),

  team({ id: 'glasgow-2015', team: 'glasgow', name: 'Glasgow', era: '2013–16', years: [2013, 2016], kind: 'club', country: 'SCO', comp: 'urc', color: '#4fa8d8', plan: 'tempo', conf: 'medium', since: 2 }, `
Stuart Hogg | FB | 87 | FC | SCO
Peter Murchie | FB | 79 | FS | SCO
Tommy Seymour | WG | 85 | WF | SCO
DTH van der Merwe | WG | 85 | WF | CAN
Sean Lamont | WG/OC | 81 | WP | SCO
Sean Maitland | WG/FB | 83 | WF | SCO
Nikola Matawalu | SH/WG | 85 | 9S | FIJ
Mark Bennett | OC | 84 | 13B | SCO
Richie Vernon | OC | 80 | 13B | SCO
Alex Dunbar | IC/OC | 84 | 13D | SCO
Peter Horne | IC/FH | 82 | 12P | SCO
Finn Russell | FH | 85 | 10R | SCO gk=81
Duncan Weir | FH | 80 | 10G | SCO gk=84
Henry Pyrgos | SH | 81 | 9T | SCO
Ali Price | SH | 78 | 9S | SCO
Gordon Reid | LHP | 81 | PS | SCO
Ryan Grant | LHP | 83 | PS | SCO
Jerry Yanuyanutawa | LHP | 78 | PC | FIJ
Rossouw de Klerk | THP | 80 | PS | RSA
Zander Fagerson | THP | 78 | PC | SCO
Jon Welsh | THP | 80 | PS | SCO
Fraser Brown | HK | 83 | HD | SCO
Dougie Hall | HK | 81 | HD | SCO
Pat MacArthur | HK | 80 | HS | SCO
Leone Nakarawa | LK | 89 | LA | FIJ
Jonny Gray | LK | 87 | LE | SCO
Tim Swinson | LK | 81 | LE | SCO
Alastair Kellock | LK | 82 | LC | SCO id=al-kellock
Rob Harley | BF/LK | 82 | FT | SCO
Ryan Wilson | BF/N8 | 82 | FT | SCO
Chris Fusaro | OF | 81 | FJ | SCO
Josh Strauss | N8 | 84 | NP | SCO
Adam Ashe | N8 | 79 | NF | SCO
`),

  team({ id: 'glasgow-2024', team: 'glasgow', name: 'Glasgow', era: '2023–25', years: [2023, 2025], kind: 'club', country: 'SCO', comp: 'urc', color: '#4fa8d8', titles: ['urc:2024'], plan: 'tempo', conf: 'medium', since: 2 }, `
Josh McKay | FB | 83 | FC | NZL
Kyle Rowe | WG/FB | 82 | WF | SCO
Kyle Steyn | WG | 86 | WF | SCO
Sebastián Cancelliere | WG | 84 | WF | ARG
Huw Jones | OC | 88 | 13B | SCO
Stafford McDowall | IC/OC | 82 | 13D | SCO
Sione Tuipulotu | IC | 89 | 12C | SCO
Tom Jordan | FH/IC | 84 | 10R | SCO
Ross Thompson | FH | 80 | 10G | SCO gk=84
Duncan Weir | FH | 79 | 10G | SCO gk=86
Adam Hastings | FH | 82 | 10R | SCO gk=82
George Horne | SH | 85 | 9S | SCO gk=86
Jamie Dobie | SH/WG | 83 | 9S | SCO
Jamie Bhatti | LHP | 82 | PC | SCO
Rory Sutherland | LHP | 82 | PS | SCO
Nathan McBeth | LHP | 80 | PC | SCO
Zander Fagerson | THP | 87 | PC | SCO
Lucio Sordoni | THP | 80 | PS | ARG
Johnny Matthews | HK | 83 | HD | SCO
George Turner | HK | 84 | HD | SCO
Scott Cummings | LK | 86 | LC | SCO
Richie Gray | LK | 84 | LC | SCO
Max Williamson | LK | 81 | LC | SCO
JP du Preez | LK | 79 | LC | RSA
Matt Fagerson | BF/N8 | 85 | FT | SCO
Euan Ferrie | BF | 80 | FT | SCO
Rory Darge | OF | 88 | FJ | SCO
Tom Gordon | OF | 80 | FJ | SCO id=thomas-gordon
Henco Venter | N8/BF | 80 | NP | RSA
Jack Dempsey | N8 | 87 | NF | SCO
Sione Vailanu | N8 | 81 | NP | TON
`),

  team({ id: 'connacht-2016', team: 'connacht', name: 'Connacht', era: '2015–17', years: [2015, 2017], kind: 'club', country: 'IRL', comp: 'urc', color: '#3fae74', plan: 'flair', conf: 'medium', since: 2 }, `
Tiernan O'Halloran | FB | 84 | FC | IRL
Matt Healy | WG | 84 | WF | IRL
Niyi Adeolokun | WG | 82 | WF | IRL
Danie Poolman | WG | 79 | WF | RSA
Robbie Henshaw | OC/IC | 87 | 13B | IRL
Bundee Aki | IC | 88 | 12C | NZL
Peter Robb | IC | 79 | 12P | IRL
Rory Parata | OC | 77 | 13B | IRL
Craig Ronaldson | IC/FH | 80 | 12P | IRL gk=84
AJ MacGinty | FH | 83 | 10G | USA gk=84
Jack Carty | FH | 80 | 10R | IRL gk=81
Kieran Marmion | SH | 84 | 9S | IRL
John Cooney | SH | 80 | 9K | IRL gk=84
Caolin Blade | SH | 79 | 9S | IRL
Denis Buckley | LHP | 83 | PC | IRL
Ronan Loughney | LHP | 79 | PS | IRL
Finlay Bealham | THP | 82 | PC | IRL
Nathan White | THP | 81 | PS | IRL
Tom McCartney | HK | 83 | HD | NZL
Dave Heffernan | HK | 79 | HD | IRL
Ultan Dillane | LK | 84 | LE | IRL
Aly Muldowney | LK | 81 | LC | ENG
Quinn Roux | LK | 80 | LE | IRL
Andrew Browne | LK | 78 | LC | IRL id=andrew-browne-con
Sean O'Brien | BF | 80 | FT | IRL id=sean-obrien-con
Eoghan Masterson | BF/N8 | 79 | F6 | IRL
Jake Heenan | OF | 83 | FJ | NZL
Nepia Fox-Matamua | OF/BF | 79 | FL | NZL
Eoin McKeon | N8/BF | 80 | NF | IRL
John Muldoon | N8/BF | 84 | NP | IRL
`),

  team({ id: 'scarlets-2017', team: 'scarlets', name: 'Scarlets', era: '2016–18', years: [2016, 2018], kind: 'club', country: 'WAL', comp: 'urc', color: '#d6473f', plan: 'flair', conf: 'medium', since: 2 }, `
Johnny McNicholl | FB/WG | 84 | FC | WAL
Leigh Halfpenny | FB | 86 | FS | WAL gk=94
Liam Williams | FB/WG | 87 | FC | WAL
DTH van der Merwe | WG | 85 | WF | CAN
Steff Evans | WG | 84 | WF | WAL
Tom Prydie | WG | 79 | WF | WAL
Jonathan Davies | OC | 88 | 13D | WAL id=jonathan-davies-13
Scott Williams | IC/OC | 85 | 13D | WAL
Hadleigh Parkes | IC | 86 | 12P | WAL
Steff Hughes | IC/OC | 79 | 12C | WAL
Rhys Patchell | FH/FB | 84 | 10R | WAL gk=86
Dan Jones | FH | 79 | 10G | WAL gk=84
Gareth Davies | SH | 86 | 9S | WAL
Aled Davies | SH | 80 | 9S | WAL
Jonathan Evans | SH | 78 | 9S | WAL id=jonathan-evans-9
Rob Evans | LHP | 84 | PC | WAL
Wyn Jones | LHP | 81 | PC | WAL
Samson Lee | THP | 84 | PS | WAL
Werner Kruger | THP | 80 | PS | RSA
Ken Owens | HK | 88 | HD | WAL
Ryan Elias | HK | 79 | HD | WAL
Jake Ball | LK | 83 | LE | WAL
Tadhg Beirne | LK/BF | 87 | LA | IRL
David Bulbring | LK | 80 | LC | RSA
Lewis Rawlins | LK | 79 | LC | WAL
Aaron Shingler | BF | 84 | F6 | WAL
James Davies | OF | 86 | FJ | WAL
Will Boyde | OF/BF | 79 | FL | WAL
John Barclay | N8/BF/OF | 86 | FJ | SCO
`),

  team({ id: 'stormers-2022', team: 'stormers', name: 'Stormers', era: '2021–23', years: [2021, 2023], kind: 'club', country: 'RSA', comp: 'urc', color: '#4f79c9', titles: ['urc:2022'], plan: 'flair', conf: 'medium', since: 2 }, `
Warrick Gelant | FB | 85 | FC | RSA
Clayton Blommetjies | FB | 80 | FC | RSA
Leolin Zas | WG | 83 | WF | RSA
Seabelo Senatla | WG | 82 | WF | RSA
Suleiman Hartzenberg | WG/OC | 82 | WF | RSA
Angelo Davids | WG | 80 | WF | RSA
Ruhan Nel | OC | 82 | 13B | RSA
Damian Willemse | IC/FB/FH | 87 | FC | RSA
Dan du Plessis | IC | 82 | 12P | RSA
Rikus Pretorius | IC/OC | 79 | 12C | RSA
Manie Libbok | FH | 86 | 10R | RSA gk=80
Herschel Jantjies | SH | 83 | 9S | RSA
Paul de Wet | SH | 80 | 9T | RSA
Godlen Masimla | SH | 78 | 9S | RSA
Steven Kitshoff | LHP | 88 | PS | RSA
Ali Vermaak | LHP | 80 | PC | RSA
Brok Harris | LHP/THP | 80 | PS | RSA
Frans Malherbe | THP | 87 | PS | RSA
Neethling Fouché | THP | 81 | PS | RSA
JJ Kotzé | HK | 80 | HS | RSA
Joseph Dweba | HK | 82 | HD | RSA
Andre-Hugo Venter | HK | 80 | HD | RSA
Salmaan Moerat | LK | 83 | LC | RSA
Marvin Orie | LK | 83 | LC | RSA
Adré Smith | LK | 80 | LE | RSA
Ben-Jason Dixon | LK/BF | 82 | F6 | RSA
Deon Fourie | OF/HK | 85 | FJ | RSA
Nama Xaba | OF | 80 | FJ | RSA
Hacjivah Dayimani | OF/BF | 83 | FL | RSA
Willie Engelbrecht | BF | 80 | FT | RSA
Evan Roos | N8 | 86 | NP | RSA
`),

  team({ id: 'bulls-2022', team: 'bulls', name: 'Bulls', era: '2021–25', years: [2021, 2025], kind: 'club', country: 'RSA', comp: 'urc', color: '#3a64c9', plan: 'pack', conf: 'medium', since: 2 }, `
Willie le Roux | FB | 84 | FC | RSA
Canan Moodie | WG/OC/FB | 86 | WF | RSA
Kurt-Lee Arendse | WG | 87 | WF | RSA
Madosh Tambwe | WG | 83 | WF | RSA
Sergeal Petersen | WG | 81 | WF | RSA
Lionel Mapoe | OC | 81 | 13B | RSA
David Kriel | OC/FB | 83 | 13D | RSA
Cornal Hendricks | OC/WG | 81 | 13D | RSA
Harold Vorster | IC | 82 | 12C | RSA
Johan Goosen | FH/FB | 83 | 10R | RSA gk=84
Chris Smith | FH | 80 | 10G | RSA gk=84 id=chris-smith-rsa
Morné Steyn | FH | 81 | 10G | RSA gk=91
Embrose Papier | SH | 84 | 9S | RSA
Zak Burger | SH | 80 | 9T | RSA
Gerhard Steenekamp | LHP | 85 | PS | RSA
Simphiwe Matanzima | LHP | 80 | PC | RSA
Lizo Gqoboka | LHP | 80 | PC | RSA
Wilco Louw | THP | 87 | PS | RSA
Mornay Smith | THP | 80 | PS | RSA
Johan Grobbelaar | HK | 84 | HD | RSA
Akker van der Merwe | HK | 82 | HD | RSA
Bismarck du Plessis | HK | 82 | HD | RSA
Ruan Nortje | LK | 86 | LC | RSA
Ruan Vermaak | LK | 80 | LE | RSA
Walt Steenkamp | LK | 78 | LC | RSA
Marcell Coetzee | BF/N8/OF | 87 | FT | RSA
Marco van Staden | OF | 85 | FJ | RSA
Cyle Brink | BF | 82 | FT | RSA
Elrigh Louw | N8/BF | 85 | NP | RSA
Arno Botha | N8/BF | 81 | FT | RSA
Cameron Hanekom | N8/OF | 86 | NF | RSA
`),

  team({ id: 'blues-2003', team: 'blues', name: 'Blues', era: '2002–04', years: [2002, 2004], kind: 'club', country: 'NZL', comp: 'super', color: '#3a73d9', titles: ['super:2003'], plan: 'flair', conf: 'medium', since: 2 }, `
Mils Muliaina | FB | 86 | FC | NZL
Doug Howlett | WG | 89 | WF | NZL
Joe Rokocoko | WG | 89 | WF | NZL
Rupeni Caucaunibuca | WG | 90 | WF | FIJ
Rico Gear | OC/WG | 84 | 13B | NZL
Sam Tuitupou | IC | 84 | 12C | NZL
Orene Ai'i | FH/IC | 81 | 10R | NZL
Carlos Spencer | FH | 90 | 10R | NZL gk=84
Steve Devine | SH | 82 | 9T | NZL
Kees Meeuws | THP/LHP | 86 | PC | NZL
Deacon Manu | LHP | 80 | PC | NZL
Tony Woodcock | LHP | 82 | PS | NZL
Nick White | THP | 79 | PS | NZL id=nick-white-blu
Keven Mealamu | HK | 87 | HD | NZL
Derren Witcombe | HK | 79 | HD | NZL
Ali Williams | LK | 85 | LC | NZL
Bryce Williams | LK | 80 | LE | NZL id=bryce-williams-blu
Vula Maimuri | LK/BF | 81 | LA | FIJ
Angus Macdonald | LK/BF | 80 | LA | NZL
Justin Collins | BF/OF | 82 | FT | NZL
Daniel Braid | OF | 84 | FJ | NZL
Xavier Rush | N8 | 86 | NP | NZL
`),

  team({ id: 'reds-2011', team: 'reds', name: 'Reds', era: '2010–12', years: [2010, 2012], kind: 'club', country: 'AUS', comp: 'super', color: '#b3364a', titles: ['super:2011'], plan: 'flair', conf: 'medium', since: 2 }, `
Jono Lance | FB/FH | 78 | FC | AUS
Luke Morahan | FB/WG | 81 | FC | AUS
Digby Ioane | WG | 87 | WP | AUS
Rod Davies | WG | 82 | WF | AUS
Dom Shipperley | WG | 79 | WF | AUS
Will Chambers | OC/WG | 81 | 13B | AUS
Anthony Fainga'a | OC/IC | 82 | 13D | AUS
Ben Tapuai | IC | 81 | 12C | AUS
Mike Harris | IC/FH | 81 | 12P | AUS gk=88
Quade Cooper | FH | 89 | 10R | AUS gk=84
Will Genia | SH | 91 | 9S | AUS
Ian Prior | SH | 77 | 9K | AUS gk=80
Ben Daley | LHP | 80 | PC | AUS
James Slipper | THP/LHP | 82 | PS | AUS
Greg Holmes | THP | 81 | PS | AUS
Guy Shepherdson | THP | 80 | PS | AUS
Saia Fainga'a | HK | 81 | HD | AUS
James Hanson | HK | 79 | HD | AUS
James Horwill | LK | 87 | LE | AUS
Rob Simmons | LK | 81 | LC | AUS
Van Humphries | LK | 80 | LC | AUS
Adam Wallace-Harrison | LK | 78 | LC | AUS
Scott Higginbotham | BF/N8 | 85 | F6 | AUS
Jake Schatz | BF/N8 | 79 | F6 | AUS
Ed Quirk | BF/OF | 79 | FT | AUS
Beau Robinson | OF | 81 | FJ | AUS
Liam Gill | OF | 82 | FJ | AUS
Radike Samo | N8/LK | 84 | NP | AUS
`),

  team({ id: 'stormers-2010', team: 'stormers', name: 'Stormers', era: '2010–12', years: [2010, 2012], kind: 'club', country: 'RSA', comp: 'super', color: '#4f79c9', plan: 'blitz', conf: 'medium', since: 2 }, `
Joe Pietersen | FB/FH | 83 | FS | RSA gk=87
Gio Aplon | WG/FB | 85 | WF | RSA
Bryan Habana | WG | 88 | WF | RSA
Sireli Naqelevuki | WG | 81 | WP | FIJ
Jaque Fourie | OC | 88 | 13D | RSA
Juan de Jongh | OC/IC | 83 | 13B | RSA
Jean de Villiers | IC/OC | 87 | 12P | RSA
Peter Grant | FH | 83 | 10G | RSA gk=88
Ricky Januarie | SH | 82 | 9S | RSA
Dewaldt Duvenage | SH | 81 | 9T | RSA
Conrad Hoffmann | SH | 77 | 9S | RSA
Wicus Blaauw | LHP | 79 | PS | RSA
JC Kritzinger | LHP | 78 | PS | RSA
Steven Kitshoff | LHP | 80 | PS | RSA
Brok Harris | THP | 82 | PS | RSA
Frans Malherbe | THP | 80 | PS | RSA
Tiaan Liebenberg | HK | 82 | HD | RSA
Deon Fourie | HK/OF | 81 | HD | RSA
Andries Bekker | LK | 87 | LC | RSA
Rynhardt Elstadt | LK/BF | 81 | LE | RSA
Anton van Zyl | LK | 79 | LE | RSA
Eben Etzebeth | LK | 85 | LE | RSA
Adriaan Fondse | LK | 78 | LC | RSA
Schalk Burger | OF/BF | 89 | FT | RSA
Francois Louw | OF/BF | 86 | FJ | RSA
Siya Kolisi | OF/BF | 81 | FL | RSA
Duane Vermeulen | N8 | 87 | NP | RSA
Nick Koster | N8/BF | 78 | NF | RSA
`),

  team({ id: 'sharks-2007', team: 'sharks', name: 'Sharks', era: '2006–09', years: [2006, 2009], kind: 'club', country: 'RSA', comp: 'super', color: '#5a6470', plan: 'pack', conf: 'medium', since: 2 }, `
Percy Montgomery | FB | 86 | FS | RSA gk=92
Frans Steyn | FB/IC/FH | 86 | FS | RSA gk=84
JP Pietersen | WG | 86 | WP | RSA
Odwa Ndungane | WG | 82 | WF | RSA
Adrian Jacobs | OC | 82 | 13B | RSA
Waylon Murray | OC | 80 | 13B | RSA
Brad Barritt | IC | 80 | 12C | RSA
Butch James | FH | 86 | 10R | RSA gk=84
Ruan Pienaar | SH/FH | 84 | 9K | RSA gk=82
Rory Kockott | SH | 80 | 9S | RSA gk=82
Bobby Joubert | SH | 76 | 9T | RSA
Deon Carstens | LHP | 82 | PS | RSA
Tendai Mtawarira | LHP | 84 | PS | RSA
BJ Botha | THP | 84 | PS | RSA
Jannie du Plessis | THP | 82 | PS | RSA
Bismarck du Plessis | HK | 87 | HD | RSA
John Smit | HK/THP | 87 | HS | RSA
Johann Muller | LK | 84 | LC | RSA
Johan Ackermann | LK | 82 | LE | RSA
Steven Sykes | LK/BF | 80 | LC | RSA
Albert van den Berg | LK | 82 | LC | RSA
AJ Venter | BF/LK | 83 | FT | RSA
Jean Deysel | BF | 82 | FT | RSA
Jacques Botes | OF | 83 | FL | RSA
Warren Britz | OF/BF | 81 | FT | RSA
Bob Skinstad | N8/BF | 83 | NF | RSA
Ryan Kankowski | N8 | 85 | NF | RSA
Keegan Daniel | N8/OF | 80 | FL | RSA
`),

  team({ id: 'highlanders-2015', team: 'highlanders', name: 'Highlanders', era: '2014–16', years: [2014, 2016], kind: 'club', country: 'NZL', comp: 'super', color: '#3b6fb5', titles: ['super:2015'], plan: 'tempo', conf: 'medium', since: 2 }, `
Ben Smith | FB/WG | 91 | FC | NZL
Waisake Naholo | WG | 88 | WP | NZL
Patrick Osborne | WG | 82 | WP | FIJ
Richard Buckman | WG/OC | 80 | WA | NZL
Malakai Fekitoa | OC | 86 | 13B | NZL
Jason Emery | OC | 80 | 13B | NZL
Shaun Treeby | IC | 80 | 12C | NZL
Lima Sopoaga | FH | 87 | 10R | NZL gk=88
Marty Banks | FH/FB | 80 | 10G | NZL gk=85
Hayden Parker | FH | 79 | 10G | NZL gk=88
Aaron Smith | SH | 92 | 9T | NZL
Fumiaki Tanaka | SH | 80 | 9T | JPN
Daniel Lienert-Brown | LHP | 80 | PC | NZL
Brendon Edmonds | LHP | 79 | PS | NZL
Josh Hohneck | THP | 80 | PC | NZL
Ross Geldenhuys | THP | 78 | PS | RSA
Liam Coltman | HK | 82 | HD | NZL
Ash Dixon | HK | 80 | HD | NZL
Mark Reddish | LK | 80 | LE | NZL
Tom Franklin | LK | 81 | LC | NZL
Alex Ainley | LK | 78 | LC | NZL
Joe Wheeler | LK | 79 | LC | NZL
Elliot Dixon | BF | 84 | FT | NZL
Gareth Evans | BF/N8 | 80 | F6 | NZL id=gareth-evans-high
Shane Christie | OF | 82 | FJ | NZL
Dan Pryor | OF | 81 | FJ | NZL
James Lentjes | OF | 79 | FJ | NZL
Nasi Manu | N8 | 82 | NP | TON
Liam Squire | BF/N8 | 84 | F6 | NZL
`),

  team({ id: 'lions-jhb-2017', team: 'lions-jhb', name: 'Lions (Johannesburg)', era: '2015–18', years: [2015, 2018], kind: 'club', country: 'RSA', comp: 'super', color: '#d8574a', plan: 'tempo', conf: 'medium', since: 2 }, `
Andries Coetzee | FB | 82 | FC | RSA
Ruan Combrinck | WG/FB | 83 | WP | RSA gk=80
Courtnall Skosan | WG | 81 | WF | RSA
Aphiwe Dyantyi | WG | 86 | WF | RSA
Sylvian Mahuza | WG | 80 | WF | RSA
Lionel Mapoe | OC | 84 | 13B | RSA
Rohan Janse van Rensburg | IC | 84 | 12C | RSA
Harold Vorster | IC/OC | 80 | 12C | RSA
Howard Mnisi | IC | 79 | 12C | RSA
Elton Jantjies | FH | 86 | 10R | RSA gk=86
Faf de Klerk | SH | 86 | 9S | RSA
Ross Cronjé | SH | 83 | 9T | RSA
Nic Groom | SH | 80 | 9T | RSA
Jacques van Rooyen | LHP | 80 | PC | RSA
Dylan Smith | LHP | 80 | PS | RSA id=dylan-smith-rsa
Julian Redelinghuys | THP | 81 | PS | RSA
Ruan Dreyer | THP | 82 | PS | RSA
Malcolm Marx | HK | 90 | HD | RSA
Robbie Coetzee | HK | 79 | HD | RSA
Franco Mostert | LK | 86 | LC | RSA
Andries Ferreira | LK | 82 | LE | RSA
Marvin Orie | LK | 80 | LC | RSA
Lourens Erasmus | LK | 78 | LE | RSA
Jaco Kriel | OF/BF | 87 | FL | RSA
Warwick Tecklenburg | BF | 80 | FT | RSA
Kwagga Smith | OF/N8 | 85 | FL | RSA
Cyle Brink | BF/OF | 81 | FT | RSA
Ruan Ackermann | N8/BF | 81 | NP | RSA
Warren Whiteley | N8 | 87 | NF | RSA
`),

  team({ id: 'jaguares-2019', team: 'jaguares', name: 'Jaguares', era: '2018–19', years: [2018, 2019], kind: 'club', country: 'ARG', comp: 'super', color: '#e09a3a', plan: 'flair', conf: 'medium', since: 2 }, `
Joaquín Tuculet | FB | 83 | FC | ARG
Emiliano Boffelli | WG/FB | 86 | WA | ARG gk=86
Ramiro Moyano | WG | 82 | WF | ARG
Sebastián Cancelliere | WG | 81 | WF | ARG
Bautista Delguy | WG | 82 | WF | ARG
Matías Moroni | OC/WG | 84 | 13D | ARG
Matías Orlando | OC | 83 | 13D | ARG
Jerónimo de la Fuente | IC | 84 | 12C | ARG
Santiago González Iglesias | IC/FH | 80 | 12P | ARG
Joaquín Díaz Bonilla | FH | 82 | 10G | ARG gk=86
Domingo Miotti | FH | 80 | 10G | ARG gk=82
Nicolás Sánchez | FH | 85 | 10G | ARG gk=90
Tomás Cubelli | SH | 84 | 9T | ARG
Felipe Ezcurra | SH | 80 | 9S | ARG
Gonzalo Bertranou | SH | 81 | 9S | ARG
Nahuel Tetaz Chaparro | LHP | 82 | PS | ARG
Mayco Vivas | LHP | 80 | PS | ARG
Javier Díaz | LHP | 78 | PS | ARG id=javier-diaz-arg
Santiago Medrano | THP | 80 | PS | ARG
Enrique Pieretto | THP | 79 | PS | ARG
Agustín Creevy | HK | 85 | HD | ARG
Julián Montoya | HK | 85 | HD | ARG
Guido Petti | LK | 86 | LC | ARG
Tomás Lavanini | LK | 84 | LE | ARG
Matías Alemanno | LK | 82 | LC | ARG
Marcos Kremer | BF/LK | 86 | FT | ARG
Pablo Matera | BF | 88 | F6 | ARG
Tomás Lezana | BF/OF | 82 | FL | ARG
Javier Ortega Desio | N8/BF/OF | 84 | FT | ARG
Rodrigo Bruni | N8/BF | 81 | NF | ARG
`),

  team({ id: 'drua-2024', team: 'drua', name: 'Fijian Drua', era: '2022–25', years: [2022, 2025], kind: 'club', country: 'FIJ', comp: 'super', color: '#58b7d6', plan: 'flair', conf: 'medium', since: 2 }, `
Ilaisa Droasese | FB/WG | 82 | FC | FIJ
Selestino Ravutaumada | WG | 85 | WF | FIJ
Taniela Rakuro | WG | 81 | WF | FIJ
Epeli Momo | WG | 80 | WF | FIJ
Eroni Sau | WG | 79 | WF | FIJ
Iosefo Masi | OC | 84 | 13B | FIJ
Apisalome Vota | IC/OC | 81 | 12C | FIJ
Kalaveti Ravouvou | IC/OC | 81 | 12C | FIJ
Michael Naitokani | IC/OC | 79 | 12C | FIJ
Isaiah Armstrong-Ravula | FH | 82 | 10G | FIJ gk=87
Kemu Valetini | FH | 79 | 10G | FIJ gk=80
Teti Tela | FH/IC | 80 | 10R | AUS gk=80
Frank Lomani | SH | 83 | 9S | FIJ gk=80
Simione Kuruvoli | SH | 81 | 9S | FIJ gk=82
Peni Matawalu | SH | 79 | 9S | FIJ
Haereiti Hetet | LHP | 80 | PC | NZL
Emosi Tuqiri | LHP | 78 | PC | FIJ
Livai Natave | LHP | 77 | PC | FIJ
Mesake Doge | THP | 80 | PC | FIJ
Samu Tawake | THP | 79 | PC | FIJ
Tevita Ikanivere | HK | 84 | HD | FIJ
Zuriel Togiatama | HK | 79 | HD | FIJ
Isoa Nasilasila | LK | 83 | LE | FIJ
Leone Rotuisolia | LK | 79 | LC | FIJ
Mesake Vocevoce | LK | 79 | LC | FIJ
Etonia Waqa | BF/LK | 80 | F6 | FIJ
Vilive Miramira | BF/OF | 80 | FT | FIJ
Kitione Salawa | OF | 82 | FL | FIJ id=kitione-salawa-2022
Joseva Tamani | BF/OF | 80 | FT | FIJ
Elia Canakaivata | N8 | 83 | NP | FIJ
Meli Derenalagi | N8/BF | 83 | NP | FIJ
`),

  team({ id: 'chiefs-2023', team: 'chiefs', name: 'Chiefs', era: '2022–25', years: [2022, 2025], kind: 'club', country: 'NZL', comp: 'super', color: '#e2b93b', plan: 'tempo', conf: 'medium', since: 2 }, `
Shaun Stevenson | FB/WG | 87 | FC | NZL
Damian McKenzie | FH/FB | 89 | 10R | NZL gk=89
Etene Nanai-Seturo | WG | 84 | WF | NZL
Emoni Narawa | WG | 85 | WF | NZL
Leroy Carter | WG | 83 | WF | NZL
Anton Lienert-Brown | OC/IC | 86 | 13B | NZL
Daniel Rona | OC/WG | 82 | 13B | NZL
Alex Nankivell | OC/IC | 83 | 13D | NZL
Quinn Tupaea | IC/OC | 86 | 12C | NZL
Rameka Poihipi | IC | 82 | 12P | NZL
Josh Ioane | FH/IC | 80 | 10R | NZL gk=82
Bryn Gatland | FH | 80 | 10G | NZL gk=84
Josh Jacomb | FH | 80 | 10R | NZL gk=80
Brad Weber | SH | 85 | 9T | NZL
Cortez Ratima | SH | 85 | 9T | NZL
Xavier Roe | SH | 80 | 9S | NZL
Aidan Ross | LHP | 82 | PS | NZL
Ollie Norris | LHP | 82 | PC | NZL
George Dyer | THP | 82 | PC | NZL
John Ryan | THP | 81 | PS | IRL
Samisoni Taukei'aho | HK | 88 | HD | NZL
Bradley Slater | HK | 80 | HS | NZL
Tyrone Thompson | HK | 80 | HD | NZL
Brodie Retallick | LK | 89 | LE | NZL
Tupou Vaa'i | LK/BF | 87 | LA | NZL
Josh Lord | LK | 83 | LC | NZL
Naitoa Ah Kuoi | LK/BF | 82 | LA | NZL
Samipeni Finau | BF | 85 | F6 | NZL
Sam Cane | OF | 87 | FJ | NZL
Kaylum Boshier | OF/N8 | 82 | FL | NZL
Luke Jacobson | N8/BF/OF | 86 | FT | NZL
Pita Gus Sowakula | N8 | 83 | NP | NZL
Wallace Sititi | N8/BF | 87 | NF | NZL
`),

  team({ id: 'blues-2024', team: 'blues', name: 'Blues', era: '2022–24', years: [2022, 2024], kind: 'club', country: 'NZL', comp: 'super', color: '#3a73d9', titles: ['super:2024'], plan: 'pack', conf: 'medium', since: 2 }, `
Stephen Perofeta | FB/FH | 84 | FC | NZL gk=80
Zarn Sullivan | FB/FH | 82 | FS | NZL
Beauden Barrett | FH/FB | 89 | 10R | NZL gk=84
Mark Tele'a | WG | 88 | WP | NZL
Caleb Clarke | WG | 87 | WP | NZL
AJ Lam | WG/OC | 82 | WP | NZL
Rieko Ioane | OC/WG | 88 | 13B | NZL
Bryce Heem | IC/OC | 81 | 12C | NZL
Roger Tuivasa-Sheck | IC/WG | 82 | 12C | NZL
Harry Plummer | FH/IC | 83 | 10G | NZL gk=88
Finlay Christie | SH | 84 | 9T | NZL
Taufa Funaki | SH | 80 | 9S | NZL
Sam Nock | SH | 80 | 9S | NZL
Ofa Tu'ungafasi | LHP/THP | 85 | PC | NZL
Joshua Fusitu'a | LHP | 80 | PC | NZL
Jordan Lay | LHP | 80 | PC | SAM
Angus Ta'avao | THP | 82 | PC | NZL
Marcel Renata | THP | 80 | PS | NZL
Ricky Riccitelli | HK | 83 | HD | NZL
Kurt Eklund | HK | 81 | HD | NZL
Patrick Tuipulotu | LK | 87 | LE | NZL
Sam Darry | LK | 84 | LC | NZL
Laghlan McWhannell | LK | 80 | LC | NZL
Josh Beehre | LK | 80 | LC | NZL
Akira Ioane | BF/N8 | 85 | F6 | NZL
Anton Segner | BF/OF | 82 | FJ | NZL
Cameron Suafoa | BF/LK | 81 | F6 | NZL
Dalton Papali'i | OF/BF | 87 | FT | NZL
Adrian Choat | OF | 80 | FJ | NZL
Hoskins Sotutu | N8 | 89 | NF | NZL
`),

  team({ id: 'crusaders-2025', team: 'crusaders', name: 'Crusaders', era: '2024–25', years: [2024, 2025], kind: 'club', country: 'NZL', comp: 'super', color: '#d8343f', titles: ['super:2025'], plan: 'pack', conf: 'medium', since: 2 }, `
Will Jordan | FB/WG | 91 | FC | NZL
Johnny McNicholl | FB/WG | 80 | FC | WAL
Chay Fihaki | FB/WG | 81 | FC | NZL gk=80
Sevu Reece | WG | 86 | WF | NZL
Macca Springer | WG | 83 | WF | NZL
Leicester Fainga'anuku | WG/OC | 86 | WP | NZL
Braydon Ennor | OC/WG | 84 | 13B | NZL
Levi Aumua | OC/IC | 82 | 13B | NZL
David Havili | IC/FB | 86 | 12P | NZL
Dallas McLeod | IC/OC | 81 | 12C | NZL
Rivez Reihana | FH | 81 | 10R | NZL gk=84
Taha Kemara | FH | 79 | 10R | NZL gk=80
James O'Connor | FH | 82 | 10G | AUS gk=86
Noah Hotham | SH | 84 | 9S | NZL
Kyle Preston | SH | 82 | 9S | NZL
Mitchell Drummond | SH | 81 | 9T | NZL
Tamaiti Williams | LHP/THP | 87 | PC | NZL
George Bower | LHP | 83 | PS | NZL
Fletcher Newell | THP | 85 | PS | NZL
Codie Taylor | HK | 89 | HD | NZL
Ioane Moananu | HK | 80 | HD | NZL
George Bell | HK | 81 | HD | NZL id=george-bell-nzl
Scott Barrett | LK | 89 | LA | NZL
Antonio Shalfoon | LK | 80 | LE | NZL
Quinten Strange | LK | 82 | LC | NZL
Jamie Hannah | LK | 80 | LC | NZL
Ethan Blackadder | BF/OF | 85 | FT | NZL
Dominic Gardiner | BF/LK | 80 | F6 | NZL
Tom Christie | OF | 84 | FJ | NZL
Cullen Grace | N8/BF | 83 | F6 | NZL
Christian Lio-Willie | N8 | 85 | NP | NZL
`),

  team({ id: 'hurricanes-2026', team: 'hurricanes', name: 'Hurricanes', era: '2025–26', years: [2025, 2026], kind: 'club', country: 'NZL', comp: 'super', color: '#f0c419', titles: ['super:2026'], plan: 'tempo', conf: 'medium', since: 2 }, `
Callum Harkin | FB/FH | 83 | FC | NZL gk=80
Josh Moorby | WG/FB | 84 | WF | NZL
Kini Naholo | WG | 83 | WP | NZL
Fehi Fineanganofo | WG | 85 | WP | NZL
Ngane Punivai | WG/OC | 80 | WP | NZL
Billy Proctor | OC | 87 | 13D | NZL
Bailyn Sullivan | OC | 81 | 13B | NZL
Jone Rova | OC | 78 | 13B | NZL
Jordie Barrett | IC | 91 | 12C | NZL gk=86
Riley Higgins | IC | 81 | 12P | NZL
Peter Umaga-Jensen | IC/OC | 81 | 12C | NZL
Ruben Love | FH/FB | 87 | 10R | NZL gk=84
Brett Cameron | FH | 81 | 10G | NZL gk=84
Cam Roigard | SH | 91 | 9S | NZL
Ereatara Enari | SH | 79 | 9T | SAM
Jordi Viljoen | SH | 78 | 9S | NZL
Xavier Numia | LHP | 85 | PC | NZL
Pouri Rakete-Stones | LHP/THP | 81 | PC | NZL
Tyrel Lomax | THP | 86 | PS | NZL
Pasilio Tosi | THP | 84 | PC | NZL
Tevita Mafileo | THP | 79 | PS | NZL
Asafo Aumua | HK | 87 | HD | NZL
Jacob Devery | HK | 80 | HD | NZL
Raymond Tuputupu | HK | 79 | HD | NZL
Isaia Walker-Leawere | LK | 84 | LE | NZL
Warner Dearns | LK | 86 | LC | JPN
Caleb Delany | LK/BF | 81 | LC | NZL
Hugo Plummer | LK | 78 | LC | NZL
Brad Shields | BF | 82 | F6 | ENG
Devan Flanders | BF/N8 | 83 | F6 | NZL
Du'Plessis Kirifi | OF | 86 | FJ | NZL
Peter Lakai | N8/OF | 88 | NF | NZL
Brayden Iose | N8 | 84 | NF | NZL
`),
];
