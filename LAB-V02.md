# StationMusical — Lab V0.2 (14/12/2026)

Ouvrir lab-v02.html via localhost (par exemple `python -m http.server 8000`, puis http://localhost:8000/lab-v02.html). Simulation par défaut ; Web MIDI sur navigateur compatible. L'ancien index.html reste inchangé.

## Priorités de Codex
1. Examiner et tester le code sur PC. Réutiliser le backend WinMM déjà validé, sans réécrire l'interface. Exposer `window.stationMidiBridge` via un bridge local (ou adapter proprement le transport).
   - `listOutputs(): Promise<Array<{id:string,name:string}>>`
   - `send(id, bytes): Promise<void>`
   - `onMessage(callback)` facultatif, callback(name, bytes), pour RX.
   - Sécuriser le bridge local (loopback, validation des données, pas de service ouvert au réseau).
2. Tester Yamaha PSR-E463 : notes 60–83 par défaut, polyphonie, Note Off sur relâchement/annulation, changement de timbres. Les deux timbres validés sont vibraphone (0,112,11) et flûte (0,0,73) en MSB/LSB/PC brut. Vérifier la file d'envoi et la concurrence Note On/Off sur le bridge natif.
3. RC-600 : commencer sur mémoire de test ; conserver les CC80,81,90–93 existants. Propositions non vérifiées : CC20 START rythme, 21 STOP rythme, 22 tempo, 23 FX AA on/off, 24 FX AA type, 25–28 PRM1–4, 29 FX AB on/off. Tous désactivés par défaut pour le matériel. Vérifier les cibles, SOURCE MODE, TARGET MIN/MAX, les impulsions et valeurs réelles sur la RC avant de cocher OK. Les sliders utilisent une interpolation linéaire de test ; ne pas supposer qu'elle corresponde à toutes les plages. L'état affiché est demandé et non confirmé.
4. Tester Flanger, Phaser, Chorus ; établir un catalogue exact des paramètres PRM par type (ordre, unités, valeurs, plages, éventuels types à valeurs discrètes). FX B chorus préconfiguré, banque A en MULTI, routage entrée guitare à vérifier. A Forest prépare des valeurs indicatives, sans envoyer automatiquement.
5. SysEx : capture et diagnostic seulement pour l'instant, aucun envoi de commandes propriétaires non vérifiées.
6. Tester Web MIDI sous Chrome/Edge PC, puis Android avec hub OTG. Conserver simulation. Travail direct sur main autorisé ; commits courts et tests matériels progressifs.

## Hors périmètre
MIDI Clock (différé), BUILD/PLAY, setlists, Katana. Pas de modification de mémoires RC ni de commandes SysEx inconnues.

## Référentiel
Les résultats matériels et spécifications restent dans Drive : Perso/Musique/StationMusicale/01 - Specs. Les scripts WinMM locaux et captures ne sont pas présents dans ce dépôt à ce stade. Ne pas publier de documents privés dans ce dépôt public.

La V0.2 est une première implémentation, non encore testée avec les instruments. Ne pas confondre succès d'envoi et résultat audible.
