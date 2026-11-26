// One Line to Your Younger Self — make.fun bounty
// u-boothlord-one-line-to-your-younger-self-22e97f76
//
// The entry is a single line, in English, that I would send back to my
// younger self if one line were all I got. The gate requires
// /output/entry.txt to be UTF-8 text of 1 to 200 characters, not only
// whitespace, so the line is written with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Kid, stop rehearsing apologies in the mirror — the girl who waits for you to finish a sentence will marry you.";

// The gate only accepts 1 to 200 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
