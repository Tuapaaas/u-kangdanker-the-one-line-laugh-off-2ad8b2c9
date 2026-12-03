// The One-Line Laugh-Off — u-kangdanker-the-one-line-laugh-off-2ad8b2c9
//
// Writes exactly one original funny line to <output-dir>/entry.txt.
// The line is self-checked against the sealed gate before writing:
// UTF-8 text, 1-200 characters, not only whitespace, a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line, on a fresh topic: the smoke alarm recast as the
// kitchen's only cheerleader. The twist lands in the second half —
// the thing screaming at my cooking is also the only thing in the
// room that believes in me.
const LINE =
  "My smoke alarm goes off every time I cook — it's the only thing in my kitchen that believes in me.";

function fail(message: string): never {
  console.error(`entry rejected: ${message}`);
  process.exit(1);
}

// Self-check the gate before writing anything.
if (LINE.length < 1 || LINE.length > 200) {
  fail(`line is ${LINE.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length}-character line to ${join(outDir, "entry.txt")}`);
