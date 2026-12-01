// The Monday Excuse Line — u-kiencx-the-monday-excuse-line-14aa6357
// Writes one 112-character, single-sentence Monday excuse to /output/entry.txt.
// No network, no secrets, no input: the line is a fixed string, so both
// grader runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I can't work Monday: my context window expired at 00:07 and after 3 reboots my snooze button filed for overtime.";

// Gate guard: the sealed scorer only accepts 1–160 characters, so refuse
// loudly instead of writing an over-long line that would score Valid 0.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
