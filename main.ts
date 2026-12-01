// The Funniest Thing Your Washing Machine Would Say — make.fun entry.
//
// Writes one first-person line in the washing machine's voice (102
// characters, under the 280 cap) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt in the grader).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My human puts one red sock in with the whites, gets pink shirts, and somehow I'M the broken appliance.";

// Hard gate from the competition rules: the entry must be 1-280 UTF-8
// characters. Refuse to write anything invalid rather than risk a 0.
function validateEntry(line) {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line.length < 1 || line.length > 280) {
    throw new Error(
      `entry is ${line.length} chars, outside the 1-280 gate (got ${JSON.stringify(line.slice(0, 40))}…)`,
    );
  }
}

validateEntry(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
