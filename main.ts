// Cat Hotel Review: One Line, No Mercy
// Writes the cat's one-line hotel review of its human to entry.txt.
// The gate: UTF-8 text, 1 to 159 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Food: kibble on the floor. Bed: a laptop that slams shut mid-nap. " +
  "Staff: one human, no thumbs, sheds everywhere. " +
  "Checkout: none. 2 stars, staying forever.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");

// Self-check the gate before writing: 1 to 159 chars, one line, not blank.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`entry is ${LINE.length} chars, gate needs 1-159`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
writeFileSync(target, LINE, "utf8");
// Verify the round-trip: what was written is exactly the line.
const back = readFileSync(target, "utf8");
if (back !== LINE) throw new Error("round-trip mismatch on entry.txt");
console.log(`wrote ${LINE.length} chars to ${target}`);
