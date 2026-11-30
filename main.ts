// Entry for "The Funniest Excuse for Skipping a Meeting" (make.fun).
// One line, written to the absolute path /output/entry.txt as UTF-8.
// The judge compares lines pairwise: real excuse, biggest laugh,
// sounds like something a person would actually say, fresh, tight.
import { mkdirSync, writeFileSync } from "node:fs";

// The line itself: the office chair has unionised, and it wants a 1:1.
const LINE =
  "My office chair gained sentience overnight and refuses to let me stand up until we have a proper 1:1.";

// A quick sanity check so a bad line can never be submitted silently:
// the gate wants 1-140 characters of real text, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}

// The grader mounts /output itself, so never delete it: no rmSync here,
// just create the directory if needed and write the single line.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
