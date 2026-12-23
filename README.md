# Funkeltief · Glimmerdeep

**▶ Spielen / Play: https://johannesrabauer.github.io/funkeltief/**

🇩🇪 Ein kuscheliges Verlies-Abenteuer für Kinder (und alle anderen): ein Action-Rollenspiel in schräger 2,5D-Ansicht, das im Browser läuft, am Handy genauso wie am PC. Deutsch und Englisch, ohne Werbung, ohne Käufe, ohne Installation.

🇬🇧 A cuddly dungeon adventure for children (and everyone else): an action RPG in a slanted 2.5D view that runs in the browser, on a phone as well as on a PC. German and English, no ads, no purchases, no install.

---

## Deutsch

### Worum geht es?

In Laternenau steht die Große Traumlaterne. In ihr wohnen fünf Traumlichter, die allen Kindern gute Träume schicken. Eines Nachts kriecht grauer Grummelnebel aus dem Brunnen, und die Lichter sind fort. Du gehörst zur Laternenwacht und steigst hinab ins Funkeltief, um sie zurückzuholen.

Niemand wird verletzt: Ein Knuff, und – PUFF – fliegt der Grummel heraus, und das Wesen ist wieder lieb. Geht dir selbst das Leben aus, nickst du nur kurz ein.

Die ganze Geschichte steht in [docs/LORE.md](docs/LORE.md) und im Spiel in der Chronik.

### Sieben Heldinnen und Helden

| | Klasse | Spielweise |
|---|---|---|
| 💀 | Knochenflüsterin | ruft freundliche Klapperskelette |
| 🛡️ | Topfritter | Nahkämpfer mit Holzschwert und Topfdeckel |
| 👊 | Knuffmönch | kämpft ganz ohne Waffe, sehr schnell |
| ✨ | Funkelzauberin | Feuer, Frost und Sternschnuppen |
| 🐼 | Wandelwicht | verwandelt sich in einen Panda oder einen Fuchs |
| 🎯 | Schelmin | Zwille, Murmeln und Purzelrollen |
| 🥷 | Schattenhüpfer | Wurfsterne, Schattensprung, Rauchbombe |

### Was steckt drin?

- Fünf Akte mit je drei Ebenen und einem Endgegner, der danach ins Dorf zieht
- Jede Ebene wird neu ausgewürfelt: Räume, Gänge, Gegner, Truhen, Krüge
- Beute in vier Seltenheiten mit zufälligen Eigenschaften, Rucksack mit Vergleich
- Stufen, vier Fähigkeiten je Klasse mit fünf Rängen
- Fünfzehn Traumseiten zum Sammeln, die die Welt erklären
- Nach dem Ende: die Traumtiefen, ein endloses Verlies
- Spielstand bleibt im Browser auf deinem Gerät

### Steuerung

**PC:** WASD oder Linksklick = laufen · Linksklick auf Gegner, Rechtsklick oder Leertaste = angreifen · 1 bis 4 = Fähigkeiten · Q = Honigmilch · E = reden und benutzen · I = Rucksack · K = Fähigkeiten · L = Chronik

**Handy und Tablet:** links irgendwo ziehen = laufen, rechts die Knöpfe. Gezielt wird automatisch auf den nächsten Gegner.

---

## English

### What is it about?

In Lanternbrook stands the Great Dream Lantern. Five Dreamlights live inside it and send good dreams to all the children. One night a grey grumble-fog creeps out of the well, and the lights are gone. You belong to the Lantern Watch and climb down into the Glimmerdeep to bring them back.

Nobody gets hurt: one bop, and – POOF – the grumble flies out and the creature is sweet again. If your own health runs out, you just nod off for a moment.

The whole story is in [docs/LORE.md](docs/LORE.md) and in the in-game chronicle.

### Seven heroes

Bone Whisperer (summons friendly skeletons), Pot Knight (melee fighter), Bop Monk (weaponless), Sparkle Sorceress (magic), Shiftling (turns into a panda or a fox), Rascal (slingshot rogue) and Shadow Hopper (ninja).

### What is inside?

- Five acts of three floors each, every act ending in a boss who then moves into the village
- Every floor is generated anew: rooms, tunnels, enemies, chests, pots
- Loot in four rarities with random properties, and a backpack that compares items
- Levels, four skills per class with five ranks
- Fifteen collectible dream pages that explain the world
- After the ending: the Dream Depths, an endless dungeon
- Your saved game stays in the browser on your device

### Controls

**PC:** WASD or left click = walk · left click on an enemy, right click or space = attack · 1 to 4 = skills · Q = honey milk · E = talk and use · I = backpack · K = skills · L = chronicle

**Phone and tablet:** drag anywhere on the left = walk, buttons on the right. You aim at the nearest enemy automatically.

---

## Development

The game is plain static files with no build step and no dependencies. All graphics are drawn in code and all sounds are synthesized, so there are no asset files.

```
node tools/serve.mjs
```

Then open http://127.0.0.1:8765.

```
node test/smoke.mjs
```

runs the checks for texts, data and dungeon generation.

| File | Purpose |
|---|---|
| `src/data.js` | acts, classes, skills, enemies, bosses, items, balance formulas |
| `src/story.js` | lore, dialogs and storybook pages in both languages |
| `src/i18n.js` | interface texts in both languages |
| `src/dungeon.js` | dungeon and village generation |
| `src/sprites.js` | all drawing: tiles, heroes, creatures, props |
| `src/game.js` | game loop, combat, enemy behaviour, input, rendering |
| `src/ui.js` | HUD, menus, dialogs, title screen |
| `src/audio.js` | sound effects and the lullaby |
| `tools/bot.js` | a playtest bot that plays the story by itself (open the game with `?debug`) |

### Deployment

Every push to `main` runs the tests and then publishes the game to GitHub Pages (`.github/workflows/pages.yml`).

## License

MIT, see [LICENSE](LICENSE).
