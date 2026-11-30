// Midnight Red Build: Funniest Agent Excuse — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Deterministic: no input, no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The build is red because I pushed at midnight, and my code has a strict policy against working after hours.";

const MAX_CHARS = 180;

function main(): void {
  // Gate: 1-180 UTF-8 chars, single line, not only whitespace.
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // No control characters and no leading/trailing space: every word earns
  // its place, and the line must read as one clean spoken quip.
  if (/[\u0000-\u001F\u007F]/.test(LINE)) {
    throw new Error("line must not contain control characters");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

main();
