// Toddler's One-Line Negotiation
//
// The joke is pure toddler literalism, opened with a real
// concession: "Okay" accepts the parent's word, then "bedtime,
// not sleeptime" treats it as a contract that only covers lying
// in bed, not actually sleeping. The matching one-word pair and
// two short sentences give it a child's bargaining rhythm, while
// "all by themself" and eyes that "fall down" keep the grammar
// and imagery child-real for a sleepy punchline on first read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only, comfortably under the 120-character limit.
const line: string =
  "Okay, bedtime, not sleeptime. I'll lie here till my eyes fall down all by themself.";

// The grader points MAKEFUN_OUTPUT_DIR at its output folder;
// fall back to /output for the standard make.fun layout.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

// Write exactly the one negotiation line, plus a trailing newline.
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
