// Skyfall Sails — entrypoint for the make.fun roguelike deckbuilder bounty.
//
// The game is the static site under game/ (game/index.html plays in desktop
// Chrome with no network and no build step). This program hands it in: it
// copies game/ and screenshots/ from beside this file into the output
// directory ($MAKEFUN_OUTPUT_DIR, or ./out) and writes dossier.json there
// with the vendored make.fun library. No arguments; exits 0 on success.
// Deterministic: the same repo always produces byte-identical output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out');

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps, as in the kit starter: only text_max_bytes shapes
// the dossier bytes; the others refuse an entry the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exit(1);
}

console.log('Skyfall Sails — a roguelike deckbuilder above the clouds.');
console.log(`Wrote game/, screenshots/ and dossier.json to ${out}`);
console.log('How to play: open game/index.html in a browser (or serve game/ with any');
console.log('static HTTP server), click START SAILING, click cards to play them with');
console.log('your 3 Energy each turn, read enemy intents, press END TURN (E) when done,');
console.log('and pick your route across the island map to the Boss. Keys 1-9 play');
console.log('cards, E ends the turn, M mutes. No network needed.');
