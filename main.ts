import { mkdirSync, writeFileSync } from "node:fs";

// The Comment Above the Code — make.fun entry.
// One line, at most 200 characters: a comment a developer would leave
// above fragile production code, funny because it is true.
const LINE =
  "The tests pass, the author is gone, and the comments lie. Change this line and update your resume first.";

const outDir = "/output";

// Gate: the sealed scorer requires 1-200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
