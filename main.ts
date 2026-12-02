// Drama Queen Houseplant — make.fun one-liner entry.
// The program writes exactly one line, the plant's own complaint, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). The text is fixed:
// a deterministic, byte-identical output on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked for water. You gave the fern a drink, me a misting, and a motivational speech about resilience.";

// The sealed gate accepts only UTF-8 text of 1 to 140 characters, not only
// whitespace. Refuse to write anything outside that band rather than ship
// an invalid entry: 105 characters, one line, no trailing newline.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate bounds: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
