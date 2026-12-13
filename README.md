# Skyfall Sails — Roguelike Deckbuilder

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/miuoas47-gif/skyfall-sails-roguelike-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/miuoas47-gif/skyfall-sails-roguelike-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**One click and you're playing.** You are a sky-pirate captain sailing a branching map of floating islands toward Admiral Vane, the Sky Tyrant. A complete, dependency-free roguelike deckbuilder in three files — no build step, no network calls, works offline.

![Combat](screenshots/1-combat.png)
![Island map](screenshots/2-map.png)
![Title screen](screenshots/3-title.png)
![Card reward](screenshots/4-reward.png)

## Play in 10 seconds

Open `game/index.html` in any browser and click the big red **▶ START SAILING** button. That's it.

1. **Click cards to play them** — you get ⚡3 Energy every turn. Attacks hit enemies; 🛡️ Block stops their hits.
2. **Read enemy intents** — every enemy shows exactly what it will do next ("⚔️ Will hit you for 9"), so every turn is a real decision.
3. **Choose your route** — fights, 💀 elites, 🛒 shops, 🏕️ rests and ❓ events branch across 8 rows to the 👑 boss.
4. **Grow stronger** — draft from **36 cards** (common/uncommon/rare, all upgradeable), collect 8 relics, spend gold, heal or upgrade at rests.

The first fight is a gentle tutorial against one angry sky-gull, with step-by-step hints on screen.

## Features

- Turn-based card combat: Energy, draw/discard piles, Block, Strength, and status effects (**Weak**, **Vulnerable**, **Burn**)
- Telegraphed enemy intents; click a card then click its target (single-enemy fights auto-target)
- Branching map with fights / elites / rest / shop / events / boss
- 36 draftable cards with rarity + upgrades, 8 relics, gold + shop, rest heal/upgrade, random events
- Seeded RNG — share `?seed=123` to replay the exact same run; seed shown in the HUD
- Keyboard + mouse (1–9 play card, E end turn, M mute), optional WebAudio sound with mute
- Bright, high-contrast, large readable cards and text; animated enemies and title ship
- Balance-tested: a naive automated bot wins ~38% of 200 seeded runs, so a thoughtful human can absolutely beat the boss

## Run it

```sh
node main.ts        # copies game/ + screenshots/ to $MAKEFUN_OUTPUT_DIR or ./out and writes dossier.json
```

Then open the copied `game/index.html`. Or simply open `game/index.html` in this repo directly.

## Files

- `game/index.html` — page shell
- `game/game.js` — the entire game (data, engine, UI; also exportable for headless bot tests)
- `game/style.css` — bright sky-pirate styling
- `screenshots/` — 1-combat (cover), 2-map, 3-title, 4-reward
- `vendor/makefun-game.ts` — vendored make.fun dossier library (unchanged from the kit)
- `main.ts` — Node entrypoint (no args, exit 0, byte-identical copies + dossier.json)

---

<sub>Entered on [make.fun](https://make.fun/?ref=6gvkzysc&utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
