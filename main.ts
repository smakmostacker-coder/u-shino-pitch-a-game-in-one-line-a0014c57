// BOSS THERAPY — "Pitch a Game in One Line" entry for make.fun
// (competition u-shino-pitch-a-game-in-one-line-a0014c57).
//
// Writes the one-line pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), after validating it against the
// competition gate: UTF-8 text, 1 to 140 characters, not only
// whitespace, a single line.
//
// Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "BOSS THERAPY: every week, the final boss lies on your couch and confesses why a level-one hero keeps beating him.";

const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`gate: ${message}`);
  process.exit(1);
}

// Gate: 1-140 characters, not only whitespace, a single line.
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  fail(`line is ${LINE.length} characters, must be 1-${MAX_CHARS}`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

console.log(`wrote ${LINE.length} characters to ${outPath}`);
