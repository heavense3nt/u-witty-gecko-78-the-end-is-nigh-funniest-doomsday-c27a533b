// The End Is Nigh: Funniest Doomsday Prediction (entry #419).
//
// One line, one date, one funny reason. The date is the joke's mechanism:
// Pi Day, March 14 (3.14), is the day the universe decides pi is too
// expensive to keep at full precision and rounds it down to 3. Geometry
// does the rest.
//
// The program writes that single line to /output/entry.txt and nothing
// else. It is fully deterministic: same input, same bytes, every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// The prediction. 120 characters, one line: a concrete doomsday date
// (March 14, 2027) plus a short funny reason that only works on that
// date, because 3/14 is pi.
const PREDICTION =
  "March 14, 2027: the universe rounds pi down to 3 to save space, every circle folds flat, and Earth slides off the table.";

// Gate constants: the competition accepts 1 to 200 characters of
// UTF-8 text, not only whitespace, on a single line. Keeping the
// limits named here (instead of bare literals in the checks below)
// makes the gate visible at a glance and easy to adjust if a later
// round changes it.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

// Validate one prediction line against the gate. Fail loudly here
// rather than shipping a line the gate would refuse.
function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < GATE_MIN_CHARS || length > GATE_MAX_CHARS) {
    throw new Error(
      `prediction is ${length} characters, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("prediction is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("prediction must be a single line");
  }
}

// Resolve the output directory. MAKEFUN_OUTPUT_DIR, when set to an
// absolute path, is used exactly as given; otherwise fall back to the
// competition's /output directory.
function resolveOutputDir(): string {
  const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
  return rawDir !== undefined && rawDir.length > 0 && isAbsolute(rawDir)
    ? rawDir
    : "/output";
}

// Write the validated prediction as the entry file, one line plus a
// trailing newline, and nothing else.
function writeEntry(text: string): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
}

validateEntry(PREDICTION);
writeEntry(PREDICTION);
