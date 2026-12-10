// The One-Sentence Dev Horror Story
// make.fun bounty: u-pad1221-the-one-sentence-dev-horror-story-767a61c9
//
// One sentence, 200 characters or fewer. The nightmare: a Friday-night
// mistake, a backup dashboard that lied with a green check, and a
// restore that brings back nothing.

import { mkdirSync, writeFileSync } from "node:fs";

const story =
  "On Friday at 11:58 PM I dropped the production database, smiled at " +
  "the backup dashboard's green check, and clicked restore — into the " +
  "empty test database it had been backing up for a year.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
