// The Best One-Line Error Message Ever Written
// One line: the error message every developer deserves to see at the
// moment something breaks.
// "ERROR: The package this build needs was unpublished 12 minutes ago.
// Your code did nothing wrong."
// 96 characters, one line, UTF-8, ASCII only. Deterministic, no network.
// Gate: 1-200 characters (see kit/competition.yaml).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ERROR: The package this build needs was unpublished 12 minutes ago. Your code did nothing wrong.";

// The sealed gate requires 1-200 characters, one line, not only whitespace.
// 96 characters: the failure is named exactly (a dependency unpublished 12
// minutes ago), and the last clause clears the reader — the line a
// battle-scarred engineer most wants to see when a build falls over.
// The fix follows from the cause itself: re-pin or replace the dependency.
// Nothing here is random, and nothing touches the network.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 chars, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
