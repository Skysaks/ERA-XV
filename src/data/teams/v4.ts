import { team } from '../schema';

/** Sides added in 4.0 (engine 3). World Cup squads were checked against the tournament squad lists (docs/data-quality.md). */
export default [
  team({ id: 'irl-2011', team: 'irl', name: 'Ireland', era: '2011–12', years: [2011, 2012], kind: 'nation', country: 'IRL', comp: 'test', color: '#2e9e5b', plan: 'pack', conf: 'medium', since: 3 }, `
Rob Kearney | FB | 88 | FS
Geordan Murphy | FB/WG | 82 | FC
Tommy Bowe | WG | 87 | WA
Keith Earls | WG/OC | 83 | WF
Andrew Trimble | WG | 82 | WA
Brian O'Driscoll | OC | 92 | 13B
Gordon D'Arcy | IC | 84 | 12C
Fergus McFadden | OC/IC | 80 | 13D
Johnny Sexton | FH | 89 | 10G | gk=88
Ronan O'Gara | FH | 86 | 10G | gk=89
Conor Murray | SH | 83 | 9K
Eoin Reddan | SH | 82 | 9T
Isaac Boss | SH | 78 | 9S
Cian Healy | LHP | 87 | PC
Tom Court | LHP/THP | 78 | PS
Mike Ross | THP | 84 | PS
Tony Buckley | THP | 76 | PS
Rory Best | HK | 87 | HD
Seán Cronin | HK | 80 | HD
Jerry Flannery | HK | 82 | HD
Paul O'Connell | LK | 91 | LC
Donncha O'Callaghan | LK | 84 | LE
Donnacha Ryan | LK/BF | 82 | LC
Leo Cullen | LK | 82 | LC
Stephen Ferris | BF | 89 | FT
Sean O'Brien | OF/BF | 90 | FT
Jamie Heaslip | N8 | 88 | NF
Denis Leamy | N8/OF | 81 | NP
Shane Jennings | OF | 79 | FJ
`),

  team({ id: 'eng-2011', team: 'eng', name: 'England', era: '2010–12', years: [2010, 2012], kind: 'nation', country: 'ENG', comp: 'test', color: '#e8e6df', plan: 'pack', conf: 'medium', since: 3 }, `
Ben Foden | FB/WG | 85 | FC
Delon Armitage | FB/WG | 82 | FC
Chris Ashton | WG | 88 | WF
Mark Cueto | WG | 84 | WF
Matt Banahan | WG/OC | 78 | WP
Manu Tuilagi | OC/IC | 87 | 13D
Mike Tindall | OC | 82 | 13D
Shontayne Hape | IC | 79 | 12C
Jonny Wilkinson | FH | 87 | 10G | gk=91
Toby Flood | FH/IC | 84 | 10G | gk=86
Ben Youngs | SH | 85 | 9K
Richard Wigglesworth | SH | 79 | 9K
Andrew Sheridan | LHP | 85 | PS
Alex Corbisiero | LHP | 82 | PS
Matt Stevens | LHP/THP | 81 | PC
Dan Cole | THP | 85 | PS
Dylan Hartley | HK | 84 | HS
Steve Thompson | HK | 82 | HD
Lee Mears | HK | 80 | HD
Courtney Lawes | LK | 83 | LA
Tom Palmer | LK | 82 | LE
Louis Deacon | LK | 80 | LE
Simon Shaw | LK | 84 | LE
Tom Croft | BF | 86 | F6
Tom Wood | BF/OF | 82 | F6
James Haskell | OF/N8 | 82 | FT
Lewis Moody | OF | 85 | FT
Nick Easter | N8 | 84 | NP
`),

  team({ id: 'arg-2011', team: 'arg', name: 'Argentina', era: '2010–12', years: [2010, 2012], kind: 'nation', country: 'ARG', comp: 'test', color: '#75aadb', plan: 'pack', conf: 'medium', since: 3 }, `
Martín Rodríguez | FB/IC | 80 | FS | gk=83
Lucas González Amorosino | FB/WG | 82 | FC
Gonzalo Camacho | WG | 81 | WF
Horacio Agulla | WG | 82 | WP
Juan Imhoff | WG | 82 | WF | id=juan-imhoff
Marcelo Bosch | OC | 82 | 13D
Gonzalo Tiesi | OC | 79 | 13D
Felipe Contepomi | IC/FH | 87 | 12P | gk=86
Santiago Fernández | IC/FH | 79 | 12C
Nicolás Sánchez | FH | 79 | 10G | gk=81
Juan Martín Hernández | FH/FB | 86 | 10G
Nicolás Vergallo | SH | 80 | 9T
Martín Landajo | SH | 78 | 9S
Rodrigo Roncero | LHP | 88 | PS
Marcos Ayerza | LHP | 87 | PS
Martín Scelzo | THP | 83 | PS
Juan Figallo | THP | 83 | PS
Mario Ledesma | HK | 86 | HS
Agustín Creevy | HK | 81 | HS
Eusebio Guiñazú | HK | 79 | HD
Patricio Albacete | LK | 87 | LC
Manuel Carizza | LK | 80 | LE
Mariano Galarza | LK | 77 | LC
Tomás Vallejos | LK | 77 | LE
Julio Farías Cabello | BF | 81 | F6
Juan Manuel Leguizamón | OF/BF | 84 | FL
Juan Martín Fernández Lobbe | N8/OF | 89 | NP
Leonardo Senatore | N8 | 79 | NF
`),

  team({ id: 'wal-2023', team: 'wal', name: 'Wales', era: '2022–23', years: [2022, 2023], kind: 'nation', country: 'WAL', comp: 'test', color: '#d23a4a', plan: 'tempo', conf: 'medium', since: 3 }, `
Liam Williams | FB/WG | 85 | FC
Leigh Halfpenny | FB | 82 | FS | gk=88
Louis Rees-Zammit | WG | 86 | WF
Josh Adams | WG | 84 | WF
Rio Dyer | WG | 80 | WF
George North | OC/WG | 84 | 13D
Mason Grady | OC/WG | 80 | 13D
Nick Tompkins | IC | 82 | 12P
Johnny Williams | IC | 79 | 12C
Dan Biggar | FH | 86 | 10G | gk=88
Gareth Anscombe | FH/FB | 82 | 10R | gk=86
Sam Costelow | FH | 78 | 10G
Gareth Davies | SH | 83 | 9S
Tomos Williams | SH | 83 | 9S
Gareth Thomas | LHP | 81 | PC | id=gareth-thomas-prop
Corey Domachowski | LHP | 78 | PC
Nicky Smith | LHP | 79 | PC
Tomas Francis | THP | 82 | PS
Henry Thomas | THP | 78 | PS | id=henry-thomas-wal
Dillon Lewis | THP | 78 | PS
Dewi Lake | HK | 82 | HD
Ryan Elias | HK | 80 | HD
Elliot Dee | HK | 78 | HD
Will Rowlands | LK | 83 | LE
Adam Beard | LK | 82 | LC
Dafydd Jenkins | LK | 81 | LE
Christ Tshiunza | BF/LK | 78 | F6
Aaron Wainwright | BF/N8 | 84 | FT
Jac Morgan | OF/BF | 87 | FJ
Tommy Reffell | OF | 82 | FJ
Taulupe Faletau | N8 | 87 | NF
Taine Basham | N8/OF | 78 | NP
`),

  team({ id: 'usa-2019', team: 'usa', name: 'United States', era: '2018–19', years: [2018, 2019], kind: 'nation', country: 'USA', comp: 'test', color: '#3b5ba5', plan: 'tempo', conf: 'medium', since: 3 }, `
Will Hooley | FB/FH | 77 | FC | gk=80
Mike Te'o | FB/WG | 76 | FC
Blaine Scully | WG/FB | 81 | WA
Marcel Brache | WG/OC | 77 | WF
Martin Iosefo | WG | 76 | WF
Bryce Campbell | OC/IC | 77 | 13D
Paul Lasike | IC | 80 | 12C
Thretton Palamo | IC/OC | 76 | 12C
AJ MacGinty | FH | 84 | 10G | gk=86
Shaun Davies | SH | 76 | 9T
Ruben de Haas | SH | 76 | 9T
Nate Augspurger | SH/WG | 76 | 9T
Eric Fry | LHP | 77 | PC
David Ainuu | LHP/THP | 78 | PC
Olive Kilifi | LHP/THP | 76 | PC
Titi Lamositele | THP | 81 | PC
Paul Mullen | THP | 77 | PS
Joe Taufete'e | HK | 82 | HD
Dylan Fawsitt | HK | 76 | HD
James Hilterbrand | HK | 76 | HD
Nick Civetta | LK | 78 | LC
Greg Peterson | LK | 78 | LC
Nate Brakeley | LK | 77 | LE
Ben Landry | LK | 77 | LE
Tony Lamborn | OF | 80 | FJ
John Quill | BF/OF | 77 | F6
Hanco Germishuys | OF/BF | 78 | FJ
Malon Al-Jiboori | N8/BF | 74 | NP
Cam Dolan | N8/LK | 81 | NF
`),

  team({ id: 'nam-2015', team: 'nam', name: 'Namibia', era: '2015', years: [2015, 2015], kind: 'nation', country: 'NAM', comp: 'test', color: '#4a78c2', plan: 'pack', conf: 'medium', since: 3 }, `
Chrysander Botha | FB | 78 | FC
Johan Tromp | FB/WG | 76 | FC
David Philander | WG | 75 | WF
Russell van Wyk | WG | 75 | WF
Conrad Marais | WG | 74 | WF
JC Greyling | OC | 76 | 13D
Danie van Wyk | OC | 75 | 13D
Johan Deysel | IC | 79 | 12C
Darryl de la Harpe | IC/OC | 75 | 12C
Theuns Kotzé | FH | 78 | 10G | gk=83
Eugene Jantjies | SH | 76 | 9T
Damian Stevens | SH | 75 | 9T
Jaco Engels | LHP | 76 | PC
Johnny Redelinghuys | LHP | 77 | PS
Casper Viviers | LHP/THP | 75 | PC
Aranos Coetzee | THP | 78 | PS
Raoul Larson | THP | 75 | PS
Torsten van Jaarsveld | HK | 80 | HD
Louis van der Westhuizen | HK | 76 | HD
Tjiuee Uanivi | LK | 78 | LA
Janco Venter | LK | 77 | LE
PJ van Lill | LK/BF | 78 | LC
Rohan Kitshoff | BF | 77 | F6
Jacques Burger | OF | 88 | FT
Tinus du Plessis | OF/BF | 77 | FJ
Wian Conradie | OF | 76 | FJ
Leneve Damens | N8/BF | 75 | NP
Renaldo Bothma | N8 | 81 | NP
`),

  team({ id: 'chl-2023', team: 'chl', name: 'Chile', era: '2022–23', years: [2022, 2023], kind: 'nation', country: 'CHL', comp: 'test', color: '#c0392b', plan: 'flair', conf: 'medium', since: 3 }, `
Iñaki Ayarza | FB/WG | 78 | FC
Francisco Urroz | FB/FH | 75 | FC
Santiago Videla | WG/FH | 78 | WF | gk=83
Franco Velarde | WG | 75 | WF
Nicolás Garafulic | WG | 75 | WF
Domingo Saavedra | OC | 77 | 13D
José Ignacio Larenas | OC/WG | 74 | 13D
Matías Garafulic | IC/OC | 76 | 12C
Pablo Casas | IC | 74 | 12C
Rodrigo Fernández | FH | 80 | 10R
Marcelo Torrealba | SH | 77 | 9T
Lukas Carvallo | SH | 75 | 9T
Javier Carrasco | LHP | 77 | PC
Salvador Lues | LHP | 75 | PC
Vittorio Lastra | LHP | 73 | PC
Matías Dittus | THP | 77 | PS
Esteban Inostroza | THP | 75 | PS
Iñaki Gurruchaga | THP | 74 | PS
Diego Escobar | HK | 77 | HD
Augusto Böhme | HK | 75 | HD
Tomás Dussaillant | HK | 74 | HD
Clemente Saavedra | LK | 77 | LE
Santiago Pedrero | LK | 75 | LE
Javier Eissmann | LK | 75 | LE
Pablo Huete | LK | 74 | LE
Martín Sigren | BF | 80 | FT
Thomas Orchard | BF/LK | 75 | F6
Raimundo Martínez | OF | 78 | FJ
Ignacio Silva | OF | 75 | FJ
Alfonso Escobar | N8 | 77 | NP
`),

  team({ id: 'bristol-2020', team: 'bristol', name: 'Bristol', era: '2019–21', years: [2019, 2021], kind: 'club', country: 'ENG', comp: 'prem', color: '#5a7fc0', plan: 'flair', conf: 'medium', since: 3 }, `
Charles Piutau | FB | 90 | FC | NZL
Max Malins | FB/WG | 82 | FC | ENG
Luke Morahan | WG | 82 | WF | AUS
Alapati Leiua | WG/OC | 82 | WP | SAM
Ratu Naulago | WG | 80 | WF | FIJ
Niyi Adeolokun | WG | 79 | WF | IRL
Semi Radradra | OC | 92 | 13B | FIJ
Piers O'Conor | OC/IC | 80 | 13D | ENG
Siale Piutau | IC | 83 | 12C | TON
Callum Sheedy | FH | 84 | 10R | WAL gk=86
Harry Randall | SH | 83 | 9S | ENG
Andy Uren | SH | 79 | 9T | ENG
Jake Woolmore | LHP | 79 | PC | ENG
Yann Thomas | LHP | 79 | PC | ENG
Kyle Sinckler | THP | 88 | PC | ENG
John Afoa | THP | 84 | PS | NZL
Bryan Byrne | HK | 80 | HD | IRL
Harry Thacker | HK | 82 | HD | ENG
Dave Attwood | LK | 82 | LE | ENG
Chris Vui | LK/BF | 81 | LA | SAM
Joe Joyce | LK | 80 | LE | ENG
Ed Holmes | LK | 78 | LE | ENG
Steve Luatua | BF | 87 | F6 | NZL id=steve-luatua
Dan Thomas | OF | 81 | FJ | WAL
Ben Earl | OF/N8 | 85 | FL | ENG
Jake Heenan | OF | 79 | FJ | IRL
Nathan Hughes | N8 | 84 | NP | ENG
`),

  team({ id: 'london-irish-2009', team: 'london-irish', name: 'London Irish', era: '2008–10', years: [2008, 2010], kind: 'club', country: 'ENG', comp: 'prem', color: '#2f8f57', plan: 'tempo', conf: 'medium', since: 3 }, `
Peter Hewat | FB | 81 | FS | AUS gk=85
Delon Armitage | FB/WG | 84 | FC | ENG
Topsy Ojo | WG | 83 | WF | ENG
Sailosi Tagicakibau | WG | 83 | WF | SAM
Adam Thompstone | WG | 78 | WF | ENG
Elvis Seveali'i | OC | 80 | 13B | SAM
Seilala Mapusua | IC/OC | 87 | 12C | SAM
Daniel Bowden | IC/FH | 79 | 12C | NZL
Mike Catt | FH/IC | 83 | 10R | ENG gk=80
Ryan Lamb | FH | 80 | 10G | ENG gk=82
Paul Hodgson | SH | 80 | 9T | ENG
Peter Richards | SH | 79 | 9T | ENG
Clarke Dermody | LHP | 81 | PC | NZL
Alex Corbisiero | LHP | 79 | PS | ENG
Faan Rautenbach | THP | 81 | PS | RSA
Tonga Lea'aetoa | THP/LHP | 77 | PS | TON
David Paice | HK | 81 | HD | ENG
Danie Coetzee | HK | 79 | HD | RSA
Bob Casey | LK | 82 | LE | IRL
Nick Kennedy | LK | 83 | LC | ENG
Kieran Roche | BF/LK | 79 | F6 | IRL
Declan Danaher | BF | 80 | FT | ENG
Steffon Armitage | OF | 85 | FJ | ENG
Richard Thorpe | OF | 77 | FJ | ENG
Chris Hala'ufia | N8 | 81 | NP | TON
`),

  team({ id: 'edinburgh-2012', team: 'edinburgh', name: 'Edinburgh', era: '2011–13', years: [2011, 2013], kind: 'club', country: 'SCO', comp: 'urc', color: '#e06b2f', plan: 'tempo', conf: 'medium', since: 3 }, `
Tom Brown | FB/WG | 79 | FC | SCO
Jim Thompson | FB | 76 | FC | SCO
Tim Visser | WG | 85 | WF | SCO
Lee Jones | WG | 80 | WF | SCO
Nick De Luca | OC | 81 | 13D | SCO
Matt Scott | IC | 82 | 12C | SCO
James King | IC | 75 | 12C | SCO
Greig Laidlaw | FH/SH | 86 | 10G | SCO gk=90
Phil Godman | FH | 79 | 10G | SCO gk=80
Mike Blair | SH | 85 | 9S | SCO
Chris Leck | SH | 75 | 9T | SCO
Allan Jacobsen | LHP | 82 | PC | SCO
Kyle Traynor | LHP | 76 | PC | SCO
Geoff Cross | THP | 81 | PS | SCO
WP Nel | THP | 83 | PS | SCO id=wp-nel
Jack Gilding | THP | 74 | PS | SCO
Ross Ford | HK | 85 | HS | SCO
Andrew Kelly | HK | 75 | HD | SCO
Grant Gilchrist | LK | 81 | LC | SCO
Sean Cox | LK | 79 | LC | ENG
Esteban Lozada | LK | 79 | LE | ARG
Stuart McInally | BF/N8 | 78 | F6 | SCO
David Denton | N8/BF | 84 | NP | SCO
Ross Rennie | OF | 84 | FJ | SCO
Roddy Grant | OF | 78 | FJ | SCO
Netani Talei | N8/BF | 84 | NP | FIJ
`),

  team({ id: 'benetton-2024', team: 'benetton', name: 'Benetton', era: '2022–25', years: [2022, 2025], kind: 'club', country: 'ITA', comp: 'urc', color: '#3c9a57', plan: 'flair', conf: 'medium', since: 3 }, `
Rhyno Smith | FB/WG | 82 | FC | RSA gk=82
Matt Gallagher | FB/WG | 79 | FC | ITA
Onisi Ratave | WG | 81 | WF | FIJ
Ignacio Mendy | WG | 80 | WF | ARG
Edoardo Padovani | WG/FB | 79 | WF | ITA
Tommaso Menoncello | OC/WG | 88 | 13D | ITA
Ignacio Brex | OC | 86 | 13D | ITA
Malakai Fekitoa | IC/OC | 82 | 12C | TON
Marco Zanon | IC/OC | 80 | 12C | ITA
Tomás Albornoz | FH | 85 | 10R | ARG gk=85
Jacob Umaga | FH/FB | 82 | 10G | ENG gk=84
Alessandro Garbisi | SH | 80 | 9T | ITA
Andy Uren | SH | 79 | 9T | ENG
Thomas Gallo | LHP | 85 | PC | ARG
Mirco Spagnolo | LHP | 80 | PC | ITA
Simone Ferrari | THP | 83 | PS | ITA
Giosuè Zilocchi | THP | 80 | PS | ITA
Tiziano Pasquali | THP | 78 | PS | ITA
Giacomo Nicotera | HK | 82 | HD | ITA
Bautista Bernasconi | HK | 80 | HD | ARG
Siua Maile | HK | 78 | HD | TON
Federico Ruzza | LK/BF | 84 | LC | ITA
Niccolò Cannone | LK | 82 | LE | ITA
Eli Snyman | LK | 81 | LE | RSA
Sebastian Negri | BF | 84 | FT | ITA
Alessandro Izekor | BF | 80 | F6 | ITA
Michele Lamaro | OF | 86 | FT | ITA
Manuel Zuliani | OF/BF | 82 | FJ | ITA
Lorenzo Cannone | N8 | 83 | NP | ITA
Toa Halafihi | N8 | 81 | NP | ITA
`),

  team({ id: 'lyon-2022', team: 'lyon', name: 'Lyon', era: '2020–23', years: [2020, 2023], kind: 'club', country: 'FRA', comp: 'top14', color: '#c0394b', plan: 'pack', conf: 'medium', since: 3 }, `
Toby Arnold | FB/WG | 81 | FC | NZL
Davit Niniashvili | FB/WG | 86 | FC | GEO
Josua Tuisova | WG/OC | 89 | WP | FIJ
Noa Nakaitaci | WG | 82 | WF | FRA
Xavier Mignot | WG | 79 | WF | FRA
Pierre-Louis Barassi | OC | 82 | 13B | FRA
Josiah Maraku | OC/IC | 80 | 13D | NZL
Charlie Ngatai | IC | 84 | 12C | NZL
Thibaut Regard | IC/OC | 79 | 12C | FRA
Léo Berdeu | FH | 84 | 10G | FRA gk=88
Lima Sopoaga | FH/FB | 82 | 10R | NZL gk=85
Jonathan Wisniewski | FH | 80 | 10G | FRA gk=87
Baptiste Couilloud | SH | 85 | 9T | FRA
Jonathan Pélissié | SH | 80 | 9T | FRA gk=85
Jean-Marc Doussain | SH/FH | 80 | 9K | FRA gk=85
Jérôme Rey | LHP | 79 | PC | FRA
Hamza Kaabèche | LHP | 78 | PC | FRA
Vivien Devisme | LHP | 77 | PC | FRA
Demba Bamba | THP | 84 | PC | FRA
Paulo Tafili | THP | 77 | PS | NZL
Francisco Gómez Kodela | THP | 81 | PS | ARG
Guillaume Marchand | HK | 81 | HD | FRA
Joe Taufete'e | HK | 81 | HD | USA
Mickaël Ivaldi | HK | 80 | HD | FRA
Romain Taofifénua | LK | 85 | LE | FRA
Félix Lambey | LK | 82 | LE | FRA
Temo Mayanavanua | LK | 81 | LA | FIJ
Joel Kpoku | LK | 78 | LE | ENG
Mickaël Guillard | LK/N8 | 81 | LA | FRA
Dylan Cretin | BF | 85 | F6 | FRA
Patrick Sobela | OF/BF | 80 | FJ | FRA
Beka Saghinadze | OF | 82 | FJ | GEO
Jordan Taufua | N8/BF | 85 | NP | SAM
Arno Botha | N8 | 81 | NP | RSA
`),

  team({ id: 'bayonne-2025', team: 'bayonne', name: 'Bayonne', era: '2022–26', years: [2022, 2026], kind: 'club', country: 'FRA', comp: 'top14', color: '#8ec3e6', plan: 'pack', conf: 'medium', since: 3 }, `
Cheikh Tiberghien | FB | 81 | FC | FRA
Gaëtan Germain | FB | 80 | FS | FRA gk=89
Rémy Baget | WG | 81 | WF | FRA
Nadir Megdoud | WG | 80 | WF | FRA
Tom Spring | WG/OC | 79 | WF | FRA
Sireli Maqala | OC/WG | 85 | 13B | FIJ
Federico Mori | OC/IC | 80 | 13D | ITA
Arnaud Erbinartegaray | OC/WG | 79 | 13D | FRA
Manu Tuilagi | IC | 84 | 12C | ENG
Camille Lopez | FH | 85 | 10G | FRA gk=86
Joris Segonds | FH | 83 | 10G | FRA gk=89
Maxime Machenaud | SH | 83 | 9K | FRA gk=88
Baptiste Germain | SH | 81 | 9T | FRA
Guillaume Rouet | SH | 79 | 9T | ESP
Matis Perchaud | LHP | 79 | PC | FRA
Swan Cormenier | LHP | 79 | PC | FRA
Andy Bordelai | LHP | 78 | PC | FRA
Tevita Tatafu | THP | 82 | PS | FRA id=tevita-tatafu-prop
Pascal Cotet | THP | 79 | PS | FRA
Luke Tagi | THP | 79 | PS | FIJ
Facundo Bosch | HK | 81 | HD | ARG
Vincent Giudicelli | HK | 80 | HD | FRA
Lucas Martin | HK | 78 | HD | FRA
Lucas Paulos | LK | 82 | LC | ARG
Denis Marchois | LK | 80 | LE | FRA
Thomas Ceyte | LK/N8 | 80 | LE | FRA
Veikoso Poloniati | LK | 80 | LE | TON
Arthur Iturria | BF/LK | 84 | F6 | FRA
Rémi Bourdeau | BF | 79 | F6 | FRA
Baptiste Héguy | OF/BF | 82 | FJ | FRA
Pierre Huguet | OF | 79 | FJ | FRA
Rodrigo Bruni | N8 | 84 | NF | ARG
Uzair Cassiem | N8/BF | 81 | NP | RSA
`),

  team({ id: 'cheetahs-2013', team: 'cheetahs', name: 'Cheetahs', era: '2012–14', years: [2012, 2014], kind: 'club', country: 'RSA', comp: 'super', color: '#e08a2c', plan: 'flair', conf: 'medium', since: 3 }, `
Willie le Roux | FB | 87 | FC | RSA
Hennie Daniller | FB/WG | 80 | FC | RSA
Raymond Rhule | WG | 82 | WF | RSA
Rayno Benjamin | WG | 78 | WF | RSA
Cornal Hendricks | WG | 82 | WF | RSA
Johann Sadie | OC | 81 | 13D | RSA
Robert Ebersohn | IC/OC | 82 | 12P | RSA
Francois Venter | IC/OC | 79 | 12C | RSA
Johan Goosen | FH | 85 | 10R | RSA gk=87
Burton Francis | FH | 78 | 10G | RSA gk=82
Elgar Watts | FH | 78 | 10G | RSA gk=82
Piet van Zyl | SH | 80 | 9T | RSA
Sarel Pretorius | SH | 82 | 9T | RSA
Shaun Venter | SH | 79 | 9T | RSA
Coenie Oosthuizen | LHP/THP | 84 | PC | RSA
Trevor Nyakane | LHP/THP | 80 | PC | RSA
Lourens Adriaanse | THP | 81 | PS | RSA
Adriaan Strauss | HK | 86 | HS | RSA
Hercú Liebenberg | HK | 77 | HD | RSA
Lood de Jager | LK | 85 | LC | RSA
Ligtoring Landman | LK | 77 | LE | RSA
Francois Uys | LK/BF | 78 | LE | RSA
Heinrich Brüssow | OF | 87 | FJ | RSA
Boom Prinsloo | OF/N8 | 79 | FJ | RSA
Lappies Labuschagné | BF/OF | 82 | FT | RSA
Philip van der Walt | N8/BF | 80 | NP | RSA
`),

  team({ id: 'highlanders-1999', team: 'highlanders', name: 'Highlanders', era: '1998–2000', years: [1998, 2000], kind: 'club', country: 'NZL', comp: 'super', color: '#3b6fb5', plan: 'pack', conf: 'medium', since: 3 }, `
Jeff Wilson | FB/WG | 92 | FC | NZL
Brendan Laney | FB/WG | 83 | FS | NZL gk=84
Stanley Murray | WG | 78 | WF | NZL
Romi Ropati | OC | 81 | 13D | NZL
George Leaupepe | OC/IC | 80 | 13D | SAM
Pita Alatini | IC | 84 | 12P | NZL
John Leslie | IC | 85 | 12P | SCO
Tony Brown | FH | 87 | 10G | NZL gk=88
Byron Kelleher | SH | 86 | 9S | NZL
Carl Hoeft | LHP | 85 | PS | NZL
Joe McDonnell | LHP/THP | 80 | PC | NZL
Kees Meeuws | THP | 86 | PC | NZL
Anton Oliver | HK | 87 | HS | NZL
Simon Maling | LK | 81 | LC | NZL
John Blaikie | LK | 80 | LE | NZL
Brendon Timmins | LK/BF | 80 | LE | NZL
Taine Randell | BF/N8 | 88 | FL | NZL
Samiu Vahafolau | BF/N8 | 79 | F6 | TON
Josh Kronfeld | OF | 91 | FJ | NZL
Kelvin Middleton | LK/BF | 78 | LE | NZL
Isitolo Maka | N8 | 84 | NP | NZL
`),

  team({ id: 'sharks-1996', team: 'sharks', name: 'Natal', era: '1995–97', years: [1995, 1997], kind: 'club', country: 'RSA', comp: 'super', color: '#5a6470', titles: ['nc:1995', 'nc:1996'], plan: 'flair', conf: 'medium', since: 3 }, `
André Joubert | FB | 90 | FC | RSA
James Small | WG | 86 | WF | RSA
Cabous van der Westhuizen | WG | 82 | WF | RSA
Jeremy Thomson | OC/WG | 80 | 13D | RSA
Pieter Muller | OC/IC | 84 | 13D | RSA
Joos Joubert | OC/WG | 79 | 13D | RSA
Dick Muir | IC | 84 | 12P | RSA
Henry Honiball | FH | 89 | 10R | RSA gk=80
Robert du Preez | SH | 81 | 9K | RSA
Kevin Putt | SH | 81 | 9T | NZL
Adrian Garvey | THP | 85 | PC | RSA
Robbie Kempson | LHP/THP | 81 | PC | RSA
Ollie le Roux | LHP | 83 | PC | RSA
John Allan | HK | 83 | HD | RSA
Mark Andrews | LK/N8 | 89 | LE | RSA
Steve Atherton | LK | 82 | LE | RSA
John Slade | LK/BF | 77 | LE | RSA
Wickus van Heerden | BF/OF | 80 | F6 | RSA
Dieter Kriese | BF/LK | 79 | F6 | RSA
Wayne Fyvie | OF | 82 | FJ | RSA
Gary Teichmann | N8 | 89 | NF | RSA
`),
];
