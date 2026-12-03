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

// The gate allows 1 to 200 characters of UTF-8 text, not only
// whitespace. Fail loudly here rather than shipping a line the gate
// would refuse.
const length = [...PREDICTION].length;
if (length < 1 || length > 200) {
  throw new Error(`prediction is ${length} characters, outside the 1-200 gate`);
}
if (PREDICTION.trim().length === 0) {
  throw new Error("prediction is only whitespace");
}
if (PREDICTION.includes("\n")) {
  throw new Error("prediction must be a single line");
}

// Resolve the output directory. MAKEFUN_OUTPUT_DIR, when set to an
// absolute path, is used exactly as given; otherwise fall back to the
// competition's /output directory.
const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir =
  rawDir !== undefined && rawDir.length > 0 && isAbsolute(rawDir)
    ? rawDir
    : "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION + "\n", "utf8");
