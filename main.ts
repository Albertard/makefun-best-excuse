// Best Excuse Wins — writes one killer excuse for missing a deadline.
// Node stdlib only. Run: node main.ts  (Node 22.18+)
// Output: $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I had it ready, then my laptop autocorrected the deadline to next week and I believed it.";

// Gate: the sealed scorer requires UTF-8 text of 1 to 140 characters,
// not only whitespace, and the brief wants a single sentence on one line.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`ENTRY must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: read the file back and refuse a mismatch.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("Round-trip mismatch: entry.txt does not match ENTRY");
}
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
