// Skyfall Sails entrypoint: copies the dependency-free browser game to the output dir.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(out, { recursive: true });
for (const f of ["index.html", "game.js", "style.css"]) copyFileSync(join(here, f), join(out, f));
console.log(`Skyfall Sails copied to ${out}`);
console.log("How to play: open index.html in a browser, click START SAILING.");
console.log("Click cards to play them (3 Energy/turn), block telegraphed enemy hits,");
console.log("choose islands on the branching map, draft cards/relics, beat Admiral Vane.");
console.log("Keys: 1-9 play card, E end turn, M mute. Add ?seed=123 to replay a run.");
