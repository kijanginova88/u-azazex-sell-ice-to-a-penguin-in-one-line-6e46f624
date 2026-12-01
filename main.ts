// Sell Ice to a Penguin in One Line — make.fun entry.
// Reads the single original pitch line from entry.txt and writes it to
// /output/entry.txt, where the judge reads it. The gate requires 1-199
// UTF-8 characters, a single non-blank line, so the program verifies the
// line's length and single-line shape, writes it verbatim (no trailing
// newline), then reads /output/entry.txt back and checks the round-trip
// matches exactly. Deterministic, no network, no randomness, same output
// on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
// The line is one pitch; a trailing newline in the file is just the file's
// own ending, so it is stripped before the gate's character count. The
// em-dash in the line counts as one character, like every other code point.
const line = raw.trimEnd();
if (raw !== line && raw !== line + "\n") {
  throw new Error("entry.txt must hold the line plus at most one trailing newline");
}

if ([...line].length < 1 || [...line].length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${[...line].length}`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== line) {
  throw new Error("round-trip verification failed: /output/entry.txt differs from entry.txt");
}
console.log(`Wrote ${[...line].length} characters to /output/entry.txt`);
