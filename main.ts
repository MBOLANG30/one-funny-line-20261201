// One Funny Line — writes a single funny line to /output/entry.txt.
// Gate: UTF-8 text of 1 to 200 characters, not only white space, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I tried to meal-prep on Sunday; by Wednesday the containers had unionised and were demanding better working conditions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate check: the sealed scorer accepts UTF-8 text of 1-200 characters.
// Count code points (not UTF-16 units or bytes) so multi-byte glyphs are
// measured the way a reader counts them, and reject a blank or multi-line
// entry before anything is written.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
